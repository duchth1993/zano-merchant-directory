import { describe, expect, it } from "vitest";

import { filterMerchants } from "@/lib/merchants";

describe("merchant category filters", () => {
  it("shows all six merchants for All", () => {
    expect(filterMerchants("All").map((merchant) => merchant.name)).toEqual([
      "AEON Pay",
      "CardsRelay",
      "Freedom Wallet",
      "ZanoNames",
      "Swapter",
      "MEXC",
    ]);
  });

  it("filters the retail and payments category", () => {
    expect(filterMerchants("Retail & Payments").map((merchant) => merchant.name)).toEqual([
      "AEON Pay",
    ]);
  });

  it("filters gift cards", () => {
    expect(filterMerchants("Gift Cards").map((merchant) => merchant.name)).toEqual([
      "CardsRelay",
    ]);
  });

  it("filters wallets and identity", () => {
    expect(filterMerchants("Wallets & Identity").map((merchant) => merchant.name)).toEqual([
      "Freedom Wallet",
      "ZanoNames",
    ]);
  });

  it("filters exchanges and swaps", () => {
    expect(filterMerchants("Exchanges & Swaps").map((merchant) => merchant.name)).toEqual([
      "Swapter",
      "MEXC",
    ]);
  });
});