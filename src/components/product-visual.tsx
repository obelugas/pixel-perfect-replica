import type { ReactElement } from "react";
import type { Product } from "@/data/products";
import { ProductArt } from "./product-art";

// Photos in public/produtos, by Shopify handle, until they are uploaded to the store.
const localPhotos: Readonly<Record<string, string>> = Object.fromEntries(
  [
    "bone-aero-tactel-respiravel",
    "bone-light-fresh",
    "bone-trail-outdoor",
    "pochete-flex-treino",
    "pochete-run-slim",
    "fone-k-pulse-tws-a-prova-d-agua",
  ].map((handle) => [handle, `/produtos/${handle}.webp`]),
);

export function ProductVisual({
  product,
  color,
}: {
  readonly product: Product;
  readonly color: string;
}): ReactElement {
  const image =
    product.images.nodes.find(
      (item) =>
        item.altText?.toLocaleLowerCase("pt-BR").includes(color.toLocaleLowerCase("pt-BR")) ===
        true,
    ) ?? product.images.nodes[0];
  // Shopify photos first; then the product's own photo shipped with the site.
  const src = image?.url ?? localPhotos[product.handle];
  if (src !== undefined) {
    return <img src={src} alt={`${product.title} — ${color}`} loading="lazy" />;
  }
  return (
    <ProductArt kind={product.productType} color={color} title={`${product.title} — ${color}`} />
  );
}
