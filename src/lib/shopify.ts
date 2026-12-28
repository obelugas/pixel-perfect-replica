import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { productSchema } from "@/data/products";
import type { Product } from "@/data/products";

const endpoint =
  "https://pixel-perfect-replica-x6b0p-syfq6t3j.myshopify.com/api/2026-10/graphql.json";
const publicToken = "e95c0a51955321908816f671f48fbe32";
const errorSchema = z.object({ errors: z.array(z.object({ message: z.string() })).optional() });
interface CartLineInput {
  readonly merchandiseId?: string;
  readonly id?: string;
  readonly quantity: number;
}
interface StorefrontVariables {
  readonly id?: string;
  readonly cartId?: string;
  readonly input?: { readonly lines: ReadonlyArray<CartLineInput> };
  readonly lines?: ReadonlyArray<CartLineInput>;
  readonly lineIds?: ReadonlyArray<string>;
}
export async function storefrontApiRequest(
  query: string,
  variables: StorefrontVariables = {},
): Promise<StorefrontResponse> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": publicToken,
    },
    body: JSON.stringify({ query, variables }),
  });
  if (!response.ok) {
    throw new Error(
      response.status === 402
        ? "O Shopify precisa de uma assinatura ativa para esta operação."
        : "Não foi possível conectar à loja. Tente novamente.",
    );
  }
  const result: unknown = await response.json();
  const errors = errorSchema.parse(result).errors;
  if (errors !== undefined && errors.length > 0) {
    throw new Error(errors.map((error) => error.message).join(", "));
  }
  return responseSchema.parse(result);
}
const productFields = `id title handle description productType tags images(first: 20) { nodes { url altText } } variants(first: 30) { nodes { id title availableForSale price { amount currencyCode } compareAtPrice { amount } selectedOptions { name value } } }`;
export async function fetchProducts(): Promise<Array<Product>> {
  const result = await storefrontApiRequest(
    `query { products(first: 250) { nodes { ${productFields} } } }`,
  );
  return z
    .object({ data: z.object({ products: z.object({ nodes: z.array(productSchema) }) }) })
    .parse(result).data.products.nodes;
}
export const productsQuery = queryOptions({
  queryKey: ["kadencia-products"],
  queryFn: fetchProducts,
  staleTime: 60_000,
});
const cartSchema = z.object({
  id: z.string(),
  checkoutUrl: z.string(),
  totalQuantity: z.number(),
  cost: z.object({ subtotalAmount: z.object({ amount: z.string() }) }),
  lines: z.object({
    nodes: z.array(
      z.object({ id: z.string(), quantity: z.number(), merchandise: z.object({ id: z.string() }) }),
    ),
  }),
});
export type ShopifyCart = z.infer<typeof cartSchema>;
const cartFields = `id checkoutUrl totalQuantity cost { subtotalAmount { amount } } lines(first: 100) { nodes { id quantity merchandise { ... on ProductVariant { id } } } }`;
const payloadSchema = z.object({
  cart: cartSchema.nullable(),
  userErrors: z.array(z.object({ message: z.string() })),
});
const mutationSchema = z.object({
  data: z.object({
    cartCreate: payloadSchema.optional(),
    cartLinesAdd: payloadSchema.optional(),
    cartLinesUpdate: payloadSchema.optional(),
    cartLinesRemove: payloadSchema.optional(),
  }),
});
const responseSchema = z.object({
  data: z.object({
    products: z.object({ nodes: z.array(productSchema) }).optional(),
    cart: cartSchema.nullable().optional(),
    cartCreate: payloadSchema.optional(),
    cartLinesAdd: payloadSchema.optional(),
    cartLinesUpdate: payloadSchema.optional(),
    cartLinesRemove: payloadSchema.optional(),
  }),
});
type StorefrontResponse = z.infer<typeof responseSchema>;
async function mutateCart(query: string, variables: StorefrontVariables): Promise<ShopifyCart> {
  const result = mutationSchema.parse(await storefrontApiRequest(query, variables)).data;
  const payload =
    result.cartCreate ?? result.cartLinesAdd ?? result.cartLinesUpdate ?? result.cartLinesRemove;
  if (payload === undefined) {
    throw new Error("Não foi possível atualizar o carrinho.");
  }
  if (payload.userErrors.length > 0) {
    throw new Error(payload.userErrors.map((error) => error.message).join(", "));
  }
  if (payload.cart === null) {
    throw new Error("cart not found");
  }
  return payload.cart;
}
export function createShopifyCart(variantId: string, quantity: number): Promise<ShopifyCart> {
  return mutateCart(
    `mutation($input: CartInput!) @inContext(language: PT_BR, country: BR) { cartCreate(input: $input) { cart { ${cartFields} } userErrors { message } } }`,
    { input: { lines: [{ merchandiseId: variantId, quantity }] } },
  );
}
export function addLineToShopifyCart(
  cartId: string,
  variantId: string,
  quantity: number,
): Promise<ShopifyCart> {
  return mutateCart(
    `mutation($cartId: ID!, $lines: [CartLineInput!]!) @inContext(language: PT_BR, country: BR) { cartLinesAdd(cartId: $cartId, lines: $lines) { cart { ${cartFields} } userErrors { message } } }`,
    { cartId, lines: [{ merchandiseId: variantId, quantity }] },
  );
}
export function updateShopifyCartLine(
  cartId: string,
  lineId: string,
  quantity: number,
): Promise<ShopifyCart> {
  return mutateCart(
    `mutation($cartId: ID!, $lines: [CartLineUpdateInput!]!) @inContext(language: PT_BR, country: BR) { cartLinesUpdate(cartId: $cartId, lines: $lines) { cart { ${cartFields} } userErrors { message } } }`,
    { cartId, lines: [{ id: lineId, quantity }] },
  );
}
export function removeLineFromShopifyCart(cartId: string, lineId: string): Promise<ShopifyCart> {
  return mutateCart(
    `mutation($cartId: ID!, $lineIds: [ID!]!) @inContext(language: PT_BR, country: BR) { cartLinesRemove(cartId: $cartId, lineIds: $lineIds) { cart { ${cartFields} } userErrors { message } } }`,
    { cartId, lineIds: [lineId] },
  );
}
export async function fetchCart(cartId: string): Promise<ShopifyCart | null> {
  return z.object({ data: z.object({ cart: cartSchema.nullable() }) }).parse(
    await storefrontApiRequest(`query($id: ID!) { cart(id: $id) { ${cartFields} } }`, {
      id: cartId,
    }),
  ).data.cart;
}
export function formatCheckoutUrl(value: string): string {
  const url = new URL(value);
  url.searchParams.set("channel", "online_store");
  url.searchParams.set("locale", "pt-BR");
  return url.toString();
}
