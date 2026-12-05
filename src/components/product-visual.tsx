import type { ReactElement } from "react";
import type { Product } from "@/data/products";
import { ProductArt } from "./product-art";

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
  if (image !== undefined) {
    return <img src={image.url} alt={`${product.title} — ${color}`} loading="lazy" />;
  }
  return (
    <ProductArt kind={product.productType} color={color} title={`${product.title} — ${color}`} />
  );
}
