import type { ReactElement } from "react";
import type { Product, Variant } from "@/data/products";
import { ProductArt } from "./product-art";

// Photos in public/produtos, by Shopify handle, with the one color each photo shows.
// Other colors fall back to the drawn art, so a customer never sees the wrong color.
const localPhotos = {
  "bone-aero-tactel-respiravel": "Preto",
  "bone-light-fresh": "Preto",
  "bone-trail-outdoor": "Branco",
  "pochete-flex-treino": "Preto",
  "pochete-run-slim": "Preto",
  "fone-k-pulse-tws-a-prova-d-agua": "Preto",
} as const satisfies Readonly<Record<string, string>>;

function photoColor(handle: string): string | undefined {
  return Object.entries(localPhotos).find(([key]) => key === handle)?.[1];
}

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
  // Shopify photos first; then the product's own photo, only in the color it shows.
  const src =
    image?.url ??
    (photoColor(product.handle)?.toLocaleLowerCase("pt-BR") === color.toLocaleLowerCase("pt-BR")
      ? `/produtos/${product.handle}.webp`
      : undefined);
  if (src !== undefined) {
    return <img src={src} alt={`${product.title} — ${color}`} loading="lazy" />;
  }
  return (
    <ProductArt kind={product.productType} color={color} title={`${product.title} — ${color}`} />
  );
}

// The variant to show first: the one whose color the product photo shows, so the
// photo is what customers see before they pick a color.
export function featuredVariant(product: Readonly<Product>): Variant | undefined {
  const variants = product.variants.nodes;
  const photo = photoColor(product.handle)?.toLocaleLowerCase("pt-BR");
  return variants.find((item) => item.title.toLocaleLowerCase("pt-BR") === photo) ?? variants[0];
}
