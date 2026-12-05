import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, ChevronRight } from "lucide-react";
import { collections } from "@/data/products";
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
    const title = `${loaderData?.title ?? "Coleção"} | KADÊNCIA`;
    const description = `Conheça ${loaderData?.title ?? "as coleções"} da KADÊNCIA. Acessórios de treino e frete grátis para todo o Brasil.`;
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
function Collection() {
  const collection = Route.useLoaderData();
  const { data: allProducts } = useSuspenseQuery(productsQuery);
  const products =
    collection.slug === "acessorios"
      ? allProducts
      : collection.slug === "black-friday"
        ? allProducts.filter((product) => product.tags.includes("black-friday"))
        : [];
  return (
    <>
      <section className="container-store section">
        <nav className="breadcrumb" aria-label="Navegação estrutural">
          <Link to="/">Início</Link>
          <ChevronRight size={13} />
          <span>{collection.title}</span>
        </nav>
        <div className="section-heading">
          <h1 className="collection-title">{collection.title}</h1>
          <span className="text-sm text-mute">{products.length} produtos</span>
        </div>
        {products.length === 0 ? (
          <div className="empty-collection">
            <h2>Chegando em breve.</h2>
            <p>Nós estamos escolhendo as peças desta coleção.</p>
            <Button variant="brand" size="brand" asChild>
              <Link to="/colecao/$slug" params={{ slug: "acessorios" }}>
                Ver acessórios <ArrowRight />
              </Link>
            </Button>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
      <TrustBand />
    </>
  );
}
