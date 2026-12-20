import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import type { ReactElement } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { collections, discountPercent, productsIn } from "@/data/products";
import type { Product } from "@/data/products";
import { productsQuery } from "@/lib/shopify";
import { ProductCard, TrustBand } from "@/components/product-card";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/colecao/$slug")({
  loader: async ({ context, params }) => {
    const collection = collections.find((item) => item.slug === params.slug);
    if (collection === undefined) {
      throw notFound();
    }
    await context.queryClient.ensureQueryData(productsQuery);
    return collection;
  },
  head: ({ loaderData }) => {
    const title = `${loaderData?.title ?? "Coleção"} | KADÊNCIA FIT`;
    const description = `Conheça ${loaderData?.title ?? "as coleções"} da KADÊNCIA FIT. Acessórios de treino e frete grátis para todo o Brasil.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Collection,
});
type Sort = "destaques" | "menor-preco" | "maior-desconto";
const sorts: ReadonlyArray<{ readonly value: Sort; readonly label: string }> = [
  { value: "destaques", label: "Destaques" },
  { value: "menor-preco", label: "Menor preço" },
  { value: "maior-desconto", label: "Maior desconto" },
];
function startingPrice(product: Readonly<Product>): number {
  return Number(product.variants.nodes[0]?.price.amount ?? "0");
}
function startingDiscount(product: Readonly<Product>): number {
  return discountPercent(product.variants.nodes[0]);
}
function sortProducts(products: ReadonlyArray<Product>, sort: Sort): Array<Product> {
  if (sort === "menor-preco") {
    return products.toSorted((a, b) => startingPrice(a) - startingPrice(b));
  }
  if (sort === "maior-desconto") {
    return products.toSorted((a, b) => startingDiscount(b) - startingDiscount(a));
  }
  return [...products];
}
// Rótulo do filtro: os tipos no Shopify já vêm no plural para os produtos
// novos ("Garrafas térmicas", "Pesos"), então só os quatro tipos no singular
// ganham o "s". O valor usado no filtro continua sendo o tipo original.
function typeLabel(item: string): string {
  if (item === "Boné" || item === "Pochete" || item === "Fone" || item === "Grip") {
    return `${item}s`;
  }
  return item;
}
function Collection(): ReactElement {
  const collection = Route.useLoaderData();
  const { data: allProducts } = useSuspenseQuery(productsQuery);
  const [type, setType] = useState("Todos");
  const [sort, setSort] = useState<Sort>("destaques");
  const inCollection = productsIn(collection.slug, allProducts);
  const types = ["Todos", ...new Set(inCollection.map((product) => product.productType))];
  const filtered = inCollection.filter(
    (product) => type === "Todos" || product.productType === type,
  );
  const products = sortProducts(filtered, sort);
  return (
    <>
      <section className={`collection-head ${collection.slug === "black-friday" ? "is-sale" : ""}`}>
        <div className="container-store">
          <nav className="breadcrumb" aria-label="Navegação estrutural">
            <Link to="/">Início</Link>
            <ChevronRight size={13} />
            <span>{collection.title}</span>
          </nav>
          <h1 className="collection-title">{collection.title}</h1>
          <p className="collection-line">{collection.line}</p>
        </div>
      </section>
      <section className="container-store section">
        {inCollection.length === 0 ? (
          <div className="empty-collection">
            <h2>Chegando em breve.</h2>
            <p>Nós estamos escolhendo as peças desta coleção. Enquanto isso, veja os acessórios.</p>
            <Button variant="brand" size="brand" asChild>
              <Link to="/colecao/$slug" params={{ slug: "acessorios" }}>
                Ver acessórios <ArrowRight />
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="toolbar">
              <div className="chips" role="group" aria-label="Filtrar por tipo">
                {types.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={`chip ${type === item ? "active" : ""}`}
                    aria-pressed={type === item}
                    onClick={() => {
                      setType(item);
                    }}
                  >
                    {typeLabel(item)}
                  </button>
                ))}
              </div>
              <label className="sort">
                <span>{products.length} produtos · Ordenar</span>
                <select
                  value={sort}
                  onChange={(event) => {
                    const next = sorts.find((item) => item.value === event.target.value);
                    if (next !== undefined) {
                      setSort(next.value);
                    }
                  }}
                >
                  {sorts.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </section>
      <TrustBand />
    </>
  );
}
