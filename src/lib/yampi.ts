import { z } from "zod";
import { shopifyNumericId } from "@/lib/meta-pixel";
import type { CartItem } from "@/stores/cart";

// Same endpoint and body that the snippet Yampi installs in Shopify themes uses.
// This store runs outside the theme, so the cart has to be sent from here.
const endpoint = "https://api.dooki.com.br/v2/public/shopify/cart";
const shop = "kadenciafit.myshopify.com";
const shopifyInternalDomain = "pixel-perfect-replica-x6b0p-syfq6t3j.myshopify.com";

const responseSchema = z.object({
  active: z.boolean(),
  checkout_direct_url: z.url({ protocol: /^https$/u }),
});

interface YampiCartLine {
  readonly id: number;
  readonly variant_id: number;
  readonly product_id: number;
  readonly quantity: number;
  readonly title: string;
  readonly product_title: string;
  readonly variant_title: string;
  readonly handle: string;
  readonly price: number;
  readonly original_price: number;
  readonly final_price: number;
  readonly line_price: number;
  readonly final_line_price: number;
  readonly requires_shipping: boolean;
}
export interface YampiCartPayload {
  readonly token: string;
  readonly currency: "BRL";
  readonly item_count: number;
  readonly total_price: number;
  readonly original_total_price: number;
  readonly total_discount: number;
  readonly items: ReadonlyArray<YampiCartLine>;
}

// gid://shopify/Cart/abc?key=secret → abc. Yampi answers 404 without a token.
function cartToken(cartId: string): string {
  return shopifyNumericId(cartId).split("?")[0] ?? cartId;
}

// Mirrors Shopify's /cart.json, where prices are in cents.
export function yampiCartPayload(cartId: string, items: ReadonlyArray<CartItem>): YampiCartPayload {
  const lines = items.map((item) => {
    const variantId = Number(shopifyNumericId(item.variantId));
    const price = Math.round(item.price * 100);
    return {
      id: variantId,
      variant_id: variantId,
      product_id: Number(shopifyNumericId(item.product.id)),
      quantity: item.quantity,
      title: `${item.product.title} - ${item.color}`,
      product_title: item.product.title,
      variant_title: item.color,
      handle: item.product.handle,
      price,
      original_price: price,
      final_price: price,
      line_price: price * item.quantity,
      final_line_price: price * item.quantity,
      requires_shipping: true,
    };
  });
  const total = lines.reduce((sum, line) => sum + line.line_price, 0);
  return {
    token: cartToken(cartId),
    currency: "BRL",
    item_count: lines.reduce((sum, line) => sum + line.quantity, 0),
    total_price: total,
    original_total_price: total,
    total_discount: 0,
    items: lines,
  };
}

// Returns the Yampi checkout address for this cart.
export async function createYampiCheckout(
  cartId: string,
  items: ReadonlyArray<CartItem>,
): Promise<string> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      shop,
      shopify_internal_domain: shopifyInternalDomain,
      cart_payload: yampiCartPayload(cartId, items),
    }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) {
    throw new Error("A Yampi não respondeu.");
  }
  const result = responseSchema.parse(await response.json());
  if (!result.active) {
    throw new Error("O checkout da Yampi está desativado.");
  }
  return result.checkout_direct_url;
}
