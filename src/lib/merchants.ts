export const MERCHANT_FILTERS = [
  "All",
  "Retail & Payments",
  "Gift Cards",
  "Wallets & Identity",
  "Exchanges & Swaps",
] as const;

export type MerchantFilter = (typeof MERCHANT_FILTERS)[number];
export type MerchantCategory = Exclude<MerchantFilter, "All">;

export type Merchant = {
  id: string;
  name: string;
  category: MerchantCategory;
  country: string;
  lat: number;
  lng: number;
  description: string;
  link: string;
};

export const merchants: Merchant[] = [
  {
    id: "aeon-pay",
    name: "AEON Pay",
    category: "Retail & Payments",
    country: "Vietnam",
    lat: 10.8231,
    lng: 106.6297,
    description: "Spend ZANO at 50M+ merchants across Asia via AEON Pay.",
    link: "https://aeonpay.com",
  },
  {
    id: "cardsrelay",
    name: "CardsRelay",
    category: "Gift Cards",
    country: "Global",
    lat: 20,
    lng: 0,
    description: "Buy 1,600+ brand gift cards like Amazon and Netflix with ZANO.",
    link: "https://cardsrelay.com",
  },
  {
    id: "freedom-wallet",
    name: "Freedom Wallet",
    category: "Wallets & Identity",
    country: "Global",
    lat: 0,
    lng: 0,
    description: "Claim your Zano alias directly in-app and manage private assets.",
    link: "https://freedomwallet.io",
  },
  {
    id: "zanonames",
    name: "ZanoNames",
    category: "Wallets & Identity",
    country: "Global",
    lat: 0,
    lng: 0,
    description: "The upcoming decentralized marketplace for tradable Zano aliases.",
    link: "https://zano.org",
  },
  {
    id: "swapter",
    name: "Swapter",
    category: "Exchanges & Swaps",
    country: "Global",
    lat: 0,
    lng: 0,
    description: "Decentralized cross-chain swap platform supporting ZANO.",
    link: "https://swapter.io",
  },
  {
    id: "mexc",
    name: "MEXC",
    category: "Exchanges & Swaps",
    country: "Global",
    lat: 0,
    lng: 0,
    description: "Centralized exchange supporting ZANO/USDT trading pairs.",
    link: "https://mexc.com",
  },
];

export function isMerchantFilter(value: unknown): value is MerchantFilter {
  return typeof value === "string" && (MERCHANT_FILTERS as readonly string[]).includes(value);
}

export function filterMerchants(category: MerchantFilter): Merchant[] {
  if (category === "All") {
    return merchants;
  }

  return merchants.filter((merchant) => merchant.category === category);
}