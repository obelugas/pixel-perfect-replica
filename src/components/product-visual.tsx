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
  "straps-com-munhequeira": "Preto",
  "garrafa-termica-watersy-500ml": "Preto",
  "kit-mini-band-5-faixas": "Preto",
  "kit-meias-soquete-cano-curto": "Preto",
  "caneleira-tornozeleira-peso": "Preto",
  "garrafa-termica-romantic-crown-900ml": "Preto",
  "corda-de-pular-rolamento-360": "Preto",
  "kit-20-itens-treino-em-casa": "Preto",
  "barra-fixa-de-porta": "Preto",
  "tapete-yoga-nbr-10mm": "Preto",
  "munhequeira-elastica-crossfit-lpo": "Preto",
  "mochila-esportiva-leve": "Azul-noite",
  "luva-academia-neoprene": "Preto",
  "kit-4-super-band": "Preto",
  "kit-3-meias-up-dry-anti-bolha": "Preto",
  "bermuda-masculina-tactel": "Preto",
} as const satisfies Readonly<Record<string, string>>;

// Handles with a short product video at /produtos/<handle>-video.mp4. The
// video tab only appears for handles in this set, so a product without a
// video file never shows a broken video. New products ship without a video
// for now; add the handle here when its video is ready.
const handlesWithVideo = new Set([
  "bone-aero-tactel-respiravel",
  "pochete-flex-treino",
  "pochete-run-slim",
  "fone-k-pulse-tws-a-prova-d-agua",
  "grip-kadencia-octo-pro",
]);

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

// Handles with an AI-generated lifestyle photo at
// /produtos/<handle>-lifestyle.webp, made from the real product photo so the
// product in the image stays the original one. These handles have no local
// base photo, so they are not in localPhotos.
const handlesWithLifestyle = new Set([
  "mens-crew-neck-short-sleeve-gym-t-shirt",
  "mens-drawstring-gym-shorts",
  "sports-gym-shorts-taupe",
  "gym-travel-backpack-sports-bag",
  "gym-babes-leggings",
  "sports-leggings-fitness-pants-l9020-xl",
  "long-fitness-leggings-lauma-active-lady-fitness",
  "7-piece-fitness-equipment-set",
]);

// Extra media in public/produtos for the product: a lifestyle photo and a short
// video. The lifestyle photo exists for every handle in localPhotos and for
// every handle in handlesWithLifestyle; the video only for handles in
// handlesWithVideo.
export function lifestyleImageSrc(handle: string): string | undefined {
  if (photoColor(handle) === undefined && !handlesWithLifestyle.has(handle)) {
    return undefined;
  }
  return `/produtos/${handle}-lifestyle.webp`;
}

export function productVideoSrc(handle: string): string | undefined {
  if (!handlesWithVideo.has(handle)) {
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
// photo is what customers see before they pick a color. When no photo color
// matches (for example, an imported product without a local photo), take the
// first variant with stock, so the buy button never starts disabled on a
// sold-out variant.
export function featuredVariant(product: Readonly<Product>): Variant | undefined {
  const variants = product.variants.nodes;
  const photo = photoColor(product.handle)?.toLocaleLowerCase("pt-BR");
  return (
    variants.find(
      (item) =>
        item.selectedOptions.some(
          (option) =>
            option.name === "Cor" && option.value.toLocaleLowerCase("pt-BR") === photo,
        ) || item.title.toLocaleLowerCase("pt-BR") === photo,
    ) ??
    variants.find((item) => item.availableForSale) ??
    variants[0]
  );
}
