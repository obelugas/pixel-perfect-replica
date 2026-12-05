import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { ReactElement } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductVisual } from "@/components/product-visual";
import { ProductShelf, TrustBand } from "@/components/product-card";
import { colorClass, discountPercent, money, productsIn } from "@/data/products";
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
function Hero({ product }: { readonly product: Product }): ReactElement {
  const variants = product.variants.nodes;
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => {};
    }
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % Math.max(variants.length, 1));
    }, 2600);
    return () => {
      window.clearInterval(timer);
    };
  }, [touched, variants.length]);
  const variant = variants[index] ?? variants[0];
  const color = variant?.title ?? "Preto";
  const price = Number(variant?.price.amount ?? "0");
  const discount = discountPercent(variant);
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
          <div className="hero-deal">
            <span className="hero-deal-name">{product.title}</span>
            <div className="hero-deal-price">
              <strong>{money(price)}</strong>
              {variant?.compareAtPrice !== null && variant?.compareAtPrice !== undefined && (
                <del>{money(variant.compareAtPrice.amount)}</del>
              )}
              {discount > 0 && <span className="discount-badge">-{discount}%</span>}
            </div>
          </div>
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
          <Link
            to="/produto/$slug"
            params={{ slug: product.handle }}
            className="hero-product"
            aria-label={`${product.title}, cor ${color}`}
          >
            <div key={color} className="hero-swap">
              <ProductVisual product={product} color={color} />
            </div>
          </Link>
          <div className="hero-picker">
            <span>
              <b>{variants.length} cores.</b> Agora: {color}
            </span>
            <div className="hero-swatches" role="group" aria-label="Escolha a cor">
              {variants.map((item, position) => (
                <button
                  type="button"
                  key={item.id}
                  className={`pcard-swatch ${colorClass(item.title)} ${position === index ? "active" : ""}`}
                  aria-label={item.title}
                  aria-pressed={position === index}
                  onClick={() => {
                    setTouched(true);
                    setIndex(position);
                  }}
                />
              ))}
            </div>
          </div>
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
interface DealCopy {
  readonly big: string;
  readonly small: string;
  readonly text: string;
  readonly tone: string;
}
function dealCopy(product: Readonly<Product>): DealCopy | null {
  const offer = offerFromTags(product.tags);
  if (offer === "aero-45") {
    return {
      big: "45%",
      small: "OFF",
      text: "No boné que vai do treino ao fim de semana.",
      tone: "deal-lime",
    };
  }
  if (offer === "run-slim") {
    return {
      big: "1+1",
      small: "grátis",
      text: "Compre uma Run Slim e leve outra. Pode misturar as cores.",
      tone: "deal-night",
    };
  }
  if (offer === "flex-treino") {
    return {
      big: "-15%",
      small: "levando 3",
      text: "Na Flex, quanto mais você leva, menos paga por cada uma.",
      tone: "deal-ice",
    };
  }
  return null;
}
// On the dark card a black product disappears, so it shows the first lighter color.
function dealColor(product: Readonly<Product>, tone: string): string {
  const variants = product.variants.nodes;
  const dark = new Set(["Preto", "Azul-noite", "Grafite"]);
  const pick = tone === "deal-night" ? variants.find((item) => !dark.has(item.title)) : variants[0];
  return pick?.title ?? variants[0]?.title ?? "Preto";
}
function Deals({ products }: { readonly products: ReadonlyArray<Product> }): ReactElement | null {
  const deals = products.flatMap((product) => {
    const copy = dealCopy(product);
    return copy === null ? [] : [{ product, copy }];
  });
  if (deals.length === 0) {
    return null;
  }
  return (
    <section className="section container-store">
      <div className="section-heading">
        <div>
          <h2>Três jeitos de pagar menos</h2>
          <p>As ofertas valem enquanto durar o estoque desta remessa.</p>
        </div>
        <Link className="text-link" to="/colecao/$slug" params={{ slug: "black-friday" }}>
          Ver ofertas <ArrowRight size={16} />
        </Link>
      </div>
      <div className="deals">
        {deals.map(({ product, copy }) => (
          <Link
            key={product.id}
            to="/produto/$slug"
            params={{ slug: product.handle }}
            className={`deal ${copy.tone}`}
          >
            <div className="deal-top">
              <span className="deal-big">{copy.big}</span>
              <span className="deal-small">{copy.small}</span>
            </div>
            <div className="deal-art">
              <ProductVisual product={product} color={dealColor(product, copy.tone)} />
            </div>
            <div className="deal-foot">
              <div>
                <h3>{product.title}</h3>
                <p>{copy.text}</p>
              </div>
              <span className="deal-go" aria-hidden="true">
                <ArrowRight size={20} />
              </span>
            </div>
          </Link>
        ))}
      </div>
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
  const heroProduct =
    products.find((product) => offerFromTags(product.tags) === "aero-45") ?? products[0];
  return (
    <>
      {heroProduct !== undefined && <Hero product={heroProduct} />}
      <Ticker />
      <Deals products={productsIn("black-friday", products)} />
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
