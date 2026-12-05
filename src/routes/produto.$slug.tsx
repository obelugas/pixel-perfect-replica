import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { ReactElement } from "react";
import { z } from "zod";
import {
  ArrowLeft,
  ChevronRight,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Truck,
  ShoppingBag,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ProductVisual } from "@/components/product-visual";
import { ProductCard } from "@/components/product-card";
import { colorClass, faqs, money, productSpecs } from "@/data/products";
import type { Product } from "@/data/products";
import { productsQuery } from "@/lib/shopify";
import { useCartStore } from "@/stores/cart";
export const Route = createFileRoute("/produto/$slug")({
  loader: async ({ context, params }) => {
    const products = await context.queryClient.ensureQueryData(productsQuery);
    const product = products.find((item) => item.handle === params.slug);
    if (product === undefined) {
      throw notFound();
    }
    return product;
  },
  head: ({ loaderData }) => {
    const title = `${loaderData?.title ?? "Produto indisponível"} | KADÊNCIA`;
    const description = loaderData?.description ?? "Conheça os acessórios de treino KADÊNCIA.";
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
  component: ProductPage,
});
function ProductPage() {
  const product = Route.useLoaderData();
  return <ProductDetail key={product.id} product={product} />;
}
function ProductDetail({ product }: { readonly product: Product }): ReactElement {
  const [selectedId, setSelectedId] = useState(product.variants.nodes[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [recent, setRecent] = useState<Array<string>>([]);
  const { data: products } = useSuspenseQuery(productsQuery);
  const addItem = useCartStore((state) => state.addItem);
  const busy = useCartStore((state) => state.isLoading || state.isSyncing);
  const variant = product.variants.nodes.find((item) => item.id === selectedId);
  const color = variant?.title ?? "Preto";
  const price = Number(variant?.price.amount ?? "0");
  const oldPrice = Number(variant?.compareAtPrice?.amount ?? "0");
  const discount = oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0;
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem("kadencia-recent") ?? "[]");
      const previous = z.array(z.string()).parse(saved);
      setRecent(previous.filter((id) => id !== product.id));
      localStorage.setItem(
        "kadencia-recent",
        JSON.stringify([product.id, ...previous.filter((id) => id !== product.id)].slice(0, 5)),
      );
    } catch {
      setRecent([]);
    }
  }, [product.id]);
  const recentlySeen = recent
    .flatMap((id) => products.filter((item) => item.id === id))
    .slice(0, 4);
  const offer = product.tags.includes("run-slim")
    ? "Compre 1, leve 2. A cada duas unidades, você paga apenas uma."
    : product.tags.includes("flex-treino")
      ? "Mais treino, mais desconto: 10% em 2 unidades e 15% a partir de 3."
      : product.title.includes("Aero")
        ? "Black Friday 45% OFF. Preço válido enquanto durar o estoque desta remessa."
        : null;
  return (
    <>
      <section className="section container-store">
        <nav className="breadcrumb" aria-label="Navegação estrutural">
          <Link to="/">Início</Link>
          <ChevronRight size={13} />
          <Link to="/colecao/$slug" params={{ slug: "acessorios" }}>
            Acessórios
          </Link>
          <ChevronRight size={13} />
          <span className="truncate">{product.title}</span>
        </nav>
        <div className="product-detail">
          <div>
            <div className="detail-image">
              <ProductVisual product={product} color={color} />
            </div>
            <div className="thumbnails">
              {product.variants.nodes.map((item) => (
                <Button
                  key={item.id}
                  variant="quiet"
                  className={`thumbnail ${item.id === selectedId ? "active" : ""}`}
                  aria-label={`Ver ${item.title}`}
                  aria-pressed={item.id === selectedId}
                  onClick={() => {
                    setSelectedId(item.id);
                  }}
                >
                  <ProductVisual product={product} color={item.title} />
                </Button>
              ))}
            </div>
          </div>
          <div>
            <div className="eyebrow mb-4 text-mute">Seu treino, no seu ritmo</div>
            <h1 className="detail-title">{product.title}</h1>
            <div className="detail-price">
              {oldPrice > 0 && <del>{money(oldPrice)}</del>}
              <strong>{money(price)}</strong>
              {discount > 0 && <span className="discount-badge">-{discount}%</span>}
            </div>
            <p className="installments">ou 12x de {money(price / 12)} · 5% OFF no Pix</p>
            <p className="text-sm">
              Cor: <strong>{color}</strong>
            </p>
            <div className="swatches">
              {product.variants.nodes.map((item) => (
                <Button
                  key={item.id}
                  variant="quiet"
                  title={item.title}
                  className={`swatch ${colorClass(item.title)} ${selectedId === item.id ? "active" : ""}`}
                  aria-label={`Selecionar cor ${item.title}`}
                  aria-pressed={selectedId === item.id}
                  onClick={() => {
                    setSelectedId(item.id);
                  }}
                />
              ))}
            </div>
            {offer !== null && <div className="offer-box">{offer}</div>}
            <div className="purchase-row">
              <div className="quantity-picker">
                <Button
                  size="touch"
                  variant="quiet"
                  aria-label="Diminuir quantidade"
                  disabled={quantity <= 1}
                  onClick={() => {
                    setQuantity(quantity - 1);
                  }}
                >
                  <Minus />
                </Button>
                <span aria-live="polite">{quantity}</span>
                <Button
                  size="touch"
                  variant="quiet"
                  aria-label="Aumentar quantidade"
                  disabled={quantity >= 10}
                  onClick={() => {
                    setQuantity(quantity + 1);
                  }}
                >
                  <Plus />
                </Button>
              </div>
              <Button
                variant="brand"
                size="brand"
                className="buy-button flex-1"
                disabled={busy || variant === undefined || !variant.availableForSale}
                onClick={() => {
                  if (variant !== undefined) {
                    void addItem(product, variant, quantity);
                  }
                }}
              >
                {busy ? <Loader2 className="animate-spin" /> : <ShoppingBag />}
                {variant?.availableForSale === false ? "Esgotado" : "Adicionar ao carrinho"}
              </Button>
            </div>
            <p className="stock">
              ●{" "}
              {variant?.availableForSale === true
                ? "Em estoque, envio em até 2 dias úteis"
                : "Indisponível nesta cor"}
            </p>
            <div className="detail-trust">
              <div>
                <Truck />
                <span>Frete grátis</span>
              </div>
              <div>
                <RotateCcw />
                <span>Satisfação garantida</span>
              </div>
              <div>
                <ShieldCheck />
                <span>Pagamento seguro</span>
              </div>
            </div>
            <div className="product-description">
              <h3>Feito para acompanhar você.</h3>
              <p>{product.description}</p>
              <ul>
                {productSpecs(product).map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
              <p>Cada pedido sai embalado com cuidado e com código de rastreio.</p>
            </div>
            <Accordion type="single" collapsible className="mt-6">
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.title} value={`faq-${index}`}>
                  <AccordionTrigger>{faq.title}</AccordionTrigger>
                  <AccordionContent className="leading-relaxed text-mute">
                    {faq.text}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
      <section className="section container-store">
        <div className="section-heading">
          <h2>Visto recentemente</h2>
        </div>
        <div className="product-grid">
          {recentlySeen.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
        {recentlySeen.length === 0 && (
          <p className="text-sm text-mute">Nenhum produto visto anteriormente.</p>
        )}
        <div className="mt-9">
          <Button variant="outline" size="brand" asChild>
            <Link to="/colecao/$slug" params={{ slug: "black-friday" }}>
              <ArrowLeft /> Voltar à Black Friday
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
