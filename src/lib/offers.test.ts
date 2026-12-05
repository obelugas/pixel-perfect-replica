import { describe, expect, it } from "vitest";
import { clampQuantity, offerTotal } from "./offers";
describe("Ofertas KADÊNCIA", () => {
  it("Run Slim cobra ceil(qtd/2) unidades", () => {
    expect(offerTotal(69.9, 1, "run-slim")).toBe(69.9);
    expect(offerTotal(69.9, 2, "run-slim")).toBe(69.9);
    expect(offerTotal(69.9, 3, "run-slim")).toBe(139.8);
    expect(offerTotal(69.9, 4, "run-slim")).toBe(139.8);
  });
  it("Flex oferece 10% em duas unidades", () => {
    expect(offerTotal(69.9, 2, "flex-treino")).toBe(125.82);
  });
  it("Flex oferece 15% a partir de três unidades", () => {
    expect(offerTotal(69.9, 3, "flex-treino")).toBe(178.25);
    expect(offerTotal(69.9, 4, "flex-treino")).toBe(237.66);
  });
  it("Demais produtos seguem preço normal", () => {
    expect(offerTotal(67.9, 2, "normal")).toBe(135.8);
  });
  it("Quantidade fica entre 1 e 10", () => {
    expect(clampQuantity(0)).toBe(1);
    expect(clampQuantity(11)).toBe(10);
    expect(clampQuantity(5)).toBe(5);
  });
});
