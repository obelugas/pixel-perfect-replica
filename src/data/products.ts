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
  { name: "Verde", className: "color-green" },
  { name: "Cinza", className: "color-gray" },
  { name: "Rosa", className: "color-pink" },
  { name: "Azul", className: "color-royal" },
  { name: "Laranja", className: "color-orange" },
];
export function colorClass(name: string): string {
  return (
    colors.find(
      (color) => color.name.toLocaleLowerCase("pt-BR") === name.toLocaleLowerCase("pt-BR"),
    )?.className ?? "color-black"
  );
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
      "Neoprene resistente a líquidos e suor",
      "3 compartimentos · 2 bolsos laterais",
      "Cinta elástica ajustável até 120 cm",
    ];
  }
  if (product.title.includes("Flex")) {
    return [
      "Neoprene resistente a líquidos e suor",
      "3 compartimentos · 2 bolsos laterais",
      "Cinta elástica ajustável até 120 cm",
    ];
  }
  if (product.title.includes("Octo")) {
    return [
      "Borracha resistente com ventosas MaxGrip Tech",
      "Par direito e esquerdo · tamanho único",
      "Puxadas, remadas, barra fixa e halteres",
    ];
  }
  return [
    "Bluetooth 5.0",
    "Microfone embutido · cancelamento de ruído",
    "Resistente a suor e umidade",
  ];
}
export interface ProductBenefit {
  heading: string;
  text: string;
  image: string;
  alt: string;
}
export function productBenefits(product: Readonly<Product>): ReadonlyArray<ProductBenefit> {
  if (product.title.includes("Aero")) {
    return [
      {
        heading: "Chega de suor escorrendo: foco total no treino, sem incômodo",
        text: "Feito com tecido ultra respirável, o Aero Tactel evapora a umidade na hora e impede que o suor atrapalhe sua visão. Frescor constante e cabeça seca, mesmo nos treinos de alta intensidade.",
        image: "/produtos/bone-aero-tactel-respiravel-treino-homem.webp",
        alt: "Homem treinando com o Boné Aero Tactel preto",
      },
      {
        heading: "Ventilação que respira junto: sem abafamento no treino",
        text: "Os painéis perfurados deixam o ar circular e evitam aquele abafamento que incomoda no treino. Cabeça fresca, sem umidade acumulada.",
        image: "/produtos/bone-aero-tactel-respiravel-modelo-areia.webp",
        alt: "Modelo usando o Boné Aero Tactel areia ao ar livre",
      },
      {
        heading: "Visual sempre impecável: secagem rápida, aparência de novo por mais tempo",
        text: "O tactel de secagem rápida não segura suor, então o boné mantém a aparência de novo por muito mais tempo. Durabilidade e estilo pro dia a dia e pro treino.",
        image: "/produtos/bone-aero-tactel-respiravel-modelo-vinho.webp",
        alt: "Modelo usando o Boné Aero Tactel vinho na rua",
      },
    ];
  }
  if (product.title.includes("Octo")) {
    return [
      {
        heading: "Chega de calo e de mão ardendo no meio da série",
        text: "O calo racha, arde e faz você soltar a barra antes do músculo cansar. O grip protege justamente a região de contato com a barra, então você termina a série sem a mão destruída.",
        image: "/produtos/grip-kadencia-octo-pro-lifestyle.webp",
        alt: "Mãos usando o Grip Kadencia Octo na barra",
      },
      {
        heading: "Pegada firme até a última repetição",
        text: "As ventosas MaxGrip Tech grudam no equipamento e as ondulações posicionam os dedos no lugar certo. Nada de barra escorregando na mão suada no meio do exercício.",
        image: "/produtos/grip-kadencia-octo-pro.webp",
        alt: "Grip Kadencia Octo preto",
      },
      {
        heading: "Um grip para o treino inteiro",
        text: "Puxada alta, remada, barra fixa, halteres. Um par só resolve a pegada de todo o treino de costas e braço, sem trocar de acessório entre os exercícios.",
        image: "/produtos/grip-kadencia-octo-pro-treino.webp",
        alt: "Homem fazendo puxada alta com o Grip Kadencia Octo",
      },
    ];
  }
  return [];
}
export const collections = [
  {
    slug: "acessorios",
    title: "Acessórios",
    line: "Bonés, pochetes e fones para treinar sem pensar no equipamento.",
  },
  { slug: "feminino", title: "Moda feminina", line: "Peças de treino femininas." },
  { slug: "masculino", title: "Moda masculina", line: "Peças de treino masculinas." },
  {
    slug: "black-friday",
    title: "Black Friday",
    line: "Os preços mais baixos da temporada, enquanto durar o estoque.",
  },
];
// Products of a collection, read from the Shopify tags (the slug is the tag).
export function productsIn(slug: string, products: ReadonlyArray<Product>): Array<Product> {
  return products.filter((product) => product.tags.includes(slug));
}
// The collection a product page points back to: the sale first, if it is part of it.
export function homeCollection(product: Readonly<Product>): { slug: string; title: string } {
  const sale = product.tags.includes("black-friday");
  return sale
    ? { slug: "black-friday", title: "Black Friday" }
    : { slug: "acessorios", title: "Acessórios" };
}
export function discountPercent(variant: Readonly<Variant> | undefined): number {
  if (variant === undefined || variant.compareAtPrice === null) {
    return 0;
  }
  const list = Number(variant.compareAtPrice.amount);
  const price = Number(variant.price.amount);
  return list > price ? Math.round((1 - price / list) * 100) : 0;
}
export const faqs = [
  {
    title: "Quais são as opções de pagamento?",
    text: "Pix com aprovação na hora, cartão de crédito em até 12x e boleto.",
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
