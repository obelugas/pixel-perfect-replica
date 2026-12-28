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
  { name: "Azul-marinho", className: "color-blue" },
  { name: "Vinho", className: "color-wine" },
  { name: "Verde", className: "color-green" },
  { name: "Cinza", className: "color-gray" },
  { name: "Rosa", className: "color-pink" },
  { name: "Azul", className: "color-royal" },
  { name: "Laranja", className: "color-orange" },
  { name: "Vermelho", className: "color-red" },
  { name: "Bege", className: "color-beige" },
  { name: "Taupe", className: "color-taupe" },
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
    ["Compre 1 leve 2", "Desconto progressivo"].includes(tag),
  );
}
export function productSpecs(product: Readonly<Product>): ReadonlyArray<string> {
  if (product.title.includes("Gola Redonda")) {
    return [
      "Poliéster leve e respirável",
      "Gola redonda · manga curta",
      "Tamanhos M a 4XL",
    ];
  }
  if (product.title.includes("com Cordão")) {
    return ["Poliéster leve", "Cós com cordão · perna curta", "Bolsos laterais · tamanhos M a XXL"];
  }
  if (product.title.includes("Taupe")) {
    return ["85% nylon, 15% elastano", "Forro interno · bolsos com zíper", "Tamanhos P a GG"];
  }
  if (product.title.includes("Mochila de Viagem")) {
    return [
      "Nylon resistente à água",
      "45 x 23 x 25 cm · fechamento de zíper",
      "Unissex · academia e viagem",
    ];
  }
  if (product.title.includes("Gym Babes")) {
    return [
      "Modelagem anatômica",
      "Escrito 'Gym' e 'Babes' na panturrilha",
      "Tecido de peso médio",
    ];
  }
  if (product.title.includes("L9020")) {
    return ["82% poliéster, 18% elastano", "Cós alto · tecido macio e elástico", "Lavar à mão em água fria"];
  }
  if (product.title.includes("Lauma")) {
    return ["87% poliéster, 13% elastano", "Comprimento até o tornozelo", "Ideal para yoga e pilates"];
  }
  if (product.title.includes("7 Peças")) {
    return [
      "7 peças: barra, roda, faixa, corda, pegada e tapete",
      "Polipropileno (PP) resistente",
      "Leve e portátil · todos os níveis",
    ];
  }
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
  if (product.title.includes("Straps")) {
    return [
      "Munhequeira larga acolchoada com velcro",
      "Argola metálica e fita de 32 cm x 4 cm",
      "Puxadas, remadas e levantamento terra",
    ];
  }
  if (product.title.includes("WATERSY")) {
    return [
      "Aço inox 304 · 500 ml",
      "24h gelada / 12h quente",
      "27 cm de altura · boca de 4,3 cm",
    ];
  }
  if (product.title.includes("Mini Band")) {
    return [
      "5 faixas em loop de látex liso",
      "Do extra leve ao extra forte",
      "Glúteo, pernas e treino em casa",
    ];
  }
  if (product.title.includes("Soquete")) {
    return [
      "Kit com 3 pares de cano curto",
      "Soquete para corrida e treino",
      "Conforto para o dia a dia e a academia",
    ];
  }
  if (product.title.includes("Caneleira")) {
    return [
      "Par de tornozeleiras de peso",
      "Adiciona resistência a pernas e glúteos",
      "Treino em casa e na academia",
    ];
  }
  if (product.title.includes("ROMANTIC CROWN")) {
    return [
      "Inox · 900 ml",
      "Bico e alça flip · formato tumbler",
      "Academia e trabalho",
    ];
  }
  if (product.title.includes("Corda")) {
    return [
      "Rolamento 360° · cabo de aço",
      "Ajustável até 3 m",
      "Cardio, crossfit e treino",
    ];
  }
  if (product.title.includes("20 Itens")) {
    return [
      "20 itens para treino em casa",
      "5 mini bands e tubos elásticos",
      "Treino completo sem sair de casa",
    ];
  }
  if (product.title.includes("Barra Fixa")) {
    return [
      "Regulável de 64 a 100 cm",
      "Para flexão e calistenia",
      "Treino em casa, na porta",
    ];
  }
  if (product.title.includes("Tapete")) {
    return [
      "NBR de 10 mm · 60x180 cm",
      "Antiderrapante · com bolsa de transporte",
      "Pilates, ginástica e treino em casa",
    ];
  }
  if (product.title.includes("Munhequeira Elástica")) {
    return [
      "Elástica profissional para crossfit e LPO",
      "Alça para o polegar · suporte ao punho",
      "Levantamentos e treino de força",
    ];
  }
  if (product.title.includes("Mochila Esportiva Leve")) {
    return [
      "Mochila esportiva leve",
      "Azul-marinho com detalhes turquesa e zíperes laranja",
      "Treino, academia e ar livre",
    ];
  }
  if (product.title.includes("Luva")) {
    return [
      "Neoprene · sem dedos",
      "Feminina e masculina",
      "Academia e musculação",
    ];
  }
  if (product.title.includes("Super Band")) {
    return [
      "4 faixas de borracha natural",
      "Tensões de 5 a 90 lbs",
      "Crossfit, barra e treino de força",
    ];
  }
  if (product.title.includes("UP DRY")) {
    return [
      "Kit com 3 pares de cano médio",
      "UP DRY anti bolha",
      "Corrida, bike, caminhada e academia",
    ];
  }
  if (product.title.includes("Bermuda")) {
    return [
      "Tactel leve de secagem rápida",
      "Elástico na cintura com cordão · 3 bolsos",
      "Tamanhos P a GG · treino, corrida e praia",
    ];
  }
  if (product.title.includes("K-Pulse")) {
    return [
      "Bluetooth 5.0",
      "Microfone embutido · cancelamento de ruído",
      "Resistente a suor e umidade",
    ];
  }
  return [];
}
export interface ProductBenefit {
  heading: string;
  text: string;
  image?: string;
  alt?: string;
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
        image: "/produtos/bone-aero-tactel-respiravel-modelo-areia-torax.webp",
        alt: "Modelo usando o Boné Aero Tactel areia ao ar livre",
      },
      {
        heading: "Visual sempre impecável: secagem rápida, aparência de novo por mais tempo",
        text: "O tactel de secagem rápida não segura suor, então o boné mantém a aparência de novo por muito mais tempo. Durabilidade e estilo pro dia a dia e pro treino.",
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
  if (product.title.includes("Straps")) {
    return [
      {
        heading: "Pegada firme até a última repetição",
        text: "A fita longa se enrola na barra e a munhequeira acolchoada segura o punho, então a pegada não abre antes do músculo cansar.",
        image: "/produtos/straps-com-munhequeira-lifestyle.webp",
        alt: "Mulher fazendo puxada alta com o Straps com Munhequeira",
      },
      {
        heading: "Punho protegido, sem dor no meio da série",
        text: "A munhequeira larga com velcro distribui a pressão e a argola metálica segura a fita no lugar, série após série.",
        image: "/produtos/straps-com-munhequeira.webp",
        alt: "Straps com Munhequeira preto",
      },
      {
        heading: "Um par para o treino inteiro de costas",
        text: "Remada, pulldown e levantamento terra. Um par só resolve a pegada do treino de costas e braço.",
      },
    ];
  }
  if (product.title.includes("WATERSY")) {
    return [
      {
        heading: "Água gelada o treino inteiro",
        text: "A parede dupla mantém gelado por 24 horas e quente por 12, do primeiro ao último exercício.",
        image: "/produtos/garrafa-termica-watersy-500ml-lifestyle.webp",
        alt: "Homem bebendo da Garrafa Térmica WATERSY 500 ml",
      },
      {
        heading: "Cabe na mochila e na mão",
        text: "500 ml num corpo alto e esguio de 27 cm, com boca de 4,3 cm que não derrama no caminho.",
        image: "/produtos/garrafa-termica-watersy-500ml.webp",
        alt: "Garrafa Térmica WATERSY 500 ml preta",
      },
      {
        heading: "Aço inox 304, sem gosto de plástico",
        text: "Sem BPA e com tampa em cúpula que veda de verdade, para levar na academia, na corrida e no trabalho.",
      },
    ];
  }
  if (product.title.includes("Mini Band")) {
    return [
      {
        heading: "Glúteo e perna sem sair de casa",
        text: "Cinco resistências do extra leve ao extra forte, para ativar o glúteo antes do treino ou treinar em casa.",
        image: "/produtos/kit-mini-band-5-faixas-lifestyle.webp",
        alt: "Mulher fazendo passada lateral com o Kit 5 Mini Band",
      },
      {
        heading: "Faixa larga que não enrola",
        text: "O loop fechado de látex liso é largo e chato, então fica no lugar na coxa sem enrolar no meio do exercício.",
        image: "/produtos/kit-mini-band-5-faixas.webp",
        alt: "Kit 5 Mini Band nas cinco cores",
      },
      {
        heading: "Cinco níveis num kit só",
        text: "Verde, azul, amarelo, vermelho e preto. Você progride de faixa sem comprar outro kit.",
      },
    ];
  }
  if (product.title.includes("Soquete")) {
    return [
      {
        heading: "Pé seco na corrida e no treino",
        text: "O cano curto soquete some no tênis e o tecido respira, sem acumular suor no pé.",
        image: "/produtos/kit-meias-soquete-cano-curto-lifestyle.webp",
        alt: "Corredor usando o Kit Meias Soquete Cano Curto",
      },
      {
        heading: "Três pares para a semana de treino",
        text: "Um kit com 3 pares, para treinar segunda, quarta e sexta sem repetir meia.",
        image: "/produtos/kit-meias-soquete-cano-curto.webp",
        alt: "Kit Meias Soquete Cano Curto, 3 pares",
      },
      {
        heading: "Cano curto que não aparece",
        text: "Soquete discreto para corrida, academia e dia a dia, sem marcar no tênis.",
      },
    ];
  }
  if (product.title.includes("Caneleira")) {
    return [
      {
        heading: "Peso extra sem trocar o exercício",
        text: "A tornozeleira adiciona resistência a pernas e glúteos em qualquer movimento, do agachamento à elevação lateral.",
        image: "/produtos/caneleira-tornozeleira-peso-lifestyle.webp",
        alt: "Mulher treinando pernas com a Caneleira Tornozeleira de Peso",
      },
      {
        heading: "Um par para os dois lados",
        text: "O kit vem com as duas tornozeleiras, para treinar as duas pernas com a mesma carga.",
        image: "/produtos/caneleira-tornozeleira-peso.webp",
        alt: "Caneleira Tornozeleira de Peso, par",
      },
      {
        heading: "Treino em casa com mais intensidade",
        text: "Sem aparelho e sem academia: a caneleira transforma o treino em casa num treino com carga.",
      },
    ];
  }
  if (product.title.includes("ROMANTIC CROWN")) {
    return [
      {
        heading: "900 ml para o dia inteiro",
        text: "Tumbler grande com bico e alça flip, para hidratar na academia e no trabalho sem reabastecer toda hora.",
        image: "/produtos/garrafa-termica-romantic-crown-900ml-lifestyle.webp",
        alt: "Mulher com a Garrafa Térmica ROMANTIC CROWN 900 ml na academia",
      },
      {
        heading: "Leva para todo lugar",
        text: "Portátil, com alça de transporte e formato que cabe no porta-copo e na mão.",
        image: "/produtos/garrafa-termica-romantic-crown-900ml.webp",
        alt: "Garrafa Térmica ROMANTIC CROWN 900 ml preta",
      },
      {
        heading: "Inox que mantém a temperatura",
        text: "Aço inox de parede dupla para a bebida gelada durar o treino inteiro.",
      },
    ];
  }
  if (product.title.includes("Corda")) {
    return [
      {
        heading: "Cardio que cabe na mochila",
        text: "A corda com rolamento 360 graus gira liso e o cabo de aço ajustável vai até 3 m, para pular em qualquer lugar.",
        image: "/produtos/corda-de-pular-rolamento-360-lifestyle.webp",
        alt: "Mulher pulando corda com a Corda de Pular Rolamento 360°",
      },
      {
        heading: "Giro sem travar",
        text: "O rolamento 360 graus evita que o cabo enrosque no meio da série, e o ajuste deixa a corda na sua medida.",
        image: "/produtos/corda-de-pular-rolamento-360.webp",
        alt: "Corda de Pular Rolamento 360° preta",
      },
      {
        heading: "Para crossfit e para aquecer",
        text: "Pular corda aquece, queima e coordena. Um equipamento só para o cardio do treino.",
      },
    ];
  }
  if (product.title.includes("20 Itens")) {
    return [
      {
        heading: "Academia em casa, completa",
        text: "20 itens num kit só, com 5 mini bands e tubos elásticos, para treinar o corpo inteiro sem sair de casa.",
        image: "/produtos/kit-20-itens-treino-em-casa-lifestyle.webp",
        alt: "Mulher treinando em casa com o Kit 20 Itens Treino em Casa",
      },
      {
        heading: "Do leve ao pesado num kit",
        text: "As faixas e os tubos cobrem vários níveis de resistência, então o kit acompanha a sua evolução.",
        image: "/produtos/kit-20-itens-treino-em-casa.webp",
        alt: "Kit 20 Itens Treino em Casa",
      },
      {
        heading: "Um kit, o treino inteiro",
        text: "Glúteo, pernas, braços e core. Tudo o que você precisa para treinar em casa está no kit.",
      },
    ];
  }
  if (product.title.includes("Barra Fixa")) {
    return [
      {
        heading: "Barra fixa sem obra",
        text: "A barra regulável de 64 a 100 cm se instala na porta, para flexão e calistenia em casa.",
        image: "/produtos/barra-fixa-de-porta-lifestyle.webp",
        alt: "Homem fazendo barra fixa com a Barra Fixa de Porta",
      },
      {
        heading: "Ajusta na sua porta",
        text: "O comprimento regulável se adapta a portas de 64 a 100 cm, firme no lugar durante o exercício.",
        image: "/produtos/barra-fixa-de-porta.webp",
        alt: "Barra Fixa de Porta 64 a 100 cm",
      },
      {
        heading: "Calistenia em casa",
        text: "Flexão, barra fixa e core, no seu ritmo, sem mensalidade e sem deslocamento.",
      },
    ];
  }
  if (product.title.includes("Tapete")) {
    return [
      {
        heading: "10 mm de conforto no chão",
        text: "O NBR de 10 mm amortece joelho e coluna no pilates e na ginástica, sem sentir o chão duro.",
        image: "/produtos/tapete-yoga-nbr-10mm-lifestyle.webp",
        alt: "Mulher fazendo yoga no Tapete de Yoga NBR 10 mm",
      },
      {
        heading: "Não escorrega no meio da postura",
        text: "A superfície antiderrapante segura o pé e a mão, mesmo com suor, para você focar na postura.",
        image: "/produtos/tapete-yoga-nbr-10mm.webp",
        alt: "Tapete de Yoga NBR 10 mm",
      },
      {
        heading: "Leva para onde for treinar",
        text: "60x180 cm com bolsa de transporte, para pilates, ginástica e treino em casa ou no parque.",
      },
    ];
  }
  if (product.title.includes("Munhequeira Elástica")) {
    return [
      {
        heading: "Punho firme no levantamento",
        text: "A munhequeira elástica profissional dá suporte ao punho no clean, no snatch e no levantamento terra.",
        image: "/produtos/munhequeira-elastica-crossfit-lpo-lifestyle.webp",
        alt: "Atleta com a Munhequeira Elástica Profissional Crossfit LPO na barra",
      },
      {
        heading: "Ajuste que não solta",
        text: "Com alça para o polegar e fechamento firme, ela fica no lugar a série inteira.",
        image: "/produtos/munhequeira-elastica-crossfit-lpo.webp",
        alt: "Munhequeira Elástica Profissional Crossfit LPO preta",
      },
      {
        heading: "Para crossfit e LPO",
        text: "Feita para o treino de força, do WOD ao levantamento olímpico.",
      },
    ];
  }
  // Only the old Mochila Esportiva Leve gets these blocks: the new T60
  // duffel ("Mochila de Viagem...") matched the plain "Mochila" substring
  // and showed the old navy backpack's photos in its "Sobre o produto".
  if (product.title.includes("Mochila Esportiva Leve")) {
    return [
      {
        heading: "Tudo do treino num lugar só",
        text: "A mochila esportiva leve carrega roupa, tênis e garrafa, para ir direto do trabalho para a academia.",
        image: "/produtos/mochila-esportiva-leve-lifestyle.webp",
        alt: "Pessoa com a Mochila Esportiva Leve indo para a academia",
      },
      {
        heading: "Leve nas costas",
        text: "Azul-marinho com detalhes turquesa e zíperes laranja, leve para carregar o dia inteiro.",
        image: "/produtos/mochila-esportiva-leve.webp",
        alt: "Mochila Esportiva Leve azul-marinho",
      },
      {
        heading: "Para treino e para o ar livre",
        text: "Resistente para a academia, a corrida e o dia a dia, sem pesar no ombro.",
      },
    ];
  }
  if (product.title.includes("Luva")) {
    return [
      {
        heading: "Mão protegida, pegada firme",
        text: "O neoprene protege a palma do calo e da ardência, e a pegada fica firme na barra e no halter.",
        image: "/produtos/luva-academia-neoprene-lifestyle.webp",
        alt: "Mãos com a Luva de Academia Neoprene segurando um halter",
      },
      {
        heading: "Sem dedos, com liberdade",
        text: "O modelo sem dedos deixa a mão respirar e o dedo livre, para segurar o peso com controle.",
        image: "/produtos/luva-academia-neoprene.webp",
        alt: "Luva de Academia Neoprene preta",
      },
      {
        heading: "Para ela e para ele",
        text: "Modelo feminino e masculino, para academia e musculação.",
      },
    ];
  }
  if (product.title.includes("Super Band")) {
    return [
      {
        heading: "Quatro resistências, infinitos exercícios",
        text: "Amarela, vermelha, preta e roxa, de 5 a 90 lbs, para assistência na barra, mobilidade e treino de força.",
        image: "/produtos/kit-4-super-band-lifestyle.webp",
        alt: "Atleta fazendo barra fixa assistida com o Kit 4 Faixas Elásticas Super Band",
      },
      {
        heading: "Borracha natural extra forte",
        text: "As faixas de borracha natural aguentam o treino pesado sem esticar e sem romper.",
        image: "/produtos/kit-4-super-band.webp",
        alt: "Kit 4 Faixas Elásticas Super Band nas quatro cores",
      },
      {
        heading: "Do iniciante ao avançado",
        text: "Comece com a amarela e progrida até a roxa, sem comprar outra faixa.",
      },
    ];
  }
  if (product.title.includes("UP DRY")) {
    return [
      {
        heading: "Sem bolha, mesmo no longo",
        text: "O tecido UP DRY anti bolha protege o pé na corrida e na caminhada, sem atrito que machuca.",
        image: "/produtos/kit-3-meias-up-dry-anti-bolha-lifestyle.webp",
        alt: "Corredor usando o Kit 3 Pares Meia Esportiva UP DRY Anti Bolha",
      },
      {
        heading: "Três pares para a semana",
        text: "Preta, branca e azul-marinho, de cano médio, para corrida, bike e academia.",
        image: "/produtos/kit-3-meias-up-dry-anti-bolha.webp",
        alt: "Kit 3 Pares Meia Esportiva UP DRY Anti Bolha",
      },
      {
        heading: "Cano médio que fica no lugar",
        text: "O cano médio não desce no tênis e não aperta a panturrilha.",
      },
    ];
  }
  if (product.title.includes("Bermuda")) {
    return [
      {
        heading: "Leve, seca rápido e não atrapalha",
        text: "O Tactel leve seca rápido e não pesa, para treinar, correr e ir à praia sem trocar de bermuda.",
        image: "/produtos/bermuda-masculina-tactel-lifestyle.webp",
        alt: "Homem se alongando de Bermuda Masculina Tactel na academia",
      },
      {
        heading: "Cintura que ajusta no corpo",
        text: "Elástico na cintura com cordão para ajustar do jeito que você gosta, sem apertar na hora do exercício.",
        image: "/produtos/bermuda-masculina-tactel.webp",
        alt: "Bermuda Masculina Tactel preta",
      },
      {
        heading: "3 bolsos para o essencial",
        text: "Dois bolsos laterais e um traseiro para celular, chave e carteira, do treino à praia.",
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
];
// The collections a product belongs to, read from the Shopify tags (the slug is
// the tag). Products imported by apps arrive without these tags, so they are
// placed by their title and never stay hidden.
export function collectionsOf(product: Readonly<Product>): ReadonlyArray<string> {
  const tagged = collections.flatMap((collection) =>
    product.tags.includes(collection.slug) ? [collection.slug] : [],
  );
  if (tagged.length > 0) {
    return tagged;
  }
  if (/\b(?:feminin[ao]|women|woman)\b/iu.test(product.title)) {
    return ["feminino"];
  }
  if (/\b(?:masculin[ao]|men|man)\b/iu.test(product.title)) {
    return ["masculino"];
  }
  return ["acessorios"];
}
export function productsIn(slug: string, products: ReadonlyArray<Product>): Array<Product> {
  return products.filter((product) => collectionsOf(product).includes(slug));
}
export interface CollectionLink {
  slug: string;
  title: string;
}

// The collection a product page points back to.
export function homeCollection(): CollectionLink {
  return { slug: "acessorios", title: "Acessórios" };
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
    text: "De 3 a 8 dias úteis no envio padrão (grátis) ou de 2 a 5 dias úteis no expresso (R$27,90), após a confirmação do pagamento.",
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
