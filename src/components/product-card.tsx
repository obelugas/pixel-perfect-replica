import { Link } from "@tanstack/react-router";
import type { ReactElement } from "react";
import { ArrowUpRight, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { colorClass, money, productTag } from "@/data/products";
import type { Product } from "@/data/products";
import { ProductVisual } from "./product-visual";
export function ProductCard({ product }: { readonly product: Product }): ReactElement {
  const variant = product.variants.nodes[0];
  return (
    <article className="product-card">
      <Link to="/produto/$slug" params={{ slug: product.handle }} className="block">
        <div className="product-image">
          {productTag(product) !== undefined && (
            <span className="product-tag">{productTag(product)}</span>
          )}
          <ProductVisual product={product} color={variant?.title ?? "Preto"} />
        </div>
        <span className="product-name">{product.title}</span>
        <div className="product-price">
          {variant?.compareAtPrice !== null && variant?.compareAtPrice !== undefined && (
            <del>{money(variant.compareAtPrice.amount)}</del>
          )}
          {product.tags.includes("a-partir") && <small>a partir de</small>}
          <strong>{money(variant?.price.amount ?? "0")}</strong>
        </div>
        <div className="product-colors">
          {product.variants.nodes.slice(0, 5).map((item) => (
            <i key={item.id} className={colorClass(item.title)} aria-label={item.title} />
          ))}
          {product.variants.nodes.length > 5 && (
            <span>+{product.variants.nodes.length - 5} cores</span>
          )}
        </div>
      </Link>
    </article>
  );
}
export function ProductShelf({
  title,
  subtitle,
  products,
}: {
  readonly title: string;
  readonly subtitle?: string;
  readonly products: ReadonlyArray<Product>;
}): ReactElement {
  return (
    <section className="section container-store">
      <div className="section-heading">
        <div>
          <h2>{title}</h2>
          {subtitle !== undefined && <p>{subtitle}</p>}
        </div>
        <Link
          className="text-link"
          to="/colecao/$slug"
          params={{ slug: title === "Black Friday" ? "black-friday" : "acessorios" }}
        >
          Ver tudo <ArrowUpRight size={17} />
        </Link>
      </div>
      <div className={`product-grid ${products.length === 3 ? "three-products" : ""}`}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {products.length === 0 && <p>Nenhum produto encontrado.</p>}
    </section>
  );
}
export function TrustBand(): ReactElement {
  return (
    <section className="trust-band">
      <div className="trust-inner container-store">
        <div className="trust-item">
          <Truck />
          <div>
            <h3>Frete grátis</h3>
            <p>Para todo o Brasil, sem pedido mínimo</p>
          </div>
        </div>
        <div className="trust-item">
          <RotateCcw />
          <div>
            <h3>Satisfação garantida</h3>
            <p>7 dias para trocar ou devolver</p>
          </div>
        </div>
        <div className="trust-item">
          <ShieldCheck />
          <div>
            <h3>Pagamento seguro</h3>
            <p>Pix, cartão em até 12x e boleto</p>
          </div>
        </div>
      </div>
    </section>
  );
}
