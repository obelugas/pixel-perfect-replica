import { z } from "zod";

export const variantSchema = z.object({
  id: z.string(),
  title: z.string(),
  availableForSale: z.boolean(),
  price: z.object({ amount: z.string(), currencyCode: z.string() }),
  compareAtPrice: z.object({ amount: z.string() }).nullable(),
  selectedOptions: z.array(z.object({ name: z.string(), value: z.string() })),
});
export const productSchema = z.object({
  id: z.string(),
  title: z.string(),
  handle: z.string(),
  description: z.string(),
  productType: z.string(),
  tags: z.array(z.string()),
  images: z.object({
    nodes: z.array(z.object({ url: z.string(), altText: z.string().nullable() })),
  }),
  variants: z.object({ nodes: z.array(variantSchema) }),
});
export type Product = z.infer<typeof productSchema>;
export type Variant = z.infer<typeof variantSchema>;
export const colors = [
  { name: "Preto", className: "color-black" },
  { name: "Branco", className: "color-white" },
  { name: "Grafite", className: "color-graphite" },
  { name: "Areia", className: "color-sand" },
  { name: "Café", className: "color-coffee" },
  { name: "Verde-oliva", className: "color-olive" },
  { name: "Azul-noite", className: "color-blue" },
  { name: "Vinho", className: "color-wine" },
  { name: "Lima", className: "color-lime" },
];
export function colorClass(name: string): string {
  return colors.find((color) => color.name === name)?.className ?? "color-black";
}
export function money(amount: number | string): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    Number(amount),
  );
}
export function productTag(product: Readonly<Product>): string | undefined {
  return product.tags.find((tag) =>
    ["45% OFF", "Compre 1 leve 2", "Desconto progressivo"].includes(tag),
  );
}
export function productSpecs(product: Readonly<Product>): ReadonlyArray<string> {
  if (product.title.includes("Aero")) {
    return [
      "Microfibra de poliéster (tactel)",
      "Fivela traseira · tamanho único",
      "Corrida, academia, trilha e dia a dia",
    ];
  }
  if (product.title.includes("Run Slim")) {
    return [
      "Neoprene com elastano",
      "1 bolso principal + 1 interno",
      "Alça ajustável de 70 a 120 cm",
    ];
  }
  if (product.title.includes("Flex")) {
    return ["Nylon ripstop", "2 bolsos com zíper", "Alça com fecho rápido"];
  }
  if (product.title.includes("Light")) {
    return ["Poliéster perfurado", "Velcro traseiro", "Peso: 58 g"];
  }
  if (product.title.includes("Trail")) {
    return ["Tactel com proteção UV", "Cordão com trava", "Trilha, ciclismo e praia"];
  }
  return ["Bluetooth 5.3", "Resistente a suor e respingos", "5 h por carga · 20 h com o estojo"];
}
export const collections = [
  { slug: "acessorios", title: "Acessórios" },
  { slug: "feminino", title: "Moda feminina" },
  { slug: "masculino", title: "Moda masculina" },
  { slug: "black-friday", title: "Black Friday" },
];
export const faqs = [
  {
    title: "Quais são as opções de pagamento?",
    text: "Pix com aprovação na hora, cartão em até 12x e boleto.",
  },
  {
    title: "Como recebo o código de rastreio?",
    text: "Assim que o pedido é despachado, nós enviamos o código por e-mail e WhatsApp.",
  },
  {
    title: "Qual é o prazo de entrega?",
    text: "Em média, de 7 a 15 dias úteis após a confirmação do pagamento.",
  },
  {
    title: "Como funciona a troca e devolução?",
    text: "Você tem 7 dias após o recebimento para trocar ou devolver, conforme o CDC.",
  },
  {
    title: "Existem tarifas ou taxas extras?",
    text: "Frete grátis e preço final, sem taxas extras.",
  },
  { title: "O produto tem garantia?", text: "30 dias contra defeitos de fabricação." },
  {
    title: "O site e a loja são seguros?",
    text: "SSL e checkout criptografado. Nós não armazenamos dados do cartão.",
  },
];
