import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import type { ReactElement } from "react";
import { z } from "zod";
import {
  ChevronRight,
  Minus,
  Play,
  Plus,
  ShoppingBag,
  Loader2,
  Truck,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  featuredVariant,
  lifestyleImageSrc,
  modelImageSrc,
  productVideoSrc,
  trainingImageSrc,
  ProductVisual,
} from "@/components/product-visual";
import { ProductReviews } from "@/components/product-reviews";
import { ProductStars } from "@/components/product-stars";
import { ProductCard } from "@/components/product-card";
import { ratingFor } from "@/data/reviews";
import {
  colorClass,
  discountPercent,
  faqs,
  homeCollection,
  money,
  productBenefits,
  productSpecs,
} from "@/data/products";
import type { Product, Variant } from "@/data/products";
import {
  bundleOptions,
  clampQuantity,
  offerFromTags,
  offerHeadline,
  offerTotal,
} from "@/lib/offers";
import { productsQuery } from "@/lib/shopify";
import { shopifyNumericId, trackMetaEvent } from "@/lib/meta-pixel";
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
    const title = `${loaderData?.title ?? "Produto indisponível"} | KADÊNCIA FIT`;
    const description = loaderData?.description ?? "Conheça os acessórios de treino KADÊNCIA FIT.";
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
function ProductPage(): ReactElement {
  const product = Route.useLoaderData();
  return <ProductDetail key={product.id} product={product} />;
}
function useRecentlySeen(productId: string): Array<string> {
  const [recent, setRecent] = useState<Array<string>>([]);
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem("kadencia-recent") ?? "[]");
      const previous = z.array(z.string()).parse(saved);
      setRecent(previous.filter((id) => id !== productId));
      localStorage.setItem(
        "kadencia-recent",
        JSON.stringify([productId, ...previous.filter((id) => id !== productId)].slice(0, 5)),
      );
    } catch {
      setRecent([]);
    }
  }, [productId]);
  return recent;
}
// The value of one option of a variant ("Cor", "Tamanho"), when the product
// has that option.
function variantOption(variant: Variant | undefined, name: string): string | undefined {
  return variant?.selectedOptions.find((item) => item.name === name)?.value;
}
function ProductDetail({ product }: { readonly product: Product }): ReactElement {
  const { data: products } = useSuspenseQuery(productsQuery);
  const variants = product.variants.nodes;
  const [selectedId, setSelectedId] = useState(featuredVariant(product)?.id ?? "");
  // The color is the "Cor" option when the product has one; otherwise the
  // variant title, which is the color for single-option products. Sizes come
  // from the "Tamanho" option when it exists.
  const colorValues = [
    ...new Set(variants.map((item) => variantOption(item, "Cor") ?? item.title)),
  ];
  const sizeValues = [
    ...new Set(
      variants
        .map((item) => variantOption(item, "Tamanho"))
        .filter((item): item is string => item !== undefined),
    ),
  ];
  function selectVariant(colorValue: string, sizeValue: string | undefined): void {
    const target = variants.find((item) => {
      const itemColor = variantOption(item, "Cor") ?? item.title;
      const itemSize = variantOption(item, "Tamanho");
      return itemColor === colorValue && (sizeValue === undefined || itemSize === sizeValue);
    });
    if (target !== undefined) {
      setSelectedId(target.id);
      setGallery("color");
    }
  }
  // Gallery view: the photo of the selected color, the model photo, the
  // lifestyle photos, or the product video. Picking a color always goes back
  // to the color photo.
  const [gallery, setGallery] = useState<
    "color" | "model" | "lifestyle" | "training" | "video" | "angle"
  >("color");
  const [angleIndex, setAngleIndex] = useState(0);
  // Extra Shopify photos that no color thumbnail shows: the other angles of
  // the product. Each color thumbnail shows the first photo whose alt text
  // names that color, so anything else is an angle worth its own thumbnail.
  const colorImageUrls = new Set(
    colorValues.map((item) => {
      const found = product.images.nodes.find(
        (image) =>
          image.altText
            ?.toLocaleLowerCase("pt-BR")
            .includes(item.toLocaleLowerCase("pt-BR")) === true,
      );
      return (found ?? product.images.nodes[0])?.url;
    }),
  );
  const extraImages = product.images.nodes.filter(
    (image) => !colorImageUrls.has(image.url),
  );
  const angleImage = gallery === "angle" ? extraImages[angleIndex] : undefined;
  const [failedMedia, setFailedMedia] = useState<Array<string>>([]);
  const lifestyle = lifestyleImageSrc(product.handle);
  const training = trainingImageSrc(product.handle);
  // A training photo that fails to load (for example, before the file is
  // uploaded) hides instead of showing a broken image.
  const showTraining = training !== undefined && !failedMedia.includes(training);
  const video = productVideoSrc(product.handle);
  const benefits = productBenefits(product);
  const offer = offerFromTags(product.tags);
  const variant = variants.find((item) => item.id === selectedId);
  const color = variantOption(variant, "Cor") ?? variant?.title ?? "Preto";
  const size = variantOption(variant, "Tamanho");
  const price = Number(variant?.price.amount ?? "0");
  const listPrice = Number(variant?.compareAtPrice?.amount ?? "0");
  const bundles = bundleOptions(offer, price);
  const [quantity, setQuantity] = useState(bundles[0]?.quantity ?? 1);
  const [showBar, setShowBar] = useState(false);
  const buyRef = useRef<HTMLDivElement>(null);
  const addItem = useCartStore((state) => state.addItem);
  const busy = useCartStore((state) => state.isLoading || state.isSyncing);
  const recent = useRecentlySeen(product.id);
  const model = modelImageSrc(product.handle, color);
  // A model photo that fails to load (for example, before the file is
  // uploaded) hides instead of showing a broken image.
  const showModel = model !== undefined && !failedMedia.includes(model);
  const discount = discountPercent(variant);
  const total = offerTotal(price, quantity, offer);
  const saving = Math.max(listPrice * quantity - total, 0);
  const available = variant?.availableForSale === true;
  const back = homeCollection();
  // The small type label above the title duplicates the title when the title
  // already starts with the type ("Boné" above "Boné Kadencia ..."), so hide
  // it in that case instead of stacking the same word twice.
  const showType = !product.title
    .toLocaleLowerCase("pt-BR")
    .startsWith(product.productType.toLocaleLowerCase("pt-BR"));
  const headline = offerHeadline(offer);
  const rating = ratingFor(product.handle);
  // The product object is replaced when Shopify data refreshes, so the last
  // reported id keeps ViewContent to one event per product viewed.
  const viewedRef = useRef<string | null>(null);
  useEffect(() => {
    if (viewedRef.current === product.id) {
      return;
    }
    viewedRef.current = product.id;
    const first = product.variants.nodes[0];
    trackMetaEvent("ViewContent", {
      content_ids: [shopifyNumericId(product.id)],
      content_name: product.title,
      content_type: "product_group",
      value: Number(first?.price.amount ?? "0"),
      currency: first?.price.currencyCode ?? "BRL",
    });
  }, [product]);
  useEffect(() => {
    const target = buyRef.current;
    if (target === null) {
      return () => {};
    }
    const observer = new IntersectionObserver(([entry]) => {
      setShowBar(entry !== undefined && !entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(target);
    return () => {
      observer.disconnect();
    };
  }, []);
  function buy(): void {
    if (variant !== undefined) {
      void addItem(product, variant, quantity);
    }
  }
  function markFailed(src: string): void {
    setFailedMedia((previous) => (previous.includes(src) ? previous : [...previous, src]));
  }
  const seen = recent.flatMap((id) => products.filter((item) => item.id === id)).slice(0, 4);
  const related =
    seen.length > 0 ? seen : products.filter((item) => item.id !== product.id).slice(0, 4);
  const buyLabel = available ? "Adicionar ao carrinho" : "Esgotado nesta cor";
  return (
    <>
      <section className="section container-store">
        <nav className="breadcrumb" aria-label="Navegação estrutural">
          <Link to="/">Início</Link>
          <ChevronRight size={13} />
          <Link to="/colecao/$slug" params={{ slug: back.slug }}>
            {back.title}
          </Link>
          <ChevronRight size={13} />
          <span className="truncate">{product.title}</span>
        </nav>
        <div className="product-detail">
          <div className="detail-gallery">
            <div className="detail-image">
              {discount > 0 && <span className="pcard-off">-{discount}%</span>}
              <div
                key={
                  gallery === "color"
                    ? `color-${color}`
                    : gallery === "angle"
                      ? `angle-${angleIndex}`
                      : gallery
                }
                className="hero-swap"
              >
                {gallery === "model" && showModel && model !== undefined ? (
                  <img
                    className="detail-cover"
                    src={model}
                    alt={`${product.title} em modelo`}
                    loading="lazy"
                    onError={() => {
                      markFailed(model);
                    }}
                  />
                ) : gallery === "lifestyle" && lifestyle !== undefined ? (
                  <img
                    className="detail-cover"
                    src={lifestyle}
                    alt={`${product.title} em uso`}
                    loading="lazy"
                  />
                ) : gallery === "training" && showTraining && training !== undefined ? (
                  <img
                    className="detail-cover"
                    src={training}
                    alt={`${product.title} em treino`}
                    loading="lazy"
                    onError={() => {
                      markFailed(training);
                    }}
                  />
                ) : gallery === "video" && video !== undefined ? (
                  <video className="detail-cover" src={video} muted autoPlay loop playsInline />
                ) : gallery === "angle" && angleImage !== undefined ? (
                  <img
                    className="detail-cover"
                    src={angleImage.url}
                    alt={`${product.title} — foto ${angleIndex + 1}`}
                    loading="lazy"
                  />
                ) : (
                  <ProductVisual product={product} color={color} />
                )}
              </div>
            </div>
            <div className="thumbnails">
              {colorValues.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={`thumbnail ${gallery === "color" && item === color ? "active" : ""}`}
                  aria-label={`Ver ${item}`}
                  aria-pressed={gallery === "color" && item === color}
                  onClick={() => {
                    selectVariant(item, size);
                  }}
                >
                  <ProductVisual product={product} color={item} />
                </button>
              ))}
              {extraImages.map((image, index) => (
                <button
                  type="button"
                  key={image.url}
                  className={`thumbnail ${gallery === "angle" && index === angleIndex ? "active" : ""}`}
                  aria-label={`Ver foto ${index + 1} de ${product.title}`}
                  aria-pressed={gallery === "angle" && index === angleIndex}
                  onClick={() => {
                    setAngleIndex(index);
                    setGallery("angle");
                  }}
                >
                  <img src={image.url} alt="" loading="lazy" />
                </button>
              ))}
              {showModel && model !== undefined && (
                <button
                  type="button"
                  className={`thumbnail ${gallery === "model" ? "active" : ""}`}
                  aria-label={`Ver ${product.title} em modelo`}
                  aria-pressed={gallery === "model"}
                  onClick={() => {
                    setGallery("model");
                  }}
                >
                  <img
                    src={model}
                    alt=""
                    loading="lazy"
                    onError={() => {
                      markFailed(model);
                    }}
                  />
                </button>
              )}
              {lifestyle !== undefined && (
                <button
                  type="button"
                  className={`thumbnail ${gallery === "lifestyle" ? "active" : ""}`}
                  aria-label={`Ver ${product.title} em uso`}
                  aria-pressed={gallery === "lifestyle"}
                  onClick={() => {
                    setGallery("lifestyle");
                  }}
                >
                  <img src={lifestyle} alt="" loading="lazy" />
                </button>
              )}
              {showTraining && training !== undefined && (
                <button
                  type="button"
                  className={`thumbnail ${gallery === "training" ? "active" : ""}`}
                  aria-label={`Ver ${product.title} em treino`}
                  aria-pressed={gallery === "training"}
                  onClick={() => {
                    setGallery("training");
                  }}
                >
                  <img
                    src={training}
                    alt=""
                    loading="lazy"
                    onError={() => {
                      markFailed(training);
                    }}
                  />
                </button>
              )}
              {video !== undefined && (
                <button
                  type="button"
                  className={`thumbnail ${gallery === "video" ? "active" : ""}`}
                  aria-label={`Ver vídeo de ${product.title}`}
                  aria-pressed={gallery === "video"}
                  onClick={() => {
                    setGallery("video");
                  }}
                >
                  <video src={video} muted playsInline preload="metadata" />
                  <span className="thumbnail-play" aria-hidden="true">
                    <Play size={18} />
                  </span>
                </button>
              )}
            </div>
          </div>
          <div className="detail-info">
            {showType && <p className="detail-type">{product.productType}</p>}
            <h1 className="detail-title">{product.title}</h1>
            {rating !== null && rating.hasReviews && (
              <a className="detail-stars" href="#avaliacoes">
                <ProductStars handle={product.handle} />
              </a>
            )}
            {rating !== null && !rating.hasReviews && (
              <span className="detail-stars">
                <ProductStars handle={product.handle} />
              </span>
            )}
            <div className="detail-price">
              <strong>{money(price)}</strong>
              {listPrice > price && <del>{money(listPrice)}</del>}
              {discount > 0 && <span className="discount-badge">-{discount}%</span>}
            </div>
            <p className="installments">em até 12x no cartão, Pix ou boleto</p>
            {headline !== null && <p className="offer-box">{headline}</p>}
            <div className="detail-block">
              <p className="detail-label">
                Cor: <strong>{color}</strong>
              </p>
              <div className="swatches">
                {colorValues.map((item) => {
                  const availableColor = variants.some(
                    (variantItem) =>
                      (variantOption(variantItem, "Cor") ?? variantItem.title) === item &&
                      variantItem.availableForSale,
                  );
                  return (
                    <button
                      type="button"
                      key={item}
                      title={item}
                      className={`swatch ${colorClass(item)} ${item === color ? "active" : ""} ${availableColor ? "" : "sold"}`}
                      aria-label={`Selecionar cor ${item}`}
                      aria-pressed={item === color}
                      onClick={() => {
                        selectVariant(item, size);
                      }}
                    />
                  );
                })}
              </div>
            </div>
            {sizeValues.length > 0 && (
              <div className="detail-block">
                <p className="detail-label">
                  Tamanho: <strong>{size ?? "Selecione"}</strong>
                </p>
                <div className="size-row">
                  {sizeValues.map((item) => (
                    <button
                      type="button"
                      key={item}
                      className={`size-button ${item === size ? "active" : ""}`}
                      aria-label={`Selecionar tamanho ${item}`}
                      aria-pressed={item === size}
                      onClick={() => {
                        selectVariant(color, item);
                      }}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {bundles.length > 0 ? (
              <fieldset className="bundles">
                <legend className="detail-label">Escolha seu kit</legend>
                {bundles.map((bundle) => (
                  <label
                    key={bundle.quantity}
                    className={`bundle ${quantity === bundle.quantity ? "active" : ""}`}
                  >
                    <input
                      type="radio"
                      name="kit"
                      checked={quantity === bundle.quantity}
                      onChange={() => {
                        setQuantity(bundle.quantity);
                      }}
                    />
                    <span className="bundle-text">
                      <b>{bundle.label}</b>
                      <small>{bundle.note}</small>
                    </span>
                    <span className="bundle-price">
                      <b>{money(bundle.total)}</b>
                      <small>{money(bundle.each)} cada</small>
                    </span>
                    {bundle.best && <span className="bundle-flag">Menor preço por unidade</span>}
                  </label>
                ))}
              </fieldset>
            ) : null}
            <div className="purchase-row" ref={buyRef}>
              {bundles.length === 0 && (
                <div className="quantity-picker">
                  <Button
                    size="touch"
                    variant="quiet"
                    aria-label="Diminuir quantidade"
                    disabled={quantity <= 1}
                    onClick={() => {
                      setQuantity(clampQuantity(quantity - 1));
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
                      setQuantity(clampQuantity(quantity + 1));
                    }}
                  >
                    <Plus />
                  </Button>
                </div>
              )}
              <Button
                variant="brand"
                size="brand"
                className="buy-button flex-1"
                disabled={busy || variant === undefined || !available}
                onClick={buy}
              >
                {busy ? <Loader2 className="animate-spin" /> : <ShoppingBag />}
                {buyLabel}
              </Button>
            </div>
            {saving > 0.009 && (
              <p className="saving">Você economiza {money(saving)} nesta compra.</p>
            )}
            <p className="coupon-hint">
              Primeira compra? Ganhe 5% OFF com o cupom <b>PRIMEIRACOMPRA</b>.
            </p>
            <ul className="detail-facts">
              <li>
                <Truck />
                <span>
                  <b>Frete grátis.</b>
                </span>
              </li>
              <li>
                <RotateCcw />
                <span>
                  <b>Troca em 7 dias</b>
                </span>
              </li>
              <li>
                <ShieldCheck />
                <span>
                  <b>Pagamento seguro.</b>
                </span>
              </li>
            </ul>
            <Accordion type="single" collapsible defaultValue="sobre" className="detail-accordion">
              <AccordionItem value="sobre">
                <AccordionTrigger>Sobre o produto</AccordionTrigger>
                <AccordionContent className="product-description">
                  <p>{product.description}</p>
                  {benefits.length > 0 &&
                    benefits.map((benefit) => (
                      <div key={benefit.heading} className="product-benefit">
                        <h3>{benefit.heading}</h3>
                        <p>{benefit.text}</p>
                        {benefit.image !== undefined && benefit.alt !== undefined && (
                          <img src={benefit.image} alt={benefit.alt} loading="lazy" />
                        )}
                      </div>
                    ))}
                  <ul>
                    {productSpecs(product).map((spec) => (
                      <li key={spec}>{spec}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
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
      <ProductReviews handle={product.handle} />
      {related.length > 0 && (
        <section className="section container-store">
          <div className="section-heading">
            <h2>{seen.length > 0 ? "Visto recentemente" : "Combina com"}</h2>
          </div>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
      <div className={`buy-bar ${showBar ? "show" : ""}`} aria-hidden={!showBar}>
        <div className="buy-bar-info">
          <b>{money(total)}</b>
          <span>
            {color}
            {quantity > 1 ? ` · ${quantity} un.` : ""}
          </span>
        </div>
        <Button
          variant="brand"
          size="brand"
          tabIndex={showBar ? 0 : -1}
          disabled={busy || variant === undefined || !available}
          onClick={buy}
        >
          {busy ? <Loader2 className="animate-spin" /> : "Comprar"}
        </Button>
      </div>
    </>
  );
}
