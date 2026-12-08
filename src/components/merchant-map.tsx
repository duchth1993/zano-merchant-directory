import { useEffect, useMemo, useRef } from "react";
import { divIcon } from "leaflet";
import { maplibreGL } from "@maplibre/maplibre-gl-leaflet";
import { MapContainer, Marker, Popup, Tooltip, useMap } from "react-leaflet";
import { setWorkerUrl } from "maplibre-gl";
import mapWorkerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import type { Marker as LeafletMarker } from "leaflet";

import type { Merchant } from "@/lib/merchants";

import "leaflet/dist/leaflet.css";
import "maplibre-gl/dist/maplibre-gl.css";

setWorkerUrl(mapWorkerUrl);

const DARK_MAP_STYLE = "https://tiles.openfreemap.org/styles/dark";

type MerchantMapProps = {
  merchants: Merchant[];
  activeMerchant: Merchant | null;
  onSelectMerchant: (merchant: Merchant) => void;
};

function OpenFreeMapLayer() {
  const map = useMap();

  useEffect(() => {
    const basemap = maplibreGL({ style: DARK_MAP_STYLE }).addTo(map);
    return () => {
      basemap.remove();
    };
  }, [map]);

  return null;
}

function FlyToMerchant({ merchant }: { merchant: Merchant | null }) {
  const map = useMap();

  useEffect(() => {
    if (!merchant) {
      return;
    }

    const zoom = merchant.lat === 0 && merchant.lng === 0 ? 4 : 6;
    map.flyTo([merchant.lat, merchant.lng], zoom, { duration: 1.15 });
  }, [map, merchant]);

  return null;
}

function MerchantPin({
  merchant,
  isActive,
  globalIndex,
  globalCount,
  onSelectMerchant,
}: {
  merchant: Merchant;
  isActive: boolean;
  globalIndex: number;
  globalCount: number;
  onSelectMerchant: (merchant: Merchant) => void;
}) {
  const markerRef = useRef<LeafletMarker | null>(null);
  const icon = useMemo(() => {
    const offset = globalCount > 1 ? globalIndex - (globalCount - 1) / 2 : 0;
    return divIcon({
      className: `zano-map-pin${isActive ? " is-active" : ""}`,
      html: '<span class="zano-map-pin__halo"></span><span class="zano-map-pin__core"></span>',
      iconSize: [40, 40],
      iconAnchor: [20 + offset * 9, 20],
    });
  }, [globalCount, globalIndex, isActive]);

  useEffect(() => {
    if (isActive) {
      markerRef.current?.openPopup();
    }
  }, [isActive]);

  return (
    <Marker
      ref={markerRef}
      position={[merchant.lat, merchant.lng]}
      icon={icon}
      title={merchant.name}
      alt={merchant.name}
      zIndexOffset={isActive ? 1000 : 0}
      eventHandlers={{ click: () => onSelectMerchant(merchant) }}
    >
      <Tooltip direction="top" offset={[0, -16]}>
        {merchant.name}
      </Tooltip>
      <Popup autoPan>
        <div className="map-popup-content">
          <span className="map-popup-kicker">{merchant.category}</span>
          <strong>{merchant.name}</strong>
          <span className="map-popup-country">{merchant.country}</span>
          <p>{merchant.description}</p>
          <a href={merchant.link} target="_blank" rel="noreferrer">
            Visit website
          </a>
        </div>
      </Popup>
    </Marker>
  );
}

export default function MerchantMap({
  merchants,
  activeMerchant,
  onSelectMerchant,
}: MerchantMapProps) {
  const globalMerchants = merchants.filter(
    (merchant) => merchant.lat === 0 && merchant.lng === 0,
  );

  return (
    <MapContainer
      center={[22, 38]}
      zoom={2.15}
      minZoom={1}
      maxZoom={16}
      zoomSnap={0.25}
      wheelPxPerZoomLevel={100}
      scrollWheelZoom
      className="merchant-leaflet-map"
    >
      <OpenFreeMapLayer />
      <FlyToMerchant merchant={activeMerchant} />
      {merchants.map((merchant) => {
        const isGlobal = merchant.lat === 0 && merchant.lng === 0;
        const globalIndex = isGlobal
          ? globalMerchants.findIndex((globalMerchant) => globalMerchant.id === merchant.id)
          : 0;

        return (
          <MerchantPin
            key={merchant.id}
            merchant={merchant}
            isActive={activeMerchant?.id === merchant.id}
            globalIndex={globalIndex}
            globalCount={isGlobal ? globalMerchants.length : 1}
            onSelectMerchant={onSelectMerchant}
          />
        );
      })}
    </MapContainer>
  );
}