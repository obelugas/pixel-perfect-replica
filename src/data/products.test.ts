import { describe, expect, it } from "vitest";
import { productSpecs, productsIn } from "@/data/products";
import type { Product } from "@/data/products";

function product(title: string, tags: Array<string>): Product {
  return {
    id: title,
    title,
    handle: title,
    description: "",
    productType: "",
    tags,
    images: { nodes: [] },
    variants: { nodes: [] },
  };
}

describe("productsIn", () => {
  it("shows an untagged imported product in accessories", () => {
    const imported = product("Garrafa importada", ["syncee"]);
    expect(productsIn("acessorios", [imported])).toEqual([imported]);
  });

  it("places untagged clothing by its title", () => {
    const top = product("Top Feminino", []);
    const shorts = product("Men Running Shorts", []);
    expect(productsIn("feminino", [top, shorts])).toEqual([top]);
    expect(productsIn("masculino", [top, shorts])).toEqual([shorts]);
  });

  it("keeps the Shopify tag when there is one", () => {
    const tagged = product("Bermuda Masculina", ["acessorios"]);
    expect(productsIn("masculino", [tagged])).toEqual([]);
  });
});

describe("productSpecs", () => {
  it("does not give earphone specs to an unknown product", () => {
    expect(productSpecs(product("Produto novo", []))).toEqual([]);
  });
});
