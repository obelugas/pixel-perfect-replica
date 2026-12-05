import { useEffect } from "react";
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
import { cartItemTotal, useCartStore } from "@/stores/cart";
import { ProductVisual } from "./product-visual";
export function CartDrawer(): ReactElement {
  const {
    items,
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
  useEffect(() => {
    if (open) {
      void syncCart();
    }
  }, [open, syncCart]);
  const subtotal = items.reduce((sum, item) => sum + cartItemTotal(item, items), 0);
  const promotionPending = Math.abs(subtotal - shopifySubtotal) > 0.02;
  const busy = isLoading || isSyncing;
  function checkout(): void {
    if (promotionPending) {
      toast.error("As ofertas precisam ser ativadas no Shopify antes de finalizar esta compra.");
      return;
    }
    if (checkoutUrl !== null) {
      window.open(checkoutUrl, "_blank", "noopener,noreferrer");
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
              : `${items.reduce((sum, item) => sum + item.quantity, 0)} itens para acompanhar sua rotina`}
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
                </div>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="cart-bottom">
            <p className="mb-3 text-xs text-mute">Frete grátis para todo o Brasil</p>
            <div className="cart-total">
              <span>Subtotal</span>
              <span>{money(subtotal)}</span>
            </div>
            {promotionPending && (
              <p className="mb-4 text-xs leading-relaxed text-mute">
                Oferta calculada. A finalização aguarda a ativação deste desconto no Shopify.
              </p>
            )}
            <Button
              variant="brand"
              size="brand"
              className="w-full"
              disabled={busy || checkoutUrl === null}
              onClick={checkout}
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
