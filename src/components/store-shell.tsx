import { useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, Search, ShoppingBag, Truck, UserRound, X } from "lucide-react";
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
    <img
      src="/logo-kadencia-fit.webp"
      alt="KADÊNCIA FIT"
      width={1492}
      height={266}
      className="logo-img"
    />
  );
}
// Search ignores accents so "bone" finds "boné".
function normalizeSearch(value: string): string {
  return value.normalize("NFD").replaceAll(/[\u0300-\u036F]/gu, "").toLocaleLowerCase("pt-BR");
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
    normalizeSearch(product.title).includes(normalizeSearch(term)),
  );
  const visibleCollections = collections.filter(
    (collection) => products.length === 0 || productsIn(collection.slug, products).length > 0,
  );
  return (
    <>
      <div className="announcement">
        <Truck size={15} aria-hidden="true" />
        <span>
          <strong>Frete grátis</strong> para todo o Brasil
          <span className="announcement-extra">
            {" "}
            · 1º pedido com 5% OFF: PRIMEIRACOMPRA · Envio em até 2 dias úteis
          </span>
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
            <Link
              to="/fale-conosco"
              activeProps={{ className: "active" }}
              onClick={() => {
                setMenu(false);
              }}
            >
              Fale conosco
            </Link>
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
                {["Rastrear pedido", "Trocas e devoluções", "Prazos de entrega"].map((label) => (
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
                ))}
                <Link to="/fale-conosco">Fale conosco</Link>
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
          <div className="footer-contact">
            Atendimento:{" "}
            <a href="mailto:kadenciafit@gmail.com">kadenciafit@gmail.com</a>
            {" · "}
            <a href="https://wa.me/5516993897558" target="_blank" rel="noreferrer">
              WhatsApp (16) 99389-7558
            </a>
            {", seg a sex 9h–18h · "}
            <a href="https://www.instagram.com/kadenciafitoficial" target="_blank" rel="noreferrer">
              @kadenciafitoficial
            </a>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Kadência Fit · CNPJ 50.634.715/0001-74</span>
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
            {help === "Prazos de entrega" ? (
              "Envio em até 2 dias úteis. Entrega em 3 a 8 dias úteis no envio padrão (grátis) ou em 2 a 5 dias úteis no expresso (R$27,90)."
            ) : help === "Trocas e devoluções" ? (
              <>
                <p>
                  Você tem 7 dias corridos após o recebimento para trocar ou devolver, conforme o
                  art. 49 do CDC.
                </p>
                <p className="mt-3">Para solicitar:</p>
                <ol className="mt-1 list-decimal pl-5">
                  <li>
                    Chame no WhatsApp (16) 99389-7558 ou escreva para kadenciafit@gmail.com,
                    informando o número do pedido e o motivo.
                  </li>
                  <li>Nós passamos as instruções de postagem da devolução.</li>
                  <li>
                    Após o recebimento e a conferência do produto, o reembolso sai em até 7 dias
                    úteis, pelo mesmo meio de pagamento.
                  </li>
                </ol>
                <p className="mt-3">Defeito de fabricação tem garantia de 30 dias.</p>
              </>
            ) : help === "Rastrear pedido" ? (
              "Assim que seu pedido for despachado, nós enviaremos o código de rastreio por e-mail e WhatsApp."
            ) : help === "Minha conta" ? (
              "Após a compra, os detalhes e as atualizações do seu pedido chegam no seu e-mail."
            ) : (
              <>
                Fale com a gente no WhatsApp (16) 99389-7558, de segunda a sexta, das 9h às 18h,
                ou pelo e-mail kadenciafit@gmail.com. Para trocas e devoluções, informe o número
                do pedido.
              </>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
