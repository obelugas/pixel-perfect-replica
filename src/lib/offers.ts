export type Offer = "normal" | "run-slim" | "flex-treino" | "aero-45";
export function offerTotal(price: number, quantity: number, offer: Offer): number {
  if (offer === "run-slim") {
    return Math.round(price * Math.ceil(quantity / 2) * 100) / 100;
  }
  if (offer === "flex-treino") {
    const discount = quantity >= 3 ? 0.15 : quantity === 2 ? 0.1 : 0;
    return Math.round(price * quantity * (1 - discount) * 100) / 100;
  }
  return Math.round(price * quantity * 100) / 100;
}
export function clampQuantity(quantity: number): number {
  return Math.min(10, Math.max(1, quantity));
}
// Reads the offer from the Shopify tags, so renaming a product never drops its offer.
export function offerFromTags(tags: ReadonlyArray<string>): Offer {
  if (tags.includes("run-slim")) {
    return "run-slim";
  }
  if (tags.includes("flex-treino")) {
    return "flex-treino";
  }
  if (tags.includes("45% OFF")) {
    return "aero-45";
  }
  return "normal";
}
export interface BundleOption {
  readonly quantity: number;
  readonly label: string;
  readonly note: string;
  readonly total: number;
  readonly each: number;
  readonly best: boolean;
}
// Quantity choices shown on the product page for offers that reward buying more.
export function bundleOptions(offer: Offer, price: number): ReadonlyArray<BundleOption> {
  const option = (quantity: number, label: string, note: string): Omit<BundleOption, "best"> => {
    const total = offerTotal(price, quantity, offer);
    return { quantity, label, note, total, each: Math.round((total / quantity) * 100) / 100 };
  };
  const options =
    offer === "run-slim"
      ? [
          option(2, "Leve 2, pague 1", "A segunda sai de graça"),
          option(4, "Leve 4, pague 2", "4 pochetes pelo preço de 2"),
        ]
      : offer === "flex-treino"
        ? [
            option(1, "1 unidade", "Preço de oferta"),
            option(2, "2 unidades", "10% OFF no total"),
            option(3, "3 unidades", "15% OFF no total"),
          ]
        : [];
  const lowest = Math.min(...options.map((item) => item.each));
  const tied = options.filter((item) => item.each === lowest).length;
  return options.map((item) => Object.assign(item, { best: tied === 1 && item.each === lowest }));
}
export function offerHeadline(offer: Offer): string | null {
  if (offer === "run-slim") {
    return "Compre 1, leve 2. A cada duas unidades, você paga uma. Segunda unidade na mesma cor (preto).";
  }
  if (offer === "flex-treino") {
    return "Quanto mais, menor o preço: 10% OFF em 2 unidades e 15% OFF a partir de 3.";
  }
  if (offer === "aero-45") {
    return "45% OFF enquanto durar o estoque desta remessa.";
  }
  return null;
}
