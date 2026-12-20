// Customer reviews collected from the real Shopee listings (2026-12-07).
// Texts are verbatim from the research file; nothing was invented or edited.
// The grip reviews below came from the Fiber official site instead (2026-12-13),
// because the Shopee listing was not reachable; texts are verbatim as well.
// Photos live at /reviews/<product-slug>/<file>.webp once uploaded.
export interface ProductReview {
  reviewer: string;
  stars: number;
  date: string;
  variant?: string;
  text: string;
  photos: Array<string>;
}

export const reviewsByHandle = {
  "bone-aero-tactel-respiravel": [
    {
      reviewer: "syennesy",
      stars: 5,
      date: "2026-04-13",
      variant: "Preto",
      text: "Cor: Preto. O produto é ótimo, recomendo!!!",
      photos: ["/reviews/bone-aero-tactel-respiravel/syennesy-1.webp"],
    },
    {
      reviewer: "danieldeassis19",
      stars: 5,
      date: "2025-03-21",
      text: "Produto de ótima qualidade. Ficou perfeito. Entrega rápida.",
      photos: [
        "/reviews/bone-aero-tactel-respiravel/danieldeassis19-1.webp",
        "/reviews/bone-aero-tactel-respiravel/danieldeassis19-2.webp",
      ],
    },
    {
      reviewer: "quesiagueivara",
      stars: 5,
      date: "2025-01-18",
      variant: "Preto",
      text: "Produto de qualidade, muito bonito e leve. Recomendo",
      photos: ["/reviews/bone-aero-tactel-respiravel/quesiagueivara-1.webp"],
    },
    {
      reviewer: "jefflimamoreira",
      stars: 5,
      date: "2025-09-04",
      variant: "Preto",
      text: "Produto muito bom, qualidade incrível, muito bonito, chegou antes do prazo",
      photos: [
        "/reviews/bone-aero-tactel-respiravel/jefflimamoreira-1.webp",
        "/reviews/bone-aero-tactel-respiravel/jefflimamoreira-2.webp",
      ],
    },
    {
      reviewer: "k*****s",
      stars: 5,
      date: "2025-02-26",
      text: "Ótima qualidade",
      photos: [
        "/reviews/bone-aero-tactel-respiravel/ks-1.webp",
        "/reviews/bone-aero-tactel-respiravel/ks-2.webp",
      ],
    },
    {
      reviewer: "cachorrosgalatico",
      stars: 5,
      date: "2025-10-04",
      variant: "Cinza Claro",
      text: "Boné excelente!",
      photos: ["/reviews/bone-aero-tactel-respiravel/cachorrosgalatico-1.webp"],
    },
  ],
  "fone-k-pulse-tws-a-prova-d-agua": [
    {
      reviewer: "wilkersantana895",
      stars: 5,
      date: "2023-09-08",
      text: "Produto chegou bem embalado e conforme descrito na imagem, igualzinho da forma que pedi .... a entrega está de parabéns não demorou pra chegar, menos de 8 dias...",
      photos: [
        "/reviews/fone-k-pulse-tws-a-prova-d-agua/wilkersantana895-1.webp",
        "/reviews/fone-k-pulse-tws-a-prova-d-agua/wilkersantana895-2.webp",
      ],
    },
    {
      reviewer: "marlciacardoso204",
      stars: 5,
      date: "2024-07-08",
      variant: "E6s",
      text: "Super recomendo,produto veio funcionando muito bem,fiquei impressionado com a rapidez da entrega pedi dia 2 e chegou dia 8,podem comprar sem medo,vendedor enviou o produto rápido.",
      photos: [
        "/reviews/fone-k-pulse-tws-a-prova-d-agua/marlciacardoso204-1.webp",
        "/reviews/fone-k-pulse-tws-a-prova-d-agua/marlciacardoso204-2.webp",
      ],
    },
    {
      reviewer: "marleif2",
      stars: 5,
      date: "2023-10-17",
      text: "Muito bom, funciona perfeitamente, o áudio é excelente, comprei 2 sem querer rsrs, mas dei um pro meu marido e ele também gostou, valeu super a pena, perfeito ❤️",
      photos: [
        "/reviews/fone-k-pulse-tws-a-prova-d-agua/marleif2-1.webp",
        "/reviews/fone-k-pulse-tws-a-prova-d-agua/marleif2-2.webp",
      ],
    },
    {
      reviewer: "bciqeebusd",
      stars: 5,
      date: "2023-12-28",
      text: "Funcionando perfeitamente! Chegou dentro do prazo vale muito a pena o investimento, ótimo custo benefício",
      photos: [
        "/reviews/fone-k-pulse-tws-a-prova-d-agua/bciqeebusd-1.webp",
        "/reviews/fone-k-pulse-tws-a-prova-d-agua/bciqeebusd-2.webp",
      ],
    },
    {
      reviewer: "rodrigo51joao",
      stars: 5,
      date: "2023-12-30",
      text: "Bom produto! Bom custo benefício!\nBom vendedor! Boa entrega!\nEstou comprando mais 1 fone igual.",
      photos: [
        "/reviews/fone-k-pulse-tws-a-prova-d-agua/rodrigo51joao-1.webp",
        "/reviews/fone-k-pulse-tws-a-prova-d-agua/rodrigo51joao-2.webp",
      ],
    },
  ],
  "grip-kadencia-octo-pro": [
    {
      reviewer: "Gregorio B.",
      stars: 5,
      date: "2026-11-26",
      variant: "Preto",
      text: "Muito bom o material, realmente melhora a performance, confortável e diferenciado",
      photos: ["/reviews/grip-kadencia-octo-pro/gregorio-b-1.webp"],
    },
    {
      reviewer: "ARILSON M.",
      stars: 5,
      date: "2026-10-14",
      variant: "Preto",
      text: "Tamanho ideal, encaixe perfeito nas mãos, excelente grip.",
      photos: [
        "/reviews/grip-kadencia-octo-pro/arilson-m-1.webp",
        "/reviews/grip-kadencia-octo-pro/arilson-m-2.webp",
      ],
    },
    {
      reviewer: "LIVIA G.",
      stars: 5,
      date: "2026-10-11",
      text: "O produto foi entregue dentro do prazo e com uma caixa para transporte. O produto tem bom ajuste e funcionou conforme esperado.",
      photos: ["/reviews/grip-kadencia-octo-pro/livia-g-1.webp"],
    },
  ],
  "pochete-run-slim": [
    {
      reviewer: "e*****l",
      stars: 5,
      date: "2024-12-01",
      variant: "PRETO",
      text: "Qualidade: Ótima. Parecido com anúncio: Sim. Tamanho: Cabe em cinturas pequenas até as maiores. Chegou rápido e certinho. O material é bem resistente e bonito. As tiras são de elástico bem grosso, que tem fivelas ajustáveis e ainda estica bem… Coube garrafinha de água e ficou bem firme. Na parte de zíper cabe celular e documentos. Adorei, perfeita.",
      photos: ["/reviews/pochete-run-slim/el-1.webp", "/reviews/pochete-run-slim/el-2.webp"],
    },
    {
      reviewer: "alvacirgoulart",
      stars: 5,
      date: "2025-02-24",
      variant: "PRETO",
      text: "Ocasião adequada: esportes. Custo-benefício: ótimo. Entrega rápida é ótimo custo benefício, material de boa qualidade e espaçosa",
      photos: ["/reviews/pochete-run-slim/alvacirgoulart-1.webp"],
    },
    {
      reviewer: "conniepunx",
      stars: 5,
      date: "2026-07-25",
      variant: "PRETO",
      text: "Tamanho: ótimo. Qualidade: excelente. Amei, qualidade excelente, e ela fica bem fininha, recomendo muito, o envio foi bem rápido.",
      photos: [
        "/reviews/pochete-run-slim/conniepunx-1.webp",
        "/reviews/pochete-run-slim/conniepunx-2.webp",
      ],
    },
  ],
  "pochete-flex-treino": [
    {
      reviewer: "ceciliasimas17",
      stars: 5,
      date: "2026-05-07",
      variant: "ROSA NOVO (YD002)",
      text: "Tamanho: o tamanho é ideal, amei a cor e lindo. Qualidade: o material é ótimo",
      photos: [
        "/reviews/pochete-flex-treino/ceciliasimas17-1.webp",
        "/reviews/pochete-flex-treino/ceciliasimas17-2.webp",
      ],
    },
    {
      reviewer: "5qzqvx5r04",
      stars: 5,
      date: "2025-11-15",
      variant: "ROSA NOVO (YD002)",
      text: "Ocasião adequada: esportivo. Custo-benefício: valor bom. Visual sugerido: elegante e bonito. Pode compra sem medo vem certinho já é a segunda e vou compra mais uma",
      photos: [
        "/reviews/pochete-flex-treino/5qzqvx5r04-1.webp",
        "/reviews/pochete-flex-treino/5qzqvx5r04-2.webp",
      ],
    },
    {
      reviewer: "josianerochaf",
      stars: 5,
      date: "2024-09-21",
      variant: "VERDE NOVO (YD002)",
      text: "Tamanho: perfeito. Qualidade: ótima. Parecido com anúncio: sim. Gostei muito do produto, perfeito. Vou usar bastante, aprovado",
      photos: ["/reviews/pochete-flex-treino/josianerochaf-1.webp"],
    },
  ],
} satisfies Readonly<Record<string, ReadonlyArray<ProductReview>>>;

// Aggregate rating from the real Shopee listing of the same product
// (average shown on the listing page), used for products that have no
// individual reviews collected yet. Same source convention as the reviews
// above: the listing is the supplier's page for the same product.
// Averages checked 20/12/2026 against the Achadinhos mirror (Shopee
// affiliate API) and the 18/12 research file. Counts read live from the
// "X avaliações" header of each listing on 20/12/2026; Shopee abbreviates
// thousands to 0,1 mil, so 9,9mil is stored as 9900 and so on. Do not fill
// a count from another listing: the "2,6 mil avaliações" in a mini band
// creative belongs to a different mini band listing, not to this one.
// Bermuda: 4,8, 6.271 avaliações, conferido ao vivo em 20/12/2026.
export interface AggregateRating {
  average: number;
  count?: number;
}
export const aggregateRatingByHandle = {
  "bermuda-masculina-tactel": { average: 4.8, count: 6271 },
  "straps-com-munhequeira": { average: 5.0, count: 9900 },
  "garrafa-termica-watersy-500ml": { average: 5.0, count: 3500 },
  "kit-mini-band-5-faixas": { average: 4.7, count: 44_700 },
  "kit-meias-soquete-cano-curto": { average: 4.9, count: 155_900 },
  "caneleira-tornozeleira-peso": { average: 4.7, count: 13_400 },
  "garrafa-termica-romantic-crown-900ml": { average: 5.0, count: 2900 },
  "corda-de-pular-rolamento-360": { average: 4.9, count: 2500 },
  "kit-20-itens-treino-em-casa": { average: 4.8, count: 16_100 },
  "barra-fixa-de-porta": { average: 4.9, count: 2000 },
  "tapete-yoga-nbr-10mm": { average: 4.9, count: 765 },
  "munhequeira-elastica-crossfit-lpo": { average: 5.0, count: 3300 },
  "mochila-esportiva-leve": { average: 4.7, count: 14_600 },
  "luva-academia-neoprene": { average: 4.8, count: 4300 },
  "kit-4-super-band": { average: 4.9, count: 637 },
  "kit-3-meias-up-dry-anti-bolha": { average: 4.8, count: 7500 },
} satisfies Readonly<Record<string, AggregateRating>>;

export interface ProductRating {
  average: number;
  count: number | null;
  hasReviews: boolean;
}
export function ratingFor(handle: string): ProductRating | null {
  const reviews = reviewsFor(handle);
  if (reviews.length > 0) {
    const average = reviews.reduce((sum, review) => sum + review.stars, 0) / reviews.length;
    return { average, count: reviews.length, hasReviews: true };
  }
  const aggregate = Object.entries(aggregateRatingByHandle).find(([key]) => key === handle)?.[1];
  if (aggregate === undefined) {
    return null;
  }
  return { average: aggregate.average, count: aggregate.count ?? null, hasReviews: false };
}

export function reviewsFor(handle: string): ReadonlyArray<ProductReview> {
  return Object.entries(reviewsByHandle).find(([key]) => key === handle)?.[1] ?? [];
}
