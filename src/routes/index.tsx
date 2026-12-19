import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { ReactElement } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductShelf, TrustBand } from "@/components/product-card";
import { productsIn } from "@/data/products";
import type { Product } from "@/data/products";
import { offerFromTags } from "@/lib/offers";
import { productsQuery } from "@/lib/shopify";
export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  head: () => ({
    meta: [
      { title: "KADÊNCIA FIT | Acessórios de treino. No seu ritmo, todo dia." },
      {
        name: "description",
        content:
          "Constância vence intensidade. Bonés, pochetes e fones KADÊNCIA FIT com frete grátis para todo o Brasil.",
      },
      { property: "og:title", content: "KADÊNCIA FIT | Constância vence intensidade" },
      {
        property: "og:description",
        content:
          "Acessórios de treino para quem aparece todo dia. Frete grátis para todo o Brasil.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
const heroImages = [
  {
    src: "/hero-treino-capa.webp",
    alt: "Um homem correndo no parque usando o Boné Aero Tactel preto",
  },
  {
    src: "/hero-treino-2.webp",
    alt: "Uma mulher treinando com kettlebell ao ar livre usando o Boné Aero Tactel preto e o fone K-Pulse",
  },
  {
    src: "/hero-treino-3.webp",
    alt: "Uma mulher fazendo leg press na academia usando o Boné Aero Tactel preto",
  },
] as const;

// Three still photos stacked and cross-faded in turn, forever; reduced-motion
// visitors keep the first photo.
function HeroImages(): ReactElement {
  const [active, setActive] = useState(0);
  const [still, setStill] = useState(false);
  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!still) {
        setActive((current) => (current + 1) % heroImages.length);
      }
    }, 5000);
    return () => {
      window.clearInterval(timer);
    };
  }, [still]);
  return (
    <div className="hero-clips">
      {heroImages.map((image, position) => (
        <img
          key={image.src}
          className={`hero-image ${position === active ? "active" : ""}`}
          src={image.src}
          alt={position === active ? image.alt : ""}
          aria-hidden={position !== active}
        />
      ))}
    </div>
  );
}
function Hero({ product }: { readonly product: Product }): ReactElement {
  return (
    <section className="hero">
      <div className="container-store hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">Feito para quem aparece todo dia</p>
          <h1>
            Constância vence <span>intensidade.</span>
          </h1>
          <p className="hero-text">
            Acessórios de treino leves, que secam rápido e aguentam a rotina. Nós cuidamos do
            equipamento. Você só precisa aparecer.
          </p>
          <div className="hero-actions">
            <Button variant="brand" size="brand" asChild>
              <Link to="/produto/$slug" params={{ slug: product.handle }}>
                Quero o meu <ArrowRight size={18} />
              </Link>
            </Button>
            <Link className="hero-link" to="/colecao/$slug" params={{ slug: "black-friday" }}>
              Ver todas as ofertas
            </Link>
          </div>
        </div>
        <div className="hero-stage">
          <HeroImages />
        </div>
      </div>
    </section>
  );
}
const tickerWords = [
  "Frete grátis para todo o Brasil",
  "Envio em até 2 dias úteis",
  "Troca em 7 dias",
  "Até 12x no cartão",
  "Pix com aprovação na hora",
];
function Ticker(): ReactElement {
  const run = [...tickerWords, ...tickerWords];
  return (
    <div className="ticker" aria-label={tickerWords.join(". ")}>
      <div className="ticker-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="ticker-run" key={copy}>
            {run.map((word, position) => (
              <span key={`${copy}-${position}`}>{word}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
function Manifesto(): ReactElement {
  return (
    <section className="manifesto">
      <div className="container-store manifesto-inner">
        <h2>
          O treino perfeito não existe. <span>O de hoje, sim.</span>
        </h2>
        <div className="manifesto-points">
          <div>
            <h3>Tactel que seca rápido</h3>
            <p>Os bonés respiram e não pesam na cabeça, nem no calor de meio-dia.</p>
          </div>
          <div>
            <h3>Pochete que não balança</h3>
            <p>Perfil fino e alça ajustável para correr com celular, chave e cartão.</p>
          </div>
          <div>
            <h3>Fone que fica no lugar</h3>
            <p>Encaixe firme e resistência a suor, do aquecimento ao último tiro.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
function Index(): ReactElement {
  const { data: products } = useSuspenseQuery(productsQuery);
  const heroProduct =
    products.find((product) => offerFromTags(product.tags) === "aero-45") ?? products[0];
  return (
    <>
      {heroProduct !== undefined && <Hero product={heroProduct} />}
      <Ticker />
      <ProductShelf
        title="Monte seu kit"
        subtitle="Bonés, pochetes e fones. Tudo com frete grátis para todo o Brasil."
        slug="acessorios"
        products={productsIn("acessorios", products)}
      />
      <Manifesto />
      <TrustBand />
    </>
  );
}
