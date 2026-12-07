// Customer reviews collected from the real Shopee listings (2026-12-07).
// Texts are verbatim from the research file; nothing was invented or edited.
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
      photos: [
        "/reviews/bone-aero-tactel-respiravel/quesiagueivara-1.webp",
        "/reviews/bone-aero-tactel-respiravel/quesiagueivara-2.webp",
      ],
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
  ],
  "fone-k-pulse-tws-a-prova-d-agua": [
    {
      reviewer: "p*****3",
      stars: 5,
      date: "2026-05-09",
      variant: "1 peça",
      text: "Olha eu recomendo tá funcionando direitinho a bateria é de boa duração o som é ótimo eu amei",
      photos: [
        "/reviews/fone-k-pulse-tws-a-prova-d-agua/p3-1.webp",
        "/reviews/fone-k-pulse-tws-a-prova-d-agua/p3-2.webp",
      ],
    },
    {
      reviewer: "bilacf",
      stars: 5,
      date: "2026-04-15",
      text: "Chegou bem rápido, lindo adorei o design e está funcionando muito bem, no início achei que estava com defeito pq só um lado estava funcionando mas estava sem carga e não tinha visto que tinha que tirar o plástico dos conectores pra carregar peço desculpas a loja. Amei o produto e a loja que foi super atenciosa",
      photos: [
        "/reviews/fone-k-pulse-tws-a-prova-d-agua/bilacf-1.webp",
        "/reviews/fone-k-pulse-tws-a-prova-d-agua/bilacf-2.webp",
      ],
    },
    {
      reviewer: "nosrednaanatnas",
      stars: 5,
      date: "2026-04-14",
      text: "Produto ótimo, superou minhas expectativas, veio tudo certinho na caixa, veio carregado, conectou rápido no Bluetooth, som limpo e alto, não tem atraso no áudio, o microfone funciona bem, recomendo!",
      photos: [
        "/reviews/fone-k-pulse-tws-a-prova-d-agua/nosrednaanatnas-1.webp",
        "/reviews/fone-k-pulse-tws-a-prova-d-agua/nosrednaanatnas-2.webp",
      ],
    },
    {
      reviewer: "natalia_lourdes",
      stars: 5,
      date: "2026-04-11",
      text: "Conforto: Bem confortável, fica seguro nos ouvidos. Qualidade de áudio: Som nítido, limpo e alto. Produto bom, entrega rápida!!!!",
      photos: [],
    },
    {
      reviewer: "marcosmdcosta",
      stars: 5,
      date: "2026-04-19",
      text: "Conforto: realmente muito confortável… Qualidade de áudio: surpreendido com o som top demais. e chegou super rápido mesmo",
      photos: [],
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

export function reviewsFor(handle: string): ReadonlyArray<ProductReview> {
  return Object.entries(reviewsByHandle).find(([key]) => key === handle)?.[1] ?? [];
}
