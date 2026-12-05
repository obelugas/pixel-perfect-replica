import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductArt } from "@/components/product-art";
import { ProductShelf, TrustBand } from "@/components/product-card";
import { productsQuery } from "@/lib/shopify";
export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  head: () => ({
    meta: [
      { title: "KADÊNCIA | Acessórios de treino. No seu ritmo, todo dia." },
      {
        name: "description",
        content:
          "Constância vence intensidade. Bonés, pochetes e fones KADÊNCIA com frete grátis para todo o Brasil e ofertas de Black Friday.",
      },
      { property: "og:title", content: "KADÊNCIA | Constância vence intensidade" },
      {
        property: "og:description",
        content: "Acessórios de treino para quem aparece todo dia. Conheça as ofertas KADÊNCIA.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() {
  const { data: products } = useSuspenseQuery(productsQuery);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => {};
    }
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % 3);
    }, 4200);
    return () => {
      window.clearInterval(timer);
    };
  }, [paused]);
  const categories = [
    {
      slug: "acessorios",
      title: "Acessórios",
      detail: "O essencial para ir além.",
      kind: "Boné",
      color: "Branco",
    },
    {
      slug: "feminino",
      title: "Moda feminina",
      detail: "Seu movimento. Seu estilo.",
      kind: "feminino",
      color: "Grafite",
    },
    {
      slug: "masculino",
      title: "Moda masculina",
      detail: "Pronto para a próxima.",
      kind: "masculino",
      color: "Branco",
    },
    {
      slug: "black-friday",
      title: "Black Friday",
      detail: "Até 45% OFF. Aproveite.",
      kind: "sale",
      color: "Lima",
    },
  ];
  return (
    <>
      <section className={`hero ${paused ? "paused" : ""}`}>
        <div className="container-store hero-inner">
          <div>
            <div className="eyebrow">Feito para quem aparece todo dia</div>
            <h1 key={slide} className="slide-title">
              {slide === 0 ? (
                <>
                  Constância
                  <br />
                  vence <em>intensidade.</em>
                </>
              ) : slide === 1 ? (
                <>
                  Treine no seu
                  <br />
                  <em>ritmo. Todo dia.</em>
                </>
              ) : (
                <>
                  <em>Kadência.</em>
                  <br />
                  No seu ritmo.
                </>
              )}
            </h1>
            <p className="hero-description">
              Acessórios de treino leves, resistentes e com preço de Black Friday. Nós cuidamos do
              equipamento, você cuida da rotina.
            </p>
            <Button variant="brand" size="brand" asChild>
              <Link to="/colecao/$slug" params={{ slug: "black-friday" }}>
                Ver ofertas <ArrowRight size={18} />
              </Link>
            </Button>
            <div className="hero-controls">
              {[0, 1, 2].map((value) => (
                <Button
                  variant="header"
                  key={value}
                  className={`hero-indicator ${slide === value ? "active" : ""}`}
                  aria-label={`Mostrar destaque ${value + 1}`}
                  aria-pressed={slide === value}
                  onClick={() => {
                    setSlide(value);
                  }}
                />
              ))}
              <Button
                variant="header"
                className="pause-control"
                onClick={() => {
                  setPaused(!paused);
                }}
                aria-label={paused ? "Continuar animação" : "Pausar animação"}
              >
                {paused ? <Play size={12} /> : <Pause size={12} />}
                {paused ? "Continuar" : "Pausar"}
              </Button>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="equalizer">
              {Array.from({ length: 12 }, (_, index) => (
                <i key={index} />
              ))}
            </div>
          </div>
          <div className="hero-footnote">
            <span>EST. 2026</span>
            <span>NO SEU RITMO. TODO DIA.</span>
          </div>
        </div>
      </section>
      <section className="container-store section">
        <div className="section-heading">
          <div>
            <h2>Encontre seu ritmo</h2>
            <p>Equipamento certo. Uma preocupação a menos.</p>
          </div>
          <span className="eyebrow hidden md:flex">Explore a Kadência</span>
        </div>
        <div className="categories">
          {categories.map((category) => (
            <Link
              className={`category-tile ${category.kind === "sale" ? "category-sale" : ""}`}
              key={category.slug}
              to="/colecao/$slug"
              params={{ slug: category.slug }}
            >
              {category.kind === "sale" ? (
                <span className="sale-type">
                  BLACK
                  <br />
                  FRIDAY<span className="mt-3 block text-3xl">ATÉ 45% OFF</span>
                </span>
              ) : (
                <div className="category-art">
                  <ProductArt kind={category.kind} color={category.color} title={category.title} />
                </div>
              )}
              <div className="category-bottom">
                <h3>{category.title}</h3>
                <ArrowUpRight />
              </div>
              <p>{category.detail}</p>
            </Link>
          ))}
        </div>
      </section>
      <ProductShelf
        title="Black Friday"
        subtitle="Seu treino em dia. Seu bolso também."
        products={products.filter((product) => product.tags.includes("black-friday"))}
      />
      <TrustBand />
      <ProductShelf
        title="Mais vendidos"
        subtitle="Essenciais que acompanham toda rotina."
        products={products.filter((product) => product.tags.includes("mais-vendidos"))}
      />
    </>
  );
}
