import { useState } from "react";
import type { ReactElement } from "react";
import { colors } from "@/data/products";
import type { Product, Variant } from "@/data/products";
import { ProductArt } from "./product-art";

// Photos in public/produtos, by Shopify handle. The base color of each product
// lives at /produtos/<handle>.webp; every other color at
// /produtos/<handle>-<color-slug>.webp, so a customer always sees the exact color
// they picked. The map records the base color because featuredVariant needs it.
const localPhotos = {
  "bone-aero-tactel-respiravel": "Preto",
  "pochete-flex-treino": "Verde",
  "pochete-run-slim": "Preto",
  "fone-k-pulse-tws-a-prova-d-agua": "Preto",
  "grip-kadencia-octo-pro": "Preto",
} as const satisfies Readonly<Record<string, string>>;

function photoColor(handle: string): string | undefined {
  return Object.entries(localPhotos).find(([key]) => key === handle)?.[1];
}

function colorSlug(color: string): string {
  return color
    .toLocaleLowerCase("pt-BR")
    .normalize("NFD")
    .replaceAll(/[̀-ͯ]/gu, "")
    .replaceAll(/\s+/gu, "-");
}

// Local photo for the exact selected color, when one exists. Returns undefined
// for handles or colors without a local photo.
function localPhotoSrc(handle: string, color: string): string | undefined {
  const baseColor = photoColor(handle);
  if (baseColor === undefined) {
    return undefined;
  }
  const knownColor = colors.some(
    (item) => item.name.toLocaleLowerCase("pt-BR") === color.toLocaleLowerCase("pt-BR"),
  );
  if (!knownColor) {
    return undefined;
  }
  if (baseColor.toLocaleLowerCase("pt-BR") === color.toLocaleLowerCase("pt-BR")) {
    return `/produtos/${handle}.webp`;
  }
  return `/produtos/${handle}-${colorSlug(color)}.webp`;
}

// Extra media in public/produtos for the product: a lifestyle photo and a short
// video. Only the six products with generated media have them.
export function lifestyleImageSrc(handle: string): string | undefined {
  if (photoColor(handle) === undefined) {
    return undefined;
  }
  return `/produtos/${handle}-lifestyle.webp`;
}

export function productVideoSrc(handle: string): string | undefined {
  if (photoColor(handle) === undefined) {
    return undefined;
  }
  return `/produtos/${handle}-video.mp4`;
}

// Training photo: a man training wearing the cap, or a woman doing a lat
// pulldown with the grip. Only the cap and the grip have one.
export function trainingImageSrc(handle: string): string | undefined {
  if (handle === "bone-aero-tactel-respiravel") {
    return `/produtos/${handle}-treino-homem.webp`;
  }
  if (handle === "grip-kadencia-octo-pro") {
    return `/produtos/${handle}-treino-mulher.webp`;
  }
  return undefined;
}

// Per-color on-model photo for the cap and the waist bags: a model wearing
// it in the selected color, at /produtos/<handle>-modelo-<color-slug>.webp.
export function modelImageSrc(handle: string, color: string): string | undefined {
  if (
    handle !== "bone-aero-tactel-respiravel" &&
    handle !== "pochete-flex-treino" &&
    handle !== "pochete-run-slim"
  ) {
    return undefined;
  }
  const knownColor = colors.some(
    (item) => item.name.toLocaleLowerCase("pt-BR") === color.toLocaleLowerCase("pt-BR"),
  );
  if (!knownColor) {
    return undefined;
  }
  return `/produtos/${handle}-modelo-${colorSlug(color)}.webp`;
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
  const localSrc = localPhotoSrc(product.handle, color);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const useLocal = localSrc !== undefined && failedSrc !== localSrc;
  // The product's own photo in the selected color first; Shopify photos next;
  // drawn art last, so a customer never sees the wrong color. A local photo that
  // fails to load (for example, before the files are uploaded) falls back the
  // same way instead of showing a broken image.
  const src = useLocal && localSrc !== undefined ? localSrc : image?.url;
  if (src !== undefined) {
    return (
      <img
        src={src}
        alt={`${product.title} — ${color}`}
        loading="lazy"
        onError={
          useLocal
            ? () => {
                if (localSrc !== undefined) {
                  setFailedSrc(localSrc);
                }
              }
            : undefined
        }
      />
    );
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
