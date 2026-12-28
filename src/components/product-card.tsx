import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { ReactElement } from "react";
import { ArrowRight } from "lucide-react";
import { colorClass, discountPercent, money, productTag } from "@/data/products";
import type { Product, Variant } from "@/data/products";
import { offerFromTags } from "@/lib/offers";
import { featuredVariant, ProductVisual } from "./product-visual";
import { ProductStars } from "./product-stars";
function offerLine(product: Readonly<Product>, price: number): string | null {
  const offer = offerFromTags(product.tags);
  if (offer === "run-slim") {
    return `2 por ${money(price)}`;
  }
  if (offer === "flex-treino") {
    return "Até 15% OFF levando mais";
  }
  return null;
}
// The value of one option of a variant ("Cor", "Tamanho"), when the product
// has that option.
function variantOption(variant: Variant | undefined, name: string): string | undefined {
  return variant?.selectedOptions.find((item) => item.name === name)?.value;
}
export function ProductCard({ product }: { readonly product: Product }): ReactElement {
  const variants = product.variants.nodes;
  const [selectedId, setSelectedId] = useState(featuredVariant(product)?.id ?? "");
  const variant = variants.find((item) => item.id === selectedId) ?? variants[0];
  // The color is the "Cor" option when the product has one; otherwise the
  // variant title, which is the color for single-option products.
  const color = variantOption(variant, "Cor") ?? variant?.title ?? "Preto";
  // One dot per color that actually exists, not one per variant: products
  // with Cor + Tamanho have several variants per color, and the variant title
  // ("P / Verde") never matches a color name, so every dot fell back to
  // black. The row only shows when the product has a "Cor" option. All
  // colors show: the most colors any product has is 8 (the boné), so no
  // color hides behind a "+N" counter.
  const colorValues = [
    ...new Set(variants.map((item) => variantOption(item, "Cor") ?? item.title)),
  ];
  const hasColorOption = variants.some(
    (item) => variantOption(item, "Cor") !== undefined,
  );
  function selectColor(colorValue: string): void {
    const target =
      variants.find(
        (item) =>
          (variantOption(item, "Cor") ?? item.title) === colorValue &&
          item.availableForSale,
      ) ??
      variants.find((item) => (variantOption(item, "Cor") ?? item.title) === colorValue);
    if (target !== undefined) {
      setSelectedId(target.id);
    }
  }
  const price = Number(variant?.price.amount ?? "0");
  const discount = discountPercent(variant);
  const shopifyTag = productTag(product);
  const tag =
    shopifyTag !== undefined && discount > 0 && shopifyTag.includes("%") ? undefined : shopifyTag;
  const line = offerLine(product, price);
  return (
    <article className="pcard">
      <Link
        to="/produto/$slug"
        params={{ slug: product.handle }}
        className="pcard-media"
        tabIndex={-1}
        aria-hidden="true"
      >
        {tag !== undefined && <span className="pcard-tag">{tag}</span>}
        {discount > 0 && <span className="pcard-off">-{discount}%</span>}
        <ProductVisual product={product} color={color} />
        <span className="pcard-cta">
          Ver produto <ArrowRight size={15} />
        </span>
      </Link>
      <div className="pcard-body">
        <Link to="/produto/$slug" params={{ slug: product.handle }} className="pcard-name">
          {product.title}
        </Link>
        <ProductStars handle={product.handle} />
        <div className="pcard-price">
          {product.tags.includes("a-partir") && <small>a partir de</small>}
          <strong>{money(price)}</strong>
          {variant?.compareAtPrice !== null &&
            variant?.compareAtPrice !== undefined &&
            Number(variant.compareAtPrice.amount) > price && (
              <del>{money(variant.compareAtPrice.amount)}</del>
            )}
        </div>
        {line !== null && <p className="pcard-offer">{line}</p>}
        {hasColorOption && colorValues.length > 1 && (
          <div className="pcard-swatches" role="group" aria-label={`Cores de ${product.title}`}>
            {colorValues.map((item) => (
              <button
                type="button"
                key={item}
                className={`pcard-swatch ${colorClass(item)} ${item === color ? "active" : ""}`}
                aria-label={item}
                aria-pressed={item === color}
                title={item}
                onClick={() => {
                  selectColor(item);
                }}
                onMouseEnter={() => {
                  selectColor(item);
                }}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
export function ProductShelf({
  title,
  subtitle,
  slug,
  products,
}: {
  readonly title: string;
  readonly subtitle?: string;
  readonly slug: string;
  readonly products: ReadonlyArray<Product>;
}): ReactElement | null {
  if (products.length === 0) {
    return null;
  }
  return (
    <section className="section container-store">
      <div className="section-heading">
        <div>
          <h2>{title}</h2>
          {subtitle !== undefined && <p>{subtitle}</p>}
        </div>
        <Link className="text-link" to="/colecao/$slug" params={{ slug }}>
          Ver tudo <ArrowRight size={16} />
        </Link>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
const promises = [
  { title: "Frete grátis", text: "Para todo o Brasil, sem valor mínimo." },
  { title: "Envio em até 2 dias úteis", text: "Com código de rastreio por e-mail e WhatsApp." },
  { title: "Troca em 7 dias", text: "Não serviu ou não gostou? Nós trocamos." },
  { title: "Pague como preferir", text: "Pix na hora, cartão em até 12x ou boleto." },
];
export function TrustBand(): ReactElement {
  return (
    <section className="promise-band">
      <div className="container-store promise-grid">
        {promises.map((promise) => (
          <div key={promise.title} className="promise">
            <h3>{promise.title}</h3>
            <p>{promise.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
