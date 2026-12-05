export type Offer = "normal" | "run-slim" | "flex-treino";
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
