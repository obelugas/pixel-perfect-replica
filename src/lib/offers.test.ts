import { describe, expect, it } from "vitest";
import { bundleOptions, clampQuantity, offerFromTags, offerTotal } from "./offers";
import { addBusinessDays, deliveryWindow } from "./delivery";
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
    expect(offerTotal(69.9, 2, "aero-45")).toBe(139.8);
  });
  it("Quantidade fica entre 1 e 10", () => {
    expect(clampQuantity(0)).toBe(1);
    expect(clampQuantity(11)).toBe(10);
    expect(clampQuantity(5)).toBe(5);
  });
  it("Oferta vem das tags, não do nome", () => {
    expect(offerFromTags(["acessorios", "run-slim"])).toBe("run-slim");
    expect(offerFromTags(["flex-treino"])).toBe("flex-treino");
    expect(offerFromTags(["45% OFF", "black-friday"])).toBe("aero-45");
    expect(offerFromTags(["mais-vendidos"])).toBe("normal");
  });
  it("Kits mostram o total e o preço por unidade", () => {
    const run = bundleOptions("run-slim", 69.9);
    expect(run.map((option) => option.total)).toEqual([69.9, 139.8]);
    expect(run[0]?.each).toBe(34.95);
    const flex = bundleOptions("flex-treino", 69.9);
    expect(flex.map((option) => option.total)).toEqual([69.9, 125.82, 178.25]);
    expect(flex.map((option) => option.best)).toEqual([false, false, true]);
    expect(run.some((option) => option.best)).toBe(false);
    expect(bundleOptions("normal", 69.9)).toEqual([]);
  });
});
describe("Prazo de entrega", () => {
  it("pula sábado e domingo", () => {
    const friday = new Date(2026, 11, 4);
    expect(addBusinessDays(friday, 1).getDate()).toBe(7);
  });
  it("mostra a janela de 7 a 15 dias úteis", () => {
    expect(deliveryWindow(new Date(2026, 11, 4))).toBe("15 e 25 de dez");
  });
});
