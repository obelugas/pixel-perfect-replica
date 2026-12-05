import { useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, Search, ShoppingBag, UserRound, Truck, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { collections } from "@/data/products";
import { productsQuery } from "@/lib/shopify";
import { useCartStore } from "@/stores/cart";
import { CartDrawer } from "./cart-drawer";
export function Logo(): ReactElement {
  return (
    <span className="logo">
      KADÊNCI<span>A</span>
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
  return (
    <>
      <div className="announcement">
        <strong>FRETE GRÁTIS</strong> para todo o Brasil <span className="mx-2">·</span> Black
        Friday com até <strong>45% OFF</strong>
      </div>
      <header className="store-header">
        <div className="header-main container-store">
          <div className="header-note">
            <Truck size={17} /> Seu ritmo. Nossa entrega.
          </div>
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
          <Link to="/" aria-label="KADÊNCIA, início">
            <Logo />
          </Link>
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
              <span className="cart-counter">{count}</span>
            </Button>
          </div>
        </div>
        <nav className={`header-nav ${menu ? "mobile-open" : ""}`} aria-label="Categorias">
          {collections.map((collection) => (
            <Link
              key={collection.slug}
              to="/colecao/$slug"
              params={{ slug: collection.slug }}
              onClick={() => {
                setMenu(false);
              }}
            >
              {collection.title}
            </Link>
          ))}
        </nav>
      </header>
      <main>{children}</main>
      <footer className="store-footer">
        <div className="container-store">
          <div className="footer-grid">
            <div>
              <Link to="/" aria-label="KADÊNCIA, início">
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
                {collections.map((collection) => (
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
                      className="h-auto min-h-8 justify-start p-0 text-xs font-normal"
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
            <span>© 2026 Kadência · CNPJ 00.000.000/0001-00</span>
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
              {product.title}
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
            <SheetDescription>KADÊNCIA · Nós estamos com você.</SheetDescription>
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
                    : "Nós estamos preparando nosso canal de atendimento. Em breve, você poderá falar diretamente com a KADÊNCIA."}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
