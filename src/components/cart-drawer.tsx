import { useEffect, useState } from "react";
import type { ReactElement } from "react";
import { ShoppingBag, Minus, Plus, ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { money } from "@/data/products";
import { offerFromTags } from "@/lib/offers";
import { shopifyNumericId, trackMetaEvent } from "@/lib/meta-pixel";
import { createYampiCheckout } from "@/lib/yampi";
import { cartItemTotal, cartListTotal, useCartStore } from "@/stores/cart";
import type { CartItem } from "@/stores/cart";
import { ProductVisual } from "./product-visual";
export function CartDrawer(): ReactElement {
  const {
    items,
    cartId,
    open,
    setOpen,
    isLoading,
    isSyncing,
    syncCart,
    updateQuantity,
    removeItem,
    checkoutUrl,
    shopifySubtotal,
  } = useCartStore();
  const [redirecting, setRedirecting] = useState(false);
  // Coming back from the checkout can restore this page as it was left.
  useEffect(() => {
    function onPageShow(): void {
      setRedirecting(false);
    }
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);
  useEffect(() => {
    if (open) {
      void syncCart();
    }
  }, [open, syncCart]);
  const subtotal = items.reduce((sum, item) => sum + cartItemTotal(item, items), 0);
  const saving = Math.max(cartListTotal(items) - subtotal, 0);
  function nudge(item: Readonly<CartItem>): string | null {
    const quantity = items
      .filter((entry) => entry.product.id === item.product.id)
      .reduce((sum, entry) => sum + entry.quantity, 0);
    const offer = offerFromTags(item.product.tags);
    if (offer === "run-slim" && quantity % 2 === 1) {
      return "Adicione mais 1: ela sai de graça";
    }
    if (offer === "flex-treino" && quantity === 1) {
      return "Leve 2 e ganhe 10% OFF";
    }
    if (offer === "flex-treino" && quantity === 2) {
      return "Leve 3 e ganhe 15% OFF";
    }
    return null;
  }
  const fullPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  // Yampi gets the full price of each item, so quantity offers stay blocked
  // until the same discount is confirmed there.
  const promotionPending =
    Math.abs(subtotal - shopifySubtotal) > 0.02 || fullPrice - subtotal > 0.02;
  const busy = isLoading || isSyncing || redirecting;
  const units = items.reduce((sum, item) => sum + item.quantity, 0);
  async function checkout(): Promise<void> {
    if (promotionPending) {
      toast.error("As ofertas precisam ser ativadas no Shopify antes de finalizar esta compra.");
      return;
    }
    if (checkoutUrl !== null && cartId !== null) {
      setRedirecting(true);
      try {
        window.location.assign(await createYampiCheckout(cartId, items));
      } catch {
        // Yampi unavailable: the Shopify checkout still takes the order.
        // Yampi's own pixel sends InitiateCheckout, so it is sent here only now.
        trackMetaEvent("InitiateCheckout", {
          content_ids: items.map((item) => shopifyNumericId(item.variantId)),
          content_type: "product",
          value: subtotal,
          currency: "BRL",
          num_items: units,
        });
        window.location.assign(checkoutUrl);
      }
    }
  }
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="cart-drawer">
        <SheetHeader>
          <SheetTitle className="font-display text-3xl uppercase">Seu carrinho</SheetTitle>
          <SheetDescription>
            {items.length === 0
              ? "Seu próximo treino começa aqui."
              : `${units} ${units === 1 ? "item" : "itens"} para acompanhar sua rotina`}
          </SheetDescription>
        </SheetHeader>
        <div className="cart-items">
          {items.length === 0 ? (
            <div className="flex flex-col items-center gap-5 py-16">
              <ShoppingBag size={48} strokeWidth={1} />
              <p>Seu carrinho está vazio.</p>
              <Button
                variant="brand"
                size="brand"
                onClick={() => {
                  setOpen(false);
                }}
              >
                Continuar comprando <ArrowRight />
              </Button>
            </div>
          ) : (
            items.map((item) => (
              <div className="cart-line" key={item.variantId}>
                <div className="cart-art">
                  <ProductVisual product={item.product} color={item.color} />
                </div>
                <div>
                  <h3>{item.product.title}</h3>
                  <p>{item.color}</p>
                  <div className="flex items-center justify-between gap-2">
                    <div className="quantity-picker">
                      <Button
                        size="touch"
                        variant="quiet"
                        aria-label={`Diminuir ${item.product.title}`}
                        disabled={busy || item.quantity <= 1}
                        onClick={() => {
                          void updateQuantity(item.variantId, item.quantity - 1);
                        }}
                      >
                        <Minus />
                      </Button>
                      <span>{item.quantity}</span>
                      <Button
                        size="touch"
                        variant="quiet"
                        aria-label={`Aumentar ${item.product.title}`}
                        disabled={busy || item.quantity >= 10}
                        onClick={() => {
                          void updateQuantity(item.variantId, item.quantity + 1);
                        }}
                      >
                        <Plus />
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Button
                      variant="quiet"
                      className="px-0 text-xs"
                      disabled={busy}
                      onClick={() => {
                        void removeItem(item.variantId);
                      }}
                    >
                      Remover
                    </Button>
                    <strong className="text-sm">{money(cartItemTotal(item, items))}</strong>
                  </div>
                  {nudge(item) !== null && item.quantity < 10 && (
                    <button
                      type="button"
                      className="cart-nudge"
                      disabled={busy}
                      onClick={() => {
                        void updateQuantity(item.variantId, item.quantity + 1);
                      }}
                    >
                      <Plus size={14} /> {nudge(item)}
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="cart-bottom">
            <div className="cart-row">
              <span>Frete</span>
              <span className="cart-free">Grátis</span>
            </div>
            {saving > 0.009 && (
              <div className="cart-row">
                <span>Você economiza</span>
                <span className="cart-free">{money(saving)}</span>
              </div>
            )}
            <div className="cart-total">
              <span>Subtotal</span>
              <span>{money(subtotal)}</span>
            </div>
            {promotionPending && (
              <p className="mb-4 text-xs leading-relaxed text-mute">
                Oferta calculada. A finalização aguarda a ativação deste desconto no Shopify.
              </p>
            )}
            <p className="mb-4 text-xs leading-relaxed text-mute">
              Primeiro pedido? O cupom PRIMEIRACOMPRA entra automático no checkout e você ganha
              5% de desconto. Frete grátis para todo o Brasil · Envio em até 2 dias úteis.
            </p>
            <Button
              variant="brand"
              size="brand"
              className="w-full"
              disabled={busy || checkoutUrl === null}
              onClick={() => {
                void checkout();
              }}
            >
              {busy ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  Finalizar compra <ArrowRight />
                </>
              )}
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
