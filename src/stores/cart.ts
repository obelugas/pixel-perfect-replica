import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { toast } from "sonner";
import {
  addLineToShopifyCart,
  createShopifyCart,
  fetchCart,
  formatCheckoutUrl,
  removeLineFromShopifyCart,
  updateShopifyCartLine,
} from "@/lib/shopify";
import type { ShopifyCart } from "@/lib/shopify";
import { clampQuantity, offerFromTags, offerTotal } from "@/lib/offers";
import type { Product, Variant } from "@/data/products";
import { shopifyNumericId, trackMetaEvent } from "@/lib/meta-pixel";

export interface CartItem {
  readonly product: Product;
  readonly variantId: string;
  readonly color: string;
  readonly price: number;
  readonly quantity: number;
  readonly lineId: string | null;
}
interface CartStore {
  items: Array<CartItem>;
  cartId: string | null;
  checkoutUrl: string | null;
  shopifySubtotal: number;
  isLoading: boolean;
  isSyncing: boolean;
  open: boolean;
  setOpen: (open: boolean) => void;
  addItem: (
    product: Readonly<Product>,
    variant: Readonly<Variant>,
    quantity: number,
  ) => Promise<void>;
  updateQuantity: (variantId: string, quantity: number) => Promise<void>;
  removeItem: (variantId: string) => Promise<void>;
  syncCart: () => Promise<void>;
  clearCart: () => void;
}
function mergeCart(
  cart: Readonly<ShopifyCart>,
  items: ReadonlyArray<CartItem>,
): Pick<CartStore, "items" | "cartId" | "checkoutUrl" | "shopifySubtotal"> {
  const next = items.flatMap((item) => {
    const line = cart.lines.nodes.find((entry) => entry.merchandise.id === item.variantId);
    return line === undefined ? [] : [{ ...item, quantity: line.quantity, lineId: line.id }];
  });
  return {
    items: next,
    cartId: cart.totalQuantity === 0 ? null : cart.id,
    checkoutUrl: formatCheckoutUrl(cart.checkoutUrl),
    shopifySubtotal: Number(cart.cost.subtotalAmount.amount),
  };
}
function reportCartError(error: Error): void {
  if (
    error.message.toLowerCase().includes("cart not found") ||
    error.message.toLowerCase().includes("does not exist")
  ) {
    useCartStore.getState().clearCart();
    toast.error("O carrinho expirou. Adicione seus produtos novamente.");
    return;
  }
  toast.error(error.message);
}
export function cartItemTotal(item: Readonly<CartItem>, items: ReadonlyArray<CartItem>): number {
  const sameProduct = items.filter((entry) => entry.product.id === item.product.id);
  const quantity = sameProduct.reduce((sum, entry) => sum + entry.quantity, 0);
  return (
    (offerTotal(item.price, quantity, offerFromTags(item.product.tags)) * item.quantity) / quantity
  );
}
// What the same items would cost at the crossed-out price, to show the real saving.
export function cartListTotal(items: ReadonlyArray<CartItem>): number {
  return items.reduce((sum, item) => {
    const variant = item.product.variants.nodes.find((entry) => entry.id === item.variantId);
    const listPrice = Number(variant?.compareAtPrice?.amount ?? item.price);
    return sum + Math.max(listPrice, item.price) * item.quantity;
  }, 0);
}
export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      cartId: null,
      checkoutUrl: null,
      shopifySubtotal: 0,
      isLoading: false,
      isSyncing: false,
      open: false,
      setOpen: (open) => {
        set({ open });
      },
      clearCart: () => {
        set({ items: [], cartId: null, checkoutUrl: null, shopifySubtotal: 0 });
      },
      addItem: async (product, variant, quantity) => {
        await useCartStore.persist.rehydrate();
        if (get().isLoading || get().isSyncing) {
          return;
        }
        set({ isLoading: true });
        try {
          const { items, cartId } = get();
          const existing = items.find((item) => item.variantId === variant.id);
          const item: CartItem = {
            product,
            variantId: variant.id,
            color: variant.selectedOptions[0]?.value ?? variant.title,
            price: Number(variant.price.amount),
            quantity: clampQuantity(quantity),
            lineId: null,
          };
          let cart: ShopifyCart;
          if (cartId === null) {
            cart = await createShopifyCart(variant.id, item.quantity);
          } else if (existing !== undefined && existing.lineId !== null) {
            cart = await updateShopifyCartLine(
              cartId,
              existing.lineId,
              clampQuantity(existing.quantity + item.quantity),
            );
          } else {
            cart = await addLineToShopifyCart(cartId, variant.id, item.quantity);
          }
          const nextItems = existing === undefined ? [...items, item] : items;
          set({ ...mergeCart(cart, nextItems), open: true });
          trackMetaEvent("AddToCart", {
            content_ids: [shopifyNumericId(variant.id)],
            content_name: product.title,
            content_type: "product",
            value: item.price * item.quantity,
            currency: variant.price.currencyCode,
            num_items: item.quantity,
          });
        } catch (error) {
          reportCartError(
            error instanceof Error ? error : new Error("Não foi possível adicionar o produto."),
          );
        } finally {
          set({ isLoading: false });
        }
      },
      updateQuantity: async (variantId, quantity) => {
        const { items, cartId, isLoading, isSyncing } = get();
        const item = items.find((entry) => entry.variantId === variantId);
        if (
          item === undefined ||
          item.lineId === null ||
          cartId === null ||
          isLoading ||
          isSyncing
        ) {
          return;
        }
        set({ isLoading: true });
        try {
          set(
            mergeCart(
              await updateShopifyCartLine(cartId, item.lineId, clampQuantity(quantity)),
              items,
            ),
          );
        } catch (error) {
          reportCartError(
            error instanceof Error ? error : new Error("Não foi possível atualizar a quantidade."),
          );
        } finally {
          set({ isLoading: false });
        }
      },
      removeItem: async (variantId) => {
        const { items, cartId, isLoading, isSyncing } = get();
        const item = items.find((entry) => entry.variantId === variantId);
        if (
          item === undefined ||
          item.lineId === null ||
          cartId === null ||
          isLoading ||
          isSyncing
        ) {
          return;
        }
        set({ isLoading: true });
        try {
          set(mergeCart(await removeLineFromShopifyCart(cartId, item.lineId), items));
        } catch (error) {
          reportCartError(
            error instanceof Error ? error : new Error("Não foi possível remover o produto."),
          );
        } finally {
          set({ isLoading: false });
        }
      },
      syncCart: async () => {
        const { cartId, isLoading, isSyncing } = get();
        if (cartId === null || isLoading || isSyncing) {
          return;
        }
        set({ isSyncing: true });
        try {
          const cart = await fetchCart(cartId);
          if (cart === null || cart.totalQuantity === 0) {
            get().clearCart();
          } else {
            set(mergeCart(cart, get().items));
          }
        } catch (error) {
          reportCartError(
            error instanceof Error ? error : new Error("Não foi possível sincronizar o carrinho."),
          );
        } finally {
          set({ isSyncing: false });
        }
      },
    }),
    {
      name: "kadencia-cart",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({
        items: state.items,
        cartId: state.cartId,
        checkoutUrl: state.checkoutUrl,
        shopifySubtotal: state.shopifySubtotal,
      }),
    },
  ),
);
