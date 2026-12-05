import { useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { collections, money, productsIn } from "@/data/products";
import { productsQuery } from "@/lib/shopify";
import { useCartStore } from "@/stores/cart";
import { CartDrawer } from "./cart-drawer";
import { featuredVariant, ProductVisual } from "./product-visual";
export function Logo(): ReactElement {
  return (
    <span className="logo">
      <svg viewBox="0 0 22 20" aria-hidden="true" className="logo-mark">
        <rect x="0" y="8" width="4" height="12" />
        <rect x="6" y="2" width="4" height="18" />
        <rect x="12" y="11" width="4" height="9" />
        <rect x="18" y="5" width="4" height="15" />
      </svg>
      <span>
        KADÊNCIA <span className="logo-fit">FIT</span>
      </span>
    </span>
  );
}
export function StoreShell({ children }: { readonly children: ReactNode }): ReactElement {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [term, setTerm] = useState("");
  const [help, setHelp] = useState<string | null>(null);
  const { data: products = [] } = useQuery(productsQuery);
  const items = useCartStore((state) => state.items);
  const setOpen = useCartStore((state) => state.setOpen);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const matching = products.filter((product) =>
    product.title.toLocaleLowerCase("pt-BR").includes(term.toLocaleLowerCase("pt-BR")),
  );
  const visibleCollections = collections.filter(
    (collection) => products.length === 0 || productsIn(collection.slug, products).length > 0,
  );
  return (
    <>
      <div className="announcement">
        <strong>Frete grátis</strong> para todo o Brasil
        <span className="announcement-extra">
          {" "}
          · Até <strong>45% OFF</strong> enquanto durar o estoque
        </span>
      </div>
      <header className="store-header">
        <div className="header-main container-store">
          <Button
            className="mobile-menu-button"
            variant="header"
            size="touch"
            aria-label="Abrir menu"
            aria-expanded={menu}
            onClick={() => {
              setMenu(!menu);
            }}
          >
            {menu ? <X /> : <Menu />}
          </Button>
          <Link to="/" aria-label="KADÊNCIA FIT, início" className="header-logo">
            <Logo />
          </Link>
          <nav className={`header-nav ${menu ? "mobile-open" : ""}`} aria-label="Categorias">
            {visibleCollections.map((collection) => (
              <Link
                key={collection.slug}
                to="/colecao/$slug"
                params={{ slug: collection.slug }}
                activeProps={{ className: "active" }}
                className={collection.slug === "black-friday" ? "nav-sale" : ""}
                onClick={() => {
                  setMenu(false);
                }}
              >
                {collection.title}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Button
              variant="header"
              size="touch"
              aria-label="Buscar produtos"
              onClick={() => {
                setSearch(true);
              }}
            >
              <Search size={20} />
            </Button>
            <Button
              variant="header"
              size="touch"
              className="account-control"
              aria-label="Minha conta"
              onClick={() => {
                setHelp("Minha conta");
              }}
            >
              <UserRound size={20} />
            </Button>
            <Button
              variant="header"
              size="touch"
              className="relative"
              aria-label={`Abrir carrinho, ${count} itens`}
              onClick={() => {
                setOpen(true);
              }}
            >
              <ShoppingBag size={20} />
              {count > 0 && <span className="cart-counter">{count}</span>}
            </Button>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="store-footer">
        <div className="container-store">
          <div className="footer-grid">
            <div>
              <Link to="/" aria-label="KADÊNCIA FIT, início">
                <Logo />
              </Link>
              <p>
                Acessórios de treino para quem aparece todo dia. Nós acreditamos que constância
                vence intensidade.
              </p>
            </div>
            <div>
              <h3>Loja</h3>
              <div className="footer-links">
                {visibleCollections.map((collection) => (
                  <Link
                    key={collection.slug}
                    to="/colecao/$slug"
                    params={{ slug: collection.slug }}
                  >
                    {collection.title}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3>Ajuda</h3>
              <div className="footer-links">
                {["Rastrear pedido", "Trocas e devoluções", "Prazos de entrega", "Atendimento"].map(
                  (label) => (
                    <Button
                      variant="header"
                      key={label}
                      className="h-auto min-h-8 justify-start p-0 text-[15px] font-normal hover:bg-transparent hover:text-lime"
                      onClick={() => {
                        setHelp(label);
                      }}
                    >
                      {label}
                    </Button>
                  ),
                )}
              </div>
            </div>
            <div>
              <h3>Receba as ofertas</h3>
              <p>Seu próximo treino merece um desconto.</p>
              <form
                className="newsletter"
                onSubmit={(event) => {
                  event.preventDefault();
                  toast.success("Pronto! O cupom chega no seu e-mail.");
                  event.currentTarget.reset();
                }}
              >
                <input
                  type="email"
                  aria-label="Seu e-mail"
                  required
                  placeholder="Seu melhor e-mail"
                />
                <Button variant="brand" size="touch" className="w-auto px-4 text-sm" type="submit">
                  Quero <ArrowRight size={15} />
                </Button>
              </form>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Kadência Fit · CNPJ 00.000.000/0001-00</span>
            <span>Pix · Cartão em até 12x · Boleto</span>
          </div>
        </div>
      </footer>
      <CartDrawer />
      <Sheet open={search} onOpenChange={setSearch}>
        <SheetContent className="cart-drawer">
          <SheetHeader>
            <SheetTitle>Buscar produtos</SheetTitle>
            <SheetDescription>Encontre seu próximo acessório.</SheetDescription>
          </SheetHeader>
          <input
            className="search-input"
            aria-label="Buscar na loja"
            placeholder="Boné, pochete, fone..."
            value={term}
            onChange={(event) => {
              setTerm(event.target.value);
            }}
          />
          {matching.map((product) => (
            <Link
              className="search-result"
              key={product.id}
              to="/produto/$slug"
              params={{ slug: product.handle }}
              onClick={() => {
                setSearch(false);
              }}
            >
              <span className="search-art">
                <ProductVisual
                  product={product}
                  color={featuredVariant(product)?.title ?? "Preto"}
                />
              </span>
              <span>
                {product.title}
                <small>{money(product.variants.nodes[0]?.price.amount ?? "0")}</small>
              </span>
            </Link>
          ))}
          {matching.length === 0 && (
            <p className="py-6 text-sm text-mute">Nenhum produto encontrado.</p>
          )}
        </SheetContent>
      </Sheet>
      <Sheet
        open={help !== null}
        onOpenChange={(value) => {
          if (!value) {
            setHelp(null);
          }
        }}
      >
        <SheetContent className="cart-drawer">
          <SheetHeader>
            <SheetTitle>{help}</SheetTitle>
            <SheetDescription>KADÊNCIA FIT · Nós estamos com você.</SheetDescription>
          </SheetHeader>
          <div className="mt-6 text-sm leading-relaxed text-mute">
            {help === "Prazos de entrega"
              ? "Envio em até 2 dias úteis. Entrega em média de 7 a 15 dias úteis após a confirmação do pagamento."
              : help === "Trocas e devoluções"
                ? "Você pode solicitar troca ou devolução em até 7 dias após o recebimento, conforme o CDC. Garantia de 30 dias contra defeitos de fabricação."
                : help === "Rastrear pedido"
                  ? "Assim que seu pedido for despachado, nós enviaremos o código de rastreio por e-mail e WhatsApp."
                  : help === "Minha conta"
                    ? "Após a compra, os detalhes e as atualizações do seu pedido chegam no seu e-mail."
                    : "Nós estamos preparando nosso canal de atendimento. Em breve, você poderá falar diretamente com a KADÊNCIA FIT."}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
