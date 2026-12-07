import { lazy, Suspense, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Building2,
  CreditCard,
  Gift,
  Globe2,
  MapPin,
  ShoppingBag,
  Wallet,
  Zap,
} from "lucide-react";

import {
  filterMerchants,
  isMerchantFilter,
  merchants,
  MERCHANT_FILTERS,
  type Merchant,
  type MerchantFilter,
} from "@/lib/merchants";

const MerchantMap = lazy(() => import("@/components/merchant-map"));

const categoryIcons = {
  "Retail & Payments": ShoppingBag,
  "Gift Cards": Gift,
  "Wallets & Identity": Wallet,
  "Exchanges & Swaps": CreditCard,
} as const;

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => ({
    category: isMerchantFilter(search["category"]) ? search["category"] : "All",
  }),
  head: () => ({
    meta: [
      { title: "Zano Merchant Directory" },
      {
        name: "description",
        content: "Discover where you can spend $ZANO today.",
      },
      { property: "og:title", content: "Zano Merchant Directory" },
      {
        property: "og:description",
        content: "Discover where you can spend $ZANO today.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [mapReady, setMapReady] = useState(false);
  const [selectedMerchantId, setSelectedMerchantId] = useState<string | null>(null);
  const visibleMerchants = filterMerchants(category);
  const activeMerchant =
    visibleMerchants.find((merchant) => merchant.id === selectedMerchantId) ?? null;

  useEffect(() => {
    setMapReady(true);
  }, []);

  const chooseCategory = (nextCategory: MerchantFilter) => {
    setSelectedMerchantId(null);
    void navigate({ to: ".", search: { category: nextCategory } });
  };

  const selectMerchant = (merchant: Merchant) => {
    setSelectedMerchantId(merchant.id);
  };

  return (
    <main className="directory-page">
      <div className="directory-shell">
        <header className="directory-header">
          <div className="brand-mark" aria-hidden="true">
            <Zap size={27} strokeWidth={2.3} />
          </div>
          <p className="directory-eyebrow">
            <span className="eyebrow-indicator" aria-hidden="true" />
            ZANO ECOSYSTEM
          </p>
          <h1>
            <span className="title-gradient">Zano Merchant Directory</span>
          </h1>
          <p className="directory-subtitle">Discover where you can spend $ZANO today.</p>
        </header>

        <nav className="category-filters" aria-label="Merchant categories">
          {MERCHANT_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`filter-pill${category === filter ? " is-active" : ""}`}
              aria-pressed={category === filter}
              onClick={() => chooseCategory(filter)}
            >
              {filter}
            </button>
          ))}
        </nav>

        <div className="directory-layout">
          <section className="directory-panel map-panel" aria-labelledby="map-heading">
            <div className="panel-heading map-panel-heading">
              <div>
                <p className="panel-kicker">EXPLORE</p>
                <h2 id="map-heading">Merchant map</h2>
              </div>
              <span className="panel-count">
                <MapPin size={15} aria-hidden="true" />
                {visibleMerchants.length} {visibleMerchants.length === 1 ? "place" : "places"}
              </span>
            </div>

            <div className="map-stage" role="region" aria-label="Interactive merchant map">
              {mapReady ? (
                <Suspense fallback={<div className="map-loading">Loading the map…</div>}>
                  <MerchantMap
                    merchants={visibleMerchants}
                    activeMerchant={activeMerchant}
                    onSelectMerchant={selectMerchant}
                  />
                </Suspense>
              ) : (
                <div className="map-loading">Preparing the map…</div>
              )}
            </div>

            <p className="panel-note">
              <Globe2 size={15} aria-hidden="true" />
              Select a merchant to see its location and details.
            </p>
          </section>

          <section className="directory-panel list-panel" aria-labelledby="list-heading">
            <div className="panel-heading list-panel-heading">
              <div>
                <p className="panel-kicker">BROWSE THE NETWORK</p>
                <h2 id="list-heading">Merchants</h2>
              </div>
              <span className="results-count">
                {visibleMerchants.length} {visibleMerchants.length === 1 ? "result" : "results"}
              </span>
            </div>

            <div className="merchant-list" aria-label="Merchants">
              {visibleMerchants.map((merchant) => {
                const CategoryIcon = categoryIcons[merchant.category];
                const isActive = activeMerchant?.id === merchant.id;

                return (
                  <article
                    className={`merchant-card${isActive ? " is-selected" : ""}`}
                    key={`${category}-${merchant.id}`}
                  >
                    <button
                      type="button"
                      className="merchant-card-select"
                      aria-label={`Show ${merchant.name} on map`}
                      aria-pressed={isActive}
                      onClick={() => selectMerchant(merchant)}
                    >
                      <span className="merchant-card-topline">
                        <span className="merchant-symbol" aria-hidden="true">
                          <CategoryIcon size={17} strokeWidth={1.8} />
                        </span>
                        <span className="merchant-name">{merchant.name}</span>
                      </span>
                      <span className="merchant-meta">
                        <span>{merchant.category}</span>
                        <span className="meta-divider" aria-hidden="true">
                          ·
                        </span>
                        <span className="merchant-country">
                          {merchant.country === "Global" ? (
                            <Globe2 size={13} aria-hidden="true" />
                          ) : (
                            <MapPin size={13} aria-hidden="true" />
                          )}
                          {merchant.country}
                        </span>
                      </span>
                      <span className="merchant-description">{merchant.description}</span>
                    </button>

                    <div className="merchant-card-footer">
                      <span className="merchant-category-tag">
                        <Building2 size={12} aria-hidden="true" />
                        {merchant.category}
                      </span>
                      <a
                        className="website-link"
                        href={merchant.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Visit website
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>

        <footer className="directory-footer">
          <span className="footer-rule" aria-hidden="true" />
          <p className="footer-gradient">Built for the Zano Ecosystem • Private by Default</p>
          <span className="footer-rule" aria-hidden="true" />
        </footer>
      </div>
    </main>
  );
}
