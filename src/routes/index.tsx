import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { ReactElement } from "react";
import {
  ArrowRight,
  BicepsFlexed,
  CreditCard,
  Crown,
  Droplet,
  Feather,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductShelf, TrustBand } from "@/components/product-card";
import { productsIn } from "@/data/products";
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
    // The runner's cap sits near the top of the frame, so this photo gets
    // its own object-position on desktop (see .hero-image--capa).
    className: "hero-image--capa",
  },
  {
    src: "/hero-treino-2.webp",
    alt: "Uma mulher treinando com kettlebell ao ar livre usando o Boné Aero Tactel preto e o fone K-Pulse",
    className: "",
  },
  {
    src: "/hero-treino-3.webp",
    alt: "Uma mulher fazendo leg press na academia usando o Boné Aero Tactel preto",
    className: "",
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
          className={["hero-image", image.className, position === active ? "active" : ""]
            .filter((part) => part !== "")
            .join(" ")}
          src={image.src}
          alt={position === active ? image.alt : ""}
          aria-hidden={position !== active}
        />
      ))}
    </div>
  );
}
function Hero(): ReactElement {
  return (
    <section className="hero">
      <div className="hero-stage">
        <HeroImages />
      </div>
      <div className="container-store hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">
            Feito para quem
            <br />
            aparece todo dia
          </p>
          <h1>
            Constância
            <br />
            <span>Vence</span>
            <br />
            intensidade.
          </h1>
          <p className="hero-text">
            Acessórios de treino leves, que secam rápido e ajudam você a se manter em{" "}
            <strong>movimento</strong>.
          </p>
          <div className="hero-actions">
            <Button variant="brand" size="brand" asChild>
              <Link to="/colecao/$slug" params={{ slug: "acessorios" }}>
                Ver todo o catálogo <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </div>
        <div className="hero-trust">
          <span>
            <ShieldCheck size={18} aria-hidden="true" /> Compra Segura
          </span>
          <span>
            <Truck size={18} aria-hidden="true" /> Entrega para todo o Brasil
          </span>
          <span>
            <CreditCard size={18} aria-hidden="true" /> Pagamento Facilitado
          </span>
        </div>
      </div>
    </section>
  );
}
function BenefitsStrip(): ReactElement {
  return (
    <section className="benefits-strip" aria-label="Por que treinar com a Kadência Fit">
      <div className="container-store benefits-grid">
        <div className="benefit">
          <Droplet size={30} aria-hidden="true" />
          <h3>Secagem Rápida</h3>
        </div>
        <div className="benefit">
          <Feather size={30} aria-hidden="true" />
          <h3>Leve e Confortável</h3>
        </div>
        <div className="benefit">
          <BicepsFlexed size={30} aria-hidden="true" />
          <h3>
            Ideal para o seu <strong>treino</strong>
          </h3>
        </div>
      </div>
    </section>
  );
}
function ShippingStrip(): ReactElement {
  return (
    <section className="shipping-strip" aria-label="Prazo de envio">
      <div className="container-store shipping-inner">
        <h2>
          Envio em até
          <br />
          <span>2 dias úteis</span>
        </h2>
      </div>
    </section>
  );
}
function ExchangeStrip(): ReactElement {
  return (
    <section className="exchange-strip">
      <Crown size={22} aria-hidden="true" />
      <h2>Troca em 7 dias</h2>
    </section>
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
  return (
    <>
      <Hero />
      <BenefitsStrip />
      <ShippingStrip />
      <ExchangeStrip />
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
