"use client";
import { useEffect, useRef } from "react";
import type { Lang } from "../../lib/i18n";

const CITIES = {
  en: [
    { label: "Shanghai",  sub: "CHINA",     lat:  31.23, lng: 121.47 },
    { label: "Melbourne", sub: "AUSTRALIA", lat: -37.81, lng: 144.96 },
  ],
  zh: [
    { label: "上海",   sub: "中国",     lat:  31.23, lng: 121.47 },
    { label: "墨尔本", sub: "澳大利亚", lat: -37.81, lng: 144.96 },
  ],
} as const;

export function MapWidget({ lang = "en" }: { lang?: Lang }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const mapRef  = useRef<HTMLDivElement>(null);
  const initRef = useRef(false);

  useEffect(() => {
    if (initRef.current || !mapRef.current) return;
    initRef.current = true;

    // Leaflet CSS
    if (!document.getElementById("leaflet-css")) {
      const link = document.createElement("link");
      link.id   = "leaflet-css";
      link.rel  = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }

    import("leaflet").then(({ default: L }) => {
      const map = L.map(mapRef.current!, {
        zoomControl:       false,
        scrollWheelZoom:   false,
        dragging:          false,
        doubleClickZoom:   false,
        touchZoom:         false,
        attributionControl: false,
        keyboard:          false,
      });

      // Fit to show both China and Australia with breathing room
      map.fitBounds(
        L.latLngBounds([38, 105], [-45, 158]),
        { padding: [24, 24] }
      );

      // No-label tile layer — clean base map without any text
      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png",
        { maxZoom: 19 }
      ).addTo(map);

      const dotIcon = L.divIcon({
        className: "mw-dot-wrap",
        html: `<div class="mw-dot"></div>`,
        iconSize:   [8, 8],
        iconAnchor: [4, 4],
      });

      CITIES[lang].forEach(({ label, sub, lat, lng }) => {
        L.marker([lat, lng], { icon: dotIcon })
          .addTo(map)
          .bindTooltip(
            `<div class="mw-tlabel">${label}<span>${sub}</span></div>`,
            { permanent: true, direction: "top", className: "mw-tooltip", offset: [0, -8] }
          );
      });
    });
  }, [lang]);

  return (
    <>
      <style>{`
        .mw-outer {
          width: 100%;
          aspect-ratio: 4 / 3;
          border-radius: 16px;
          border: 1px solid #E4E0DA;
          overflow: hidden;
          position: relative;
          isolation: isolate;
        }
        .mw-inner {
          position: absolute;
          inset: 0;
        }
        /* ── Leaflet overrides ── */
        .mw-inner .leaflet-container {
          width: 100% !important;
          height: 100% !important;
          background: #C8DDE8;
        }
        .mw-inner .leaflet-pane,
        .mw-inner .leaflet-map-pane { background: transparent; }

        /* ── Dot ── */
        .mw-dot-wrap { background: none !important; border: none !important; }
        .mw-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #0a0a0a;
          box-shadow: 0 0 0 2px #fff, 0 0 0 3.5px #0a0a0a;
          position: relative;
        }
        .mw-dot::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 1.5px solid rgba(10,10,10,0.35);
          animation: mw-ping 2.4s ease-out infinite;
        }
        @keyframes mw-ping {
          0%   { transform: scale(1);   opacity: 0.6; }
          100% { transform: scale(4.5); opacity: 0;   }
        }

        /* ── Tooltip (permanent label) ── */
        .mw-tooltip.leaflet-tooltip {
          background: #0a0a0a !important;
          border: none !important;
          border-radius: 6px !important;
          padding: 5px 10px !important;
          box-shadow: none !important;
          white-space: nowrap;
        }
        .mw-tooltip.leaflet-tooltip::before {
          border-top-color: #0a0a0a !important;
        }
        .mw-tlabel {
          color: #fff;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.04em;
          line-height: 1.3;
          text-align: center;
        }
        .mw-tlabel span {
          display: block;
          font-size: 9px;
          font-weight: 400;
          letter-spacing: 0.06em;
          opacity: 0.55;
          text-transform: uppercase;
        }
      `}</style>

      <div ref={wrapRef} className="mw-outer">
        <div ref={mapRef} className="mw-inner" />
      </div>
    </>
  );
}
