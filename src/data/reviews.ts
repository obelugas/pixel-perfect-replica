// Customer reviews collected from the real Shopee listings (2026-12-07).
// Texts are verbatim from the research file; nothing was invented or edited.
// The grip reviews below came from the Fiber official site instead (2026-12-13),
// because the Shopee listing was not reachable; texts are verbatim as well.
// The 15 new products and the bermuda got 3 verbatim reviews each on
// 2026-12-20, read live from each listing's review section, with their
// photos downloaded from the review CDN; source files in
// ~/workspace/kadencia-fit/reviews-transfer/batch-a.md to batch-d.md.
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
  "barra-fixa-de-porta": [
    {
      reviewer: "daniedutra",
      stars: 5,
      date: "2026-10-05",
      variant: "Estilo preto e azul",
      text: "\"Resistência:varra bem resistente / Ajuste: o ajuste e facil de fazer / Conforto: a pegada é macia / Barra parece ser muito boa, ainda vamos instalar na porta\"\n- https://down-br.img.susercontent.com/file/br-11134103-820lc-mty1h3z9dc75c4",
      photos: ["/reviews/barra-fixa-de-porta/daniedutra-1.webp"],
    },
    {
      reviewer: "paulojunior685",
      stars: 5,
      date: "2026-10-16",
      variant: "Estilo preto e azul",
      text: "\"Chegou no prazo certo / Gostei muito do produto / Bem fácil de instalar e muito resistente / Aprovado\"\n- https://down-br.img.susercontent.com/file/br-11134103-820mb-mudnfoo4yxvlf4\n- https://down-br.img.susercontent.com/file/br-11134103-820mc-mudnfoo50cg15a\n- https://down-br.img.susercontent.com/file/br-11134103-820m0-mudnfoo51r0hf9\n- https://down-br.img.susercontent.com/file/br-11134103-820ls-mudnfoo535kxb8",
      photos: ["/reviews/barra-fixa-de-porta/paulojunior685-1.webp", "/reviews/barra-fixa-de-porta/paulojunior685-2.webp", "/reviews/barra-fixa-de-porta/paulojunior685-3.webp", "/reviews/barra-fixa-de-porta/paulojunior685-4.webp"],
    },
    {
      reviewer: "renda_bordada",
      stars: 5,
      date: "2026-11-25",
      variant: "Estilo preto e azul",
      text: "\"Ajuste: facil e rápido / Resistência: barra resistente, aguentou tranquilo ate 83kg / Conforto: excelente / Recomendamos!\"\n- https://down-br.img.susercontent.com/file/br-11134103-820lp-mvz5ddq9hr0hcb",
      photos: ["/reviews/barra-fixa-de-porta/rendabordada-1.webp"],
    },
  ],
  "bermuda-masculina-tactel": [
    {
      reviewer: "tatinascimento573",
      stars: 5,
      date: "2025-07-10",
      variant: "kit 3- preto azul cinza,P, kit 3- preto azul cinza,M",
      text: "Eu gostei muito da qualidade, voltarei a comprar com certeza, vale muito a pena!",
      photos: ["/reviews/bermuda-masculina-tactel/tatinascimento573-1.webp", "/reviews/bermuda-masculina-tactel/tatinascimento573-2.webp", "/reviews/bermuda-masculina-tactel/tatinascimento573-3.webp", "/reviews/bermuda-masculina-tactel/tatinascimento573-4.webp", "/reviews/bermuda-masculina-tactel/tatinascimento573-5.webp"],
    },
    {
      reviewer: "cristinagoncalves082",
      stars: 5,
      date: "2026-09-20",
      variant: "kit 3- preto azul cinza,GG",
      text: "Conforto:as bermudas são ótimas, material bom\nTecido:gostei da qualidade do tecido,meu marido amou já até vestindo ja\nAcabamento:costuraa bem feita,com três bolsos mto bom vale a pena\nPodem comprar sem medo,entrega rápida vendedor atencioso,super indico",
      photos: ["/reviews/bermuda-masculina-tactel/cristinagoncalves082-1.webp", "/reviews/bermuda-masculina-tactel/cristinagoncalves082-2.webp", "/reviews/bermuda-masculina-tactel/cristinagoncalves082-3.webp", "/reviews/bermuda-masculina-tactel/cristinagoncalves082-4.webp", "/reviews/bermuda-masculina-tactel/cristinagoncalves082-5.webp"],
    },
    {
      reviewer: "luciennesimao1991",
      stars: 5,
      date: "2025-02-14",
      variant: "1 - Preto unidade,G",
      text: "Visual sugerido:Panagem boa, grossa, todas as peças  perfeitas .\nCusto-benefício:Preço muito bom pelo produto\nConforto:Otimo",
      photos: ["/reviews/bermuda-masculina-tactel/luciennesimao1991-1.webp", "/reviews/bermuda-masculina-tactel/luciennesimao1991-2.webp", "/reviews/bermuda-masculina-tactel/luciennesimao1991-3.webp", "/reviews/bermuda-masculina-tactel/luciennesimao1991-4.webp", "/reviews/bermuda-masculina-tactel/luciennesimao1991-5.webp"],
    },
  ],
  "caneleira-tornozeleira-peso": [
    {
      reviewer: "i*****n",
      stars: 5,
      date: "2026-05-14",
      variant: "5KG,PRETA",
      text: "Ajuste:o ajuste e facil / Peso:o peso e exato,me ajudou nos meus exercicios em casa / Qualidade:superou as minhas expectativas qualidade nota 100 / Eu adorei o peso,superou as minhas expectativas,ajudou nos meus exercícios",
      photos: ["/reviews/caneleira-tornozeleira-peso/in-1.webp", "/reviews/caneleira-tornozeleira-peso/in-2.webp", "/reviews/caneleira-tornozeleira-peso/in-3.webp", "/reviews/caneleira-tornozeleira-peso/in-4.webp", "/reviews/caneleira-tornozeleira-peso/in-5.webp"],
    },
    {
      reviewer: "cibelerodrigues19",
      stars: 5,
      date: "2026-04-10",
      variant: "1KG,PRETA",
      text: "Peso:o peso veio conforme pedido / Ajuste:o ajuste é bom / Qualidade:boa / A entrega foi rápida, não prestei atenção no anúncio e acabei comprando só um, mas irei comprar outro, recomendo!",
      photos: ["/reviews/caneleira-tornozeleira-peso/cibelerodrigues19-1.webp", "/reviews/caneleira-tornozeleira-peso/cibelerodrigues19-2.webp", "/reviews/caneleira-tornozeleira-peso/cibelerodrigues19-3.webp"],
    },
    {
      reviewer: "reginapereira468",
      stars: 5,
      date: "2026-04-25",
      variant: "5KG,PRETA",
      text: "Peso:5kg / Ajuste:bem ajustado / Qualidade:o material é resistente / Bom produto, achei muito longo, por ser estreito",
      photos: ["/reviews/caneleira-tornozeleira-peso/reginapereira468-1.webp", "/reviews/caneleira-tornozeleira-peso/reginapereira468-2.webp"],
    },
  ],
  "corda-de-pular-rolamento-360": [
    {
      reviewer: "j*****0",
      stars: 5,
      date: "2026-08-05",
      variant: "Vermelho",
      text: "Chegou rapidinho , material excelente, ótima qualidade",
      photos: ["/reviews/corda-de-pular-rolamento-360/j0-1.webp", "/reviews/corda-de-pular-rolamento-360/j0-2.webp"],
    },
    {
      reviewer: "lyssamonteiro",
      stars: 5,
      date: "2026-10-14",
      variant: "Verde,1PCS",
      text: "A corda é muito boa! Adorei a compra e vou começar a fazer alguns exercícios com ela. A entrega foi super rápida, chegou antes do esperado. Gostei bastante e recomendo!",
      photos: ["/reviews/corda-de-pular-rolamento-360/lyssamonteiro-1.webp", "/reviews/corda-de-pular-rolamento-360/lyssamonteiro-2.webp"],
    },
    {
      reviewer: "dborahmariadechantaltorr",
      stars: 5,
      date: "2026-09-19",
      variant: "preto,1PCS",
      text: "Ajustabilidade:É fácil ajustar e conseguir colocar no tamanho ideal. / Resistência:O material é bom. / Chegou no prazo esperando e bem embalado.",
      photos: ["/reviews/corda-de-pular-rolamento-360/dborahmariadechantaltorr-1.webp", "/reviews/corda-de-pular-rolamento-360/dborahmariadechantaltorr-2.webp"],
    },
  ],
  "garrafa-termica-romantic-crown-900ml": [
    {
      reviewer: "prieregi",
      stars: 5,
      date: "2026-10-04",
      variant: "Preto-900ml",
      text: "A garrafa é bem resistente, não vaza a água devido a borracha que ela tem na tampa, a água fica gelada por 24hs, postagem e entrega super rápida, amamos a romantic crown super recomendo a compra",
      photos: ["/reviews/garrafa-termica-romantic-crown-900ml/prieregi-1.webp", "/reviews/garrafa-termica-romantic-crown-900ml/prieregi-2.webp"],
    },
    {
      reviewer: "pamelatellea03",
      stars: 5,
      date: "2026-09-05",
      variant: "Creme-900ml",
      text: "Qualidade:Ótima qualidade. / Entrega dentro do prazo. Bem embalada. Cor certa. Material resistente.",
      photos: ["/reviews/garrafa-termica-romantic-crown-900ml/pamelatellea03-1.webp", "/reviews/garrafa-termica-romantic-crown-900ml/pamelatellea03-2.webp", "/reviews/garrafa-termica-romantic-crown-900ml/pamelatellea03-3.webp", "/reviews/garrafa-termica-romantic-crown-900ml/pamelatellea03-4.webp"],
    },
    {
      reviewer: "prieregi",
      stars: 5,
      date: "2026-10-02",
      variant: "Rosa claro--900ml",
      text: "A garrafa de 900ml é maravilhosa a cor é linda, fica geladinha por 24hs, tenho 3 dessa marca no tamanho de 1200 e são maravilhosas, amei esse modelo com alça mais fácil no transporte, usar academia, ir pra escola, comprei outra preta pro meu irmão, postagem e entrega rápida super recomendo a compra.",
      photos: ["/reviews/garrafa-termica-romantic-crown-900ml/prieregi-2-1.webp", "/reviews/garrafa-termica-romantic-crown-900ml/prieregi-2-2.webp"],
    },
  ],
  "garrafa-termica-watersy-500ml": [
    {
      reviewer: "m*****e",
      stars: 5,
      date: "2026-05-27",
      variant: "Pele",
      text: "Adoreeeiii muitooo ela é linda e o tamanho é ótimo. Tenho uma de 850 que é gigante,essa de 500 é ótima. Segura bem a temperatura,veda muito bem também (e vem uma borracha extra) e tem uma ótima textura,difícil arranhar\nFoi enviado super rápido,chegou em 2 dias e veio bem embalado. Gostei muito mesmo podem comprar sem medo",
      photos: ["/reviews/garrafa-termica-watersy-500ml/me-1.webp", "/reviews/garrafa-termica-watersy-500ml/me-2.webp", "/reviews/garrafa-termica-watersy-500ml/me-3.webp", "/reviews/garrafa-termica-watersy-500ml/me-4.webp"],
    },
    {
      reviewer: "cinthiarsalles",
      stars: 5,
      date: "2026-05-19",
      variant: "Pele",
      text: "Resistência: Ótima qualidade , o local de beber não é fino, fica bem confortável para colocar a boca.\nGeladeira: Mantém a água gelada por muito tempo, a garrafa não fica suada por fora e não vaza nada, só uso deitada na bolsa.\nCor: A cor é linda, fosca, levemente áspera, não escorrega da mão. Parece bem resistente.\nO entregador deixou o produto na porta e minha casa, a rua tem muito movimento, poderiam ter pego.",
      photos: ["/reviews/garrafa-termica-watersy-500ml/cinthiarsalles-1.webp", "/reviews/garrafa-termica-watersy-500ml/cinthiarsalles-2.webp"],
    },
    {
      reviewer: "renatay83",
      stars: 5,
      date: "2026-05-07",
      variant: "Rosa fluorescente",
      text: "Qualidade: garrafa resistente. Tem uma superfície mais áspera para não escorregar.\nResistência: nao tive nenhum problema em relação a vazamentos.\nCor: gostei da cor, nas fotos é possivel ver bem.\nChegou bem rápido e muito bem embalado.",
      photos: ["/reviews/garrafa-termica-watersy-500ml/renatay83-1.webp", "/reviews/garrafa-termica-watersy-500ml/renatay83-2.webp"],
    },
  ],
  "kit-20-itens-treino-em-casa": [
    {
      reviewer: "nandasousa843",
      stars: 5,
      date: "2025-02-06",
      text: "gostei muito da.minha compra, chegou tudo certinho, chegou dentro do prazo muito bem embalado, usarei nós meus treinos em casa, já estou muito ansiosa para começa a treinar.",
      photos: ["/reviews/kit-20-itens-treino-em-casa/nandasousa843-1.webp", "/reviews/kit-20-itens-treino-em-casa/nandasousa843-2.webp", "/reviews/kit-20-itens-treino-em-casa/nandasousa843-3.webp", "/reviews/kit-20-itens-treino-em-casa/nandasousa843-4.webp", "/reviews/kit-20-itens-treino-em-casa/nandasousa843-5.webp"],
    },
    {
      reviewer: "1604elis",
      stars: 5,
      date: "2026-05-15",
      text: "Qualidade:otima / Elasticidade:excelente / Matérias muito bons, vão servir pra o que eu quero, chegou no prazo certo , gostei muito. Parabéns a todos ,podem comprar sem medo. Vendedor muito bom.",
      photos: ["/reviews/kit-20-itens-treino-em-casa/1604elis-1.webp", "/reviews/kit-20-itens-treino-em-casa/1604elis-2.webp", "/reviews/kit-20-itens-treino-em-casa/1604elis-3.webp", "/reviews/kit-20-itens-treino-em-casa/1604elis-4.webp"],
    },
    {
      reviewer: "kaduabiacl",
      stars: 5,
      date: "2025-03-24",
      text: "Pra uso doméstico a qualidade dos produtos irão atender numa boa. Custo X benefício excelente. Entrega super rápida. Agora é treinar e divertir.",
      photos: ["/reviews/kit-20-itens-treino-em-casa/kaduabiacl-1.webp", "/reviews/kit-20-itens-treino-em-casa/kaduabiacl-2.webp", "/reviews/kit-20-itens-treino-em-casa/kaduabiacl-3.webp", "/reviews/kit-20-itens-treino-em-casa/kaduabiacl-4.webp"],
    },
  ],
  "kit-3-meias-up-dry-anti-bolha": [
    {
      reviewer: "martacamilavfl",
      stars: 5,
      date: "2026-08-02",
      variant: "Preto,34-38",
      text: "Conforto:bem confortável, e fresca.\nQualidade:Parece ser muito bom, parece que vai durar.\nTextura:encorpado, algodão.\nGostei muito da compra, suo muito e vai ser bem útil.",
      photos: ["/reviews/kit-3-meias-up-dry-anti-bolha/martacamilavfl-1.webp", "/reviews/kit-3-meias-up-dry-anti-bolha/martacamilavfl-2.webp", "/reviews/kit-3-meias-up-dry-anti-bolha/martacamilavfl-3.webp", "/reviews/kit-3-meias-up-dry-anti-bolha/martacamilavfl-4.webp"],
    },
    {
      reviewer: "adilsonpires2",
      stars: 5,
      date: "2026-04-09",
      variant: "Sortido,34-38",
      text: "Conforto:meias super confortáveis\nQualidade:excelente qualidade\nTextura:textura muito boa\nChegou super rápido, conforme pedido, super confortáveis e com 3 corres diferentes, azul, preta e cinza",
      photos: ["/reviews/kit-3-meias-up-dry-anti-bolha/adilsonpires2-1.webp", "/reviews/kit-3-meias-up-dry-anti-bolha/adilsonpires2-2.webp", "/reviews/kit-3-meias-up-dry-anti-bolha/adilsonpires2-3.webp"],
    },
    {
      reviewer: "alessandralisoares",
      stars: 5,
      date: "2026-07-11",
      variant: "Branco,39-43",
      text: "Conforto:Meias macias, elásticas e respiráveis\nQualidade:Tecido apresenta boa qualidade, vamos acompanhar durante as corridas a durabilidade.\nFoi postada rápido, breve comprarei mais, pois meias nunca são demais.",
      photos: ["/reviews/kit-3-meias-up-dry-anti-bolha/alessandralisoares-1.webp", "/reviews/kit-3-meias-up-dry-anti-bolha/alessandralisoares-2.webp", "/reviews/kit-3-meias-up-dry-anti-bolha/alessandralisoares-3.webp", "/reviews/kit-3-meias-up-dry-anti-bolha/alessandralisoares-4.webp", "/reviews/kit-3-meias-up-dry-anti-bolha/alessandralisoares-5.webp"],
    },
  ],
  "kit-4-super-band": [
    {
      reviewer: "gyzelle_",
      stars: 5,
      date: "2026-10-15",
      variant: "Kit 4 peças",
      text: "Gostei bastante!😉💯✔️\nDe boa qualidade,  fácil de usar e a entrega foi muito rápida 👍🏼 👏🏼👏🏼👏🏼",
      photos: ["/reviews/kit-4-super-band/gyzelle-1.webp", "/reviews/kit-4-super-band/gyzelle-2.webp", "/reviews/kit-4-super-band/gyzelle-3.webp", "/reviews/kit-4-super-band/gyzelle-4.webp", "/reviews/kit-4-super-band/gyzelle-5.webp"],
    },
    {
      reviewer: "m*****k",
      stars: 5,
      date: "2026-11-17",
      variant: "Kit 4 peças",
      text: "Resistência:achei bem resistentes, porem também achei meio curtas mais da pra usar de boa\nFlexibilidade:gostei, ótima, da pra calibrar a intensidade do exercícios aos poucos\nQualidade:material parece ser bem duravel\nChegou antes do prazo, gostei",
      photos: ["/reviews/kit-4-super-band/mk-1.webp", "/reviews/kit-4-super-band/mk-2.webp"],
    },
    {
      reviewer: "j*****.",
      stars: 5,
      date: "2026-10-31",
      variant: "Kit 4 peças",
      text: "Flexibilidade:muito flexível\nResistência:cada faixa com resistência diferente\nQualidade:parece durável, iguais as da academia\nPodem comprar sem medo.",
      photos: ["/reviews/kit-4-super-band/j-1.webp", "/reviews/kit-4-super-band/j-2.webp", "/reviews/kit-4-super-band/j-3.webp", "/reviews/kit-4-super-band/j-4.webp", "/reviews/kit-4-super-band/j-5.webp"],
    },
  ],
  "kit-meias-soquete-cano-curto": [
    {
      reviewer: "biaoliveirraaaa",
      stars: 5,
      date: "2025-03-26",
      variant: "Sortidas, Kit 18 pares",
      text: "Chegou muito rápido, vem muita meia mas comprei para dividir em casa\nDeu super certo em todo mundo, calço 39 e as outras pessoas 36 e 38\nQualidade otima e super fofinhas\nRECOMENDO",
      photos: ["/reviews/kit-meias-soquete-cano-curto/biaoliveirraaaa-1.webp", "/reviews/kit-meias-soquete-cano-curto/biaoliveirraaaa-2.webp", "/reviews/kit-meias-soquete-cano-curto/biaoliveirraaaa-3.webp", "/reviews/kit-meias-soquete-cano-curto/biaoliveirraaaa-4.webp"],
    },
    {
      reviewer: "monaleedantas",
      stars: 5,
      date: "2025-04-04",
      variant: "Sortidas, Kit 18 pares",
      text: "Qualidade: ótima!\nAs meias são ótimas, tem o tecido com boa qualidade, ótimo custo benefício. O tamanho é do 36 ao 40 e vieram na quantidade correta. Recomendo.",
      photos: ["/reviews/kit-meias-soquete-cano-curto/monaleedantas-1.webp", "/reviews/kit-meias-soquete-cano-curto/monaleedantas-2.webp", "/reviews/kit-meias-soquete-cano-curto/monaleedantas-3.webp", "/reviews/kit-meias-soquete-cano-curto/monaleedantas-4.webp", "/reviews/kit-meias-soquete-cano-curto/monaleedantas-5.webp"],
    },
    {
      reviewer: "t*****s",
      stars: 5,
      date: "2025-02-19",
      variant: "Branco, Kit 6 pares",
      text: "Produto chegou certinho, bem embalado. O tamanho é ideal pra quem usa 35 e 36, acima disso pode esticar um pouco. Material bom, atende bem para academia. Recomendo a loja!",
      photos: ["/reviews/kit-meias-soquete-cano-curto/ts-1.webp", "/reviews/kit-meias-soquete-cano-curto/ts-2.webp", "/reviews/kit-meias-soquete-cano-curto/ts-3.webp", "/reviews/kit-meias-soquete-cano-curto/ts-4.webp"],
    },
  ],
  "kit-mini-band-5-faixas": [
    {
      reviewer: "manoel1970",
      stars: 5,
      date: "2025-09-05",
      variant: "Faixas elásticas",
      text: "Produto de ótima qualidade e sem contar que chegou super rápido. O vendedor está de parabéns! Com certeza comprarei novamente.",
      photos: ["/reviews/kit-mini-band-5-faixas/manoel1970-1.webp", "/reviews/kit-mini-band-5-faixas/manoel1970-2.webp", "/reviews/kit-mini-band-5-faixas/manoel1970-3.webp", "/reviews/kit-mini-band-5-faixas/manoel1970-4.webp", "/reviews/kit-mini-band-5-faixas/manoel1970-5.webp"],
    },
    {
      reviewer: "luzimaravitria",
      stars: 5,
      date: "2025-08-22",
      text: "Amei veio muito bem embalado entrega rápida agora e começa os treinos 👏🏽👏🏽👏🏽👏🏽",
      photos: ["/reviews/kit-mini-band-5-faixas/luzimaravitria-1.webp", "/reviews/kit-mini-band-5-faixas/luzimaravitria-2.webp", "/reviews/kit-mini-band-5-faixas/luzimaravitria-3.webp"],
    },
    {
      reviewer: "amgela22",
      stars: 5,
      date: "2025-09-03",
      text: "Produto excelente, chegou tudo certinho, material um pouco fraco, mas pelo preço vale a pena. Vendedor super atencioso.",
      photos: ["/reviews/kit-mini-band-5-faixas/amgela22-1.webp", "/reviews/kit-mini-band-5-faixas/amgela22-2.webp", "/reviews/kit-mini-band-5-faixas/amgela22-3.webp", "/reviews/kit-mini-band-5-faixas/amgela22-4.webp", "/reviews/kit-mini-band-5-faixas/amgela22-5.webp"],
    },
  ],
  "luva-academia-neoprene": [
    {
      reviewer: "josiane2002miguel",
      stars: 5,
      date: "2026-02-17",
      variant: "M",
      text: "Chegou muito rápido, a qualidade é muito boa, eu só errei o tamanho, deveria ter pego a G, mas vai dar pra usar msm um pouco pequena, mas gostei bastante e vou comprar outro também 😄",
      photos: ["/reviews/luva-academia-neoprene/josiane2002miguel-1.webp", "/reviews/luva-academia-neoprene/josiane2002miguel-2.webp"],
    },
    {
      reviewer: "samira_gsouza",
      stars: 5,
      date: "2026-04-27",
      variant: "L",
      text: "Ficou ótima na mão, serviu certinho! Chegou dentro do prazo, ótimo material, já usei hoje e me ajudou muito.",
      photos: ["/reviews/luva-academia-neoprene/samiragsouza-1.webp", "/reviews/luva-academia-neoprene/samiragsouza-2.webp", "/reviews/luva-academia-neoprene/samiragsouza-3.webp", "/reviews/luva-academia-neoprene/samiragsouza-4.webp"],
    },
    {
      reviewer: "rosangeladeoliveirafabio",
      stars: 5,
      date: "2026-05-11",
      variant: "XL",
      text: "Ajuste:bom\nVentilação:boa\nDurabilidade:só com o tempo\nGostei da compra, vai me ajudar nos treinos. Preço justo, entrega rápida. Ótimo vendedor. 👍🏼",
      photos: ["/reviews/luva-academia-neoprene/rosangeladeoliveirafabio-1.webp", "/reviews/luva-academia-neoprene/rosangeladeoliveirafabio-2.webp"],
    },
  ],
  "mochila-esportiva-leve": [
    {
      reviewer: "denize545",
      stars: 5,
      date: "2024-03-07",
      variant: "Vermelho, Azul",
      text: "\"Chegou rápido, é bem leve acho que não suporta peso , mas gostei muito, vou ver depois com o uso se não vai estragar rápido\"\n- https://down-br.img.susercontent.com/file/br-11134103-7r98o-lslx0y352k9w8d\n- https://down-br.img.susercontent.com/file/br-11134103-7r98o-lslx0y353yuce9\n- https://down-br.img.susercontent.com/file/br-11134103-7r98o-lslx0y355des11\n- https://down-br.img.susercontent.com/file/br-11134103-7r98o-lslx0y356rz824\n- https://down-br.img.susercontent.com/file/br-11134103-7r98o-lslx0y16wz6597",
      photos: ["/reviews/mochila-esportiva-leve/denize545-1.webp", "/reviews/mochila-esportiva-leve/denize545-2.webp", "/reviews/mochila-esportiva-leve/denize545-3.webp", "/reviews/mochila-esportiva-leve/denize545-4.webp", "/reviews/mochila-esportiva-leve/denize545-5.webp"],
    },
    {
      reviewer: "diegovilelaa",
      stars: 5,
      date: "2024-06-26",
      variant: "Preto",
      text: "\"A entrega foi rápida e veio muito bem embalado. Produto de ótima qualidade, tamanho padrão do jeito que eu queria. Para quem tem pequenas coisas para levar no seu dia a dia de trabalho, vale muito a pena. Super confortável, recomendo a compra e o vendedor.\"\n- https://down-br.img.susercontent.com/file/br-11134103-7r98o-lx0b5i293t02a2\n- https://down-br.img.susercontent.com/file/br-11134103-7r98o-lx0b5i293t1b72\n- https://down-br.img.susercontent.com/file/br-11134103-7r98o-lx0b5i2957cmc5\n- https://down-br.img.susercontent.com/file/br-11134103-7r98o-lx0b5i29j98y4f",
      photos: ["/reviews/mochila-esportiva-leve/diegovilelaa-1.webp", "/reviews/mochila-esportiva-leve/diegovilelaa-2.webp", "/reviews/mochila-esportiva-leve/diegovilelaa-3.webp", "/reviews/mochila-esportiva-leve/diegovilelaa-4.webp"],
    },
    {
      reviewer: "salheb",
      stars: 5,
      date: "2024-02-16",
      variant: "Laranja, Azul",
      text: "\"Pelo valor tá valendo... / Simples, mas bem costurada e funcional p pouca coisa ou esporte\"\n- https://down-br.img.susercontent.com/file/br-11134103-7r98o-lrt2yxkcgzkd9c\n- https://down-br.img.susercontent.com/file/br-11134103-7r98o-lrt2yxo8baxw07\n- https://down-br.img.susercontent.com/file/br-11134103-7r98o-lrt2yxkmgldn5e",
      photos: ["/reviews/mochila-esportiva-leve/salheb-1.webp", "/reviews/mochila-esportiva-leve/salheb-2.webp", "/reviews/mochila-esportiva-leve/salheb-3.webp"],
    },
  ],
  "munhequeira-elastica-crossfit-lpo": [
    {
      reviewer: "caioduarte388",
      stars: 5,
      date: "2023-10-09",
      variant: "Preto e Verde,Unico",
      text: "\"Chegou tudo certinho, 2 unidades, ótima qualidade, funcionar bem, recomendo 🙂👍\"\n- https://down-br.img.susercontent.com/file/br-11134103-7r98o-lmn722v42td730\n- https://down-br.img.susercontent.com/file/br-11134103-7r98s-lmn7230y9qnfc1",
      photos: ["/reviews/munhequeira-elastica-crossfit-lpo/caioduarte388-1.webp", "/reviews/munhequeira-elastica-crossfit-lpo/caioduarte388-2.webp"],
    },
    {
      reviewer: "priscilacmenezes",
      stars: 5,
      date: "2023-10-09",
      variant: "Preto e Verde,Unico",
      text: "\"Qualidade excelente, velcro reforçado. Chegou rápido, antes da data prevista! Recomendo!\"\n- https://down-br.img.susercontent.com/file/br-11134103-7r98o-lmnxxznayhbr81",
      photos: ["/reviews/munhequeira-elastica-crossfit-lpo/priscilacmenezes-1.webp"],
    },
    {
      reviewer: "mariana_batistaa",
      stars: 5,
      date: "2026-02-28",
      variant: "Preto e Rosa,Unico, Preto e Azul,Unico",
      text: "\"Conforto: Bom / Fixação: Excelente / Ótimo produto, firma muito bem para fazer LPO, já usei no mesmo dia que chegou. Recomendo ótimo custo benefício.\"\n- https://down-br.img.susercontent.com/file/br-11134103-820ld-ml9bsqg68xz933\n- https://down-br.img.susercontent.com/file/br-11134103-820mc-ml9c7wo0nq4mc0\n- https://down-br.img.susercontent.com/file/br-11134103-820ma-ml9c7wo0p4p218\n- https://down-br.img.susercontent.com/file/br-11134103-820l6-ml9c7wo0qj9i00\n- https://down-br.img.susercontent.com/file/br-11134103-820lu-ml9c7wo0rxty7e",
      photos: ["/reviews/munhequeira-elastica-crossfit-lpo/marianabatistaa-1.webp", "/reviews/munhequeira-elastica-crossfit-lpo/marianabatistaa-2.webp", "/reviews/munhequeira-elastica-crossfit-lpo/marianabatistaa-3.webp", "/reviews/munhequeira-elastica-crossfit-lpo/marianabatistaa-4.webp", "/reviews/munhequeira-elastica-crossfit-lpo/marianabatistaa-5.webp"],
    },
  ],
  "straps-com-munhequeira": [
    {
      reviewer: "bgisely",
      stars: 5,
      date: "2025-07-19",
      text: "Ótimo custo benefício, se tem pulso muito fino ele não vai apertar e dar firmeza o suficiente, gostei bastante, indico a compra",
      photos: ["/reviews/straps-com-munhequeira/bgisely-1.webp", "/reviews/straps-com-munhequeira/bgisely-2.webp", "/reviews/straps-com-munhequeira/bgisely-3.webp", "/reviews/straps-com-munhequeira/bgisely-4.webp"],
    },
    {
      reviewer: "crysmarinho88",
      stars: 5,
      date: "2025-06-11",
      text: "Chegou rápido! O material é muito bom, as faixas bem grossas, o punho fofinho acolchoado, a fivela de metal grossa! Parece ser bem resistente!",
      photos: ["/reviews/straps-com-munhequeira/crysmarinho88-1.webp", "/reviews/straps-com-munhequeira/crysmarinho88-2.webp"],
    },
    {
      reviewer: "alanafernandes213",
      stars: 5,
      date: "2025-03-28",
      text: "Amei! Qualidade ótima, superou as expectativas. A parte acolchoada é bem macia e protege bem o pulso e não machuca, as costuras são bem feitas. Um strapp de alta qualidade com o preço justo, super recomendo. A entrega surpreendeu, chegou antes do prazo. Se gostou do review, curte pra me ajudar.",
      photos: ["/reviews/straps-com-munhequeira/alanafernandes213-1.webp", "/reviews/straps-com-munhequeira/alanafernandes213-2.webp"],
    },
  ],
  "tapete-yoga-nbr-10mm": [
    {
      reviewer: "uwp9trhfms",
      stars: 5,
      date: "2026-10-18",
      variant: "AZUL-10MMX60CMX180CM-1PCS",
      text: "\"Qualidade nota 1000! Chegou rápido, eu super gostei do tapete, muito bom!\"\n- https://down-br.img.susercontent.com/file/br-11134103-820lv-mugfqy3gln2b88\n- https://down-br.img.susercontent.com/file/br-11134103-820ly-mugfqy3gn1mrb9",
      photos: ["/reviews/tapete-yoga-nbr-10mm/uwp9trhfms-1.webp", "/reviews/tapete-yoga-nbr-10mm/uwp9trhfms-2.webp"],
    },
    {
      reviewer: "elisamalopesdasilva",
      stars: 5,
      date: "2026-10-25",
      variant: "AZUL-10MMX60CMX180CM-1PCS",
      text: "\"Ótimo produto. Condiz com o anúncio. / No vídeo mostro que realmente não escorrega.. muito confortável, espessura correta. / Quando abre se ajusta rapidamente, não demora pra ficar esticadinho, nem fica enrolando sozinho. Também achei muito fácil de enrolar e colocar na sacola. / Entrega no prazo. Tudo certinho. / Parabéns ao fornecedor! Só elogios.\"\n- https://down-br.img.susercontent.com/file/br-11134103-820l8-muqs6wkfy2gyee\n- https://down-br.img.susercontent.com/file/br-11134103-820ly-muqs6wkva4g165\n- https://down-br.img.susercontent.com/file/br-11134103-820m4-muqs6wmyuygw99\n- https://down-br.img.susercontent.com/file/br-11134103-820lv-muqs6wny1ypt11\n- https://down-br.img.susercontent.com/file/br-11134103-820l8-muqs6wvbm3uo3b",
      photos: ["/reviews/tapete-yoga-nbr-10mm/elisamalopesdasilva-1.webp", "/reviews/tapete-yoga-nbr-10mm/elisamalopesdasilva-2.webp", "/reviews/tapete-yoga-nbr-10mm/elisamalopesdasilva-3.webp", "/reviews/tapete-yoga-nbr-10mm/elisamalopesdasilva-4.webp", "/reviews/tapete-yoga-nbr-10mm/elisamalopesdasilva-5.webp"],
    },
    {
      reviewer: "nil_a7gt0g",
      stars: 5,
      date: "2026-11-18",
      variant: "Roxo-10MMX60CMX180CM",
      text: "\"Entrega rápida, bem antes do prazo. Bem embalado. Entregador paciente e cuidadoso, mesmo debaixo de chuva. Produto grande, de boa qualidade, ótima espessura, macio e leve. Amei!!! / Ótimo vendedor!!!\"\n- https://down-br.img.susercontent.com/file/br-11134103-820l5-mvoygxqytdkw34\n- https://down-br.img.susercontent.com/file/br-11134103-820m8-mvoygxqyus5c07\n- https://down-br.img.susercontent.com/file/br-11134103-820lf-mvoygxqyw6ps06\n- https://down-br.img.susercontent.com/file/br-11134103-820mh-mvoygxqyxla834\n- https://down-br.img.susercontent.com/file/br-11134103-820lx-mvoygxqyyzuo6f",
      photos: ["/reviews/tapete-yoga-nbr-10mm/nila7gt0g-1.webp", "/reviews/tapete-yoga-nbr-10mm/nila7gt0g-2.webp", "/reviews/tapete-yoga-nbr-10mm/nila7gt0g-3.webp", "/reviews/tapete-yoga-nbr-10mm/nila7gt0g-4.webp", "/reviews/tapete-yoga-nbr-10mm/nila7gt0g-5.webp"],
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
  const aggregate = Object.entries(aggregateRatingByHandle).find(([key]) => key === handle)?.[1];
  if (aggregate !== undefined) {
    // The listing's own average and total count stay on the card and under
    // the product name, even when individual reviews were collected: the
    // collected reviews are a sample, not the whole rating base.
    return { average: aggregate.average, count: aggregate.count ?? null, hasReviews: reviews.length > 0 };
  }
  if (reviews.length > 0) {
    const average = reviews.reduce((sum, review) => sum + review.stars, 0) / reviews.length;
    return { average, count: reviews.length, hasReviews: true };
  }
  return null;
}

export function reviewsFor(handle: string): ReadonlyArray<ProductReview> {
  return Object.entries(reviewsByHandle).find(([key]) => key === handle)?.[1] ?? [];
}
