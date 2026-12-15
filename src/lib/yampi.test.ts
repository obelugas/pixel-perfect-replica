import { describe, expect, it } from "vitest";
import type { CartItem } from "@/stores/cart";
import { yampiCartPayload } from "./yampi";

function cartItem(id: number, price: number, quantity: number): CartItem {
  return {
    product: {
      id: `gid://shopify/Product/${id}`,
      title: "Boné Aero",
      handle: "bone-aero",
      description: "",
      productType: "Boné",
      tags: [],
      images: { nodes: [] },
      variants: { nodes: [] },
    },
    variantId: `gid://shopify/ProductVariant/${id}1`,
    color: "Preto",
    price,
    quantity,
    lineId: null,
  };
}
const cartId = "gid://shopify/Cart/abc123?key=segredo";
describe("Carrinho enviado à Yampi", () => {
  it("envia o token do carrinho sem a chave secreta", () => {
    expect(yampiCartPayload(cartId, [cartItem(10, 69.9, 1)]).token).toBe("abc123");
  });
  it("envia IDs numéricos e preços em centavos", () => {
    const [line] = yampiCartPayload(cartId, [cartItem(10, 69.9, 2)]).items;
    expect(line).toMatchObject({
      variant_id: 101,
      product_id: 10,
      quantity: 2,
      price: 6990,
      line_price: 13_980,
    });
  });
  it("soma todos os itens no total", () => {
    const payload = yampiCartPayload(cartId, [cartItem(10, 69.9, 2), cartItem(20, 59.9, 1)]);
    expect(payload.item_count).toBe(3);
    expect(payload.total_price).toBe(19_970);
  });
});
