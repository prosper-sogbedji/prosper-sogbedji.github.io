"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/data/types";

interface SmartParkingDemoProps {
  locale?: Locale;
}

type RoutingAlgo = "astar" | "dijkstra" | "greedy";

interface ParkingZone {
  id: string;
  label: { fr: string; en: string };
  capacity: number;
  distanceFromEntry: number;
  x: number;
  y: number;
  edges: string[];
}

const ZONES: ParkingZone[] = [
  { id: "ENT", label: { fr: "Entrée", en: "Entry" }, capacity: 0, distanceFromEntry: 0, x: 64, y: 125, edges: ["A", "B"] },
  { id: "A", label: { fr: "Zone A", en: "Zone A" }, capacity: 28, distanceFromEntry: 90, x: 195, y: 65, edges: ["C", "D"] },
  { id: "B", label: { fr: "Zone B", en: "Zone B" }, capacity: 24, distanceFromEntry: 120, x: 195, y: 185, edges: ["D", "E"] },
  { id: "C", label: { fr: "Zone C", en: "Zone C" }, capacity: 36, distanceFromEntry: 210, x: 345, y: 55, edges: ["F"] },
  { id: "D", label: { fr: "Zone D", en: "Zone D" }, capacity: 32, distanceFromEntry: 230, x: 345, y: 135, edges: ["F", "E"] },
  { id: "E", label: { fr: "Zone E", en: "Zone E" }, capacity: 40, distanceFromEntry: 265, x: 345, y: 205, edges: ["F"] },
  { id: "F", label: { fr: "Zone F", en: "Zone F" }, capacity: 45, distanceFromEntry: 340, x: 492, y: 125, edges: [] },
];

const EDGES: [string, string][] = [
  ["ENT", "A"],
  ["ENT", "B"],
  ["A", "C"],
  ["A", "D"],
  ["B", "D"],
  ["B", "E"],
  ["C", "F"],
  ["D", "E"],
  ["D", "F"],
  ["E", "F"],
];

const PATH_TO_ZONE: Record<string, string[]> = {
  A: ["ENT", "A"],
  B: ["ENT", "B"],
  C: ["ENT", "A", "C"],
  D: ["ENT", "A", "D"],
  E: ["ENT", "B", "E"],
  F: ["ENT", "A", "D", "F"],
};

export function SmartParkingDemo({ locale = "fr" }: SmartParkingDemoProps) {
  const isEn = locale === "en";
  const [arrivalRate, setArrivalRate] = useState(84);
  const [algo, setAlgo] = useState<RoutingAlgo>("astar");

  const simulation = useMemo(() => {
    const load = arrivalRate / 120;
    const parkZones = ZONES.filter((z) => z.id !== "ENT");

    const occupancy = parkZones.map((zone) => {
      let raw = 0;
      if (algo === "greedy") {
        const proximityBoost = Math.max(0.45, 1.38 - zone.distanceFromEntry / 310);
        raw = load * proximityBoost * 0.94;
      } else if (algo === "dijkstra") {
        const weightFactor = Math.max(0.68, 1.18 - zone.distanceFromEntry / 520);
        raw = load * weightFactor * 0.88;
      } else {
        const balanceFactor = 0.82 + (zone.capacity - 24) / 260;
        raw = load * balanceFactor * 0.86;
      }
      const pct = Math.min(99, Math.max(12, Math.round(raw * 100)));
      const occupied = Math.round((pct / 100) * zone.capacity);
      return { ...zone, pct, occupied };
    });

    const chosen =
      algo === "greedy"
        ? occupancy.find((z) => z.pct < 96) ?? occupancy[occupancy.length - 1]
        : algo === "dijkstra"
          ? [...occupancy].sort(
              (a, b) =>
                a.distanceFromEntry + (a.pct > 90 ? 180 : 0) -
                (b.distanceFromEntry + (b.pct > 90 ? 180 : 0))
            )[0]
          : [...occupancy].sort(
              (a, b) =>
                a.distanceFromEntry * 0.45 + a.pct * 3.4 -
                (b.distanceFromEntry * 0.45 + b.pct * 3.4)
            )[0];

    const avgOccupancy = Math.round(
      occupancy.reduce((sum, z) => sum + z.pct, 0) / occupancy.length
    );
    const congestionPenalty =
      algo === "greedy"
        ? Math.max(0, arrivalRate - 55) * 1.45
        : algo === "dijkstra"
          ? Math.max(0, arrivalRate - 68) * 0.95
          : Math.max(0, arrivalRate - 78) * 0.45;
    const avgAccessSec = Math.round(28 + chosen.distanceFromEntry * 0.14 + congestionPenalty);
    const saturationRate = Math.round(
      (occupancy.filter((z) => z.pct >= 90).length / occupancy.length) * 100
    );
    const detourSavedPct =
      algo === "astar"
        ? Math.min(34, Math.max(6, Math.round((arrivalRate - 30) * 0.28)))
        : algo === "dijkstra"
          ? Math.min(20, Math.max(2, Math.round((arrivalRate - 35) * 0.15)))
          : 0;

    return {
      occupancy,
      chosen,
      activePath: PATH_TO_ZONE[chosen.id] ?? ["ENT", chosen.id],
      avgOccupancy,
      avgAccessSec,
      saturationRate,
      detourSavedPct,
    };
  }, [algo, arrivalRate]);

  const isEdgeActive = (u: string, v: string) => {
    const p = simulation.activePath;
    for (let i = 0; i < p.length - 1; i++) {
      if ((p[i] === u && p[i + 1] === v) || (p[i] === v && p[i + 1] === u)) {
        return true;
      }
    }
    return false;
  };

  return (
    <div
      className="demo-panel"
      aria-label={
        isEn
          ? "Parking routing and occupancy simulator"
          : "Simulateur de routage et occupation de stationnement"
      }
    >
      <div className="demo-panel__header">
        <div>
          <h3 className="demo-panel__title">
            {isEn
              ? "Graph simulator · Dynamic zone allocation"
              : "Simulateur de graphe · Affectation dynamique des zones"}
          </h3>
          <p style={{ margin: "4px 0 0", fontSize: "13.5px", color: "var(--faint)" }}>
            {isEn
              ? "Adjust arrival rate λ and compare Greedy, Dijkstra, and composite-cost A*."
              : "Ajustez le flux d’arrivée λ et comparez Glouton, Dijkstra et A* (coût composite)."}
          </p>
        </div>
        <span className="demo-panel__badge">
          {isEn ? "Interactive demo" : "Démo interactive"}
        </span>
      </div>

      <div className="demo-controls">
        <div className="demo-slider-group">
          <label htmlFor="arrival-rate-slider">
            <span>{isEn ? "Arrival rate λ" : "Taux d’arrivée λ"}</span>
            <strong className="tabular" style={{ color: "var(--accent)", fontWeight: 400 }}>
              {arrivalRate} {isEn ? "veh/h" : "véh/h"}
            </strong>
          </label>
          <input
            id="arrival-rate-slider"
            type="range"
            min={20}
            max={140}
            step={4}
            value={arrivalRate}
            onChange={(e) => setArrivalRate(Number(e.target.value))}
          />
        </div>

        <div>
          <div style={{ fontSize: "14px", color: "var(--quiet)", marginBottom: "8px" }}>
            {isEn ? "Routing algorithm" : "Algorithme de routage"}
          </div>
          <div className="demo-tabs">
            {(
              [
                ["astar", "A* composite"],
                ["dijkstra", "Dijkstra"],
                ["greedy", isEn ? "Greedy" : "Glouton"],
              ] as [RoutingAlgo, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="demo-tab"
                aria-pressed={algo === id}
                onClick={() => setAlgo(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="metrics-strip" style={{ marginTop: 0 }}>
        <div className="metric-box">
          <div className="metric-box__value tabular">{simulation.chosen.label[locale]}</div>
          <div className="metric-box__label">
            {isEn ? "Recommended target" : "Cible recommandée"}
          </div>
          <div className="metric-box__detail tabular">
            {isEn ? "Path:" : "Itinéraire :"} {simulation.activePath.join(" → ")}
          </div>
        </div>
        <div className="metric-box">
          <div className="metric-box__value tabular">{simulation.avgAccessSec} s</div>
          <div className="metric-box__label">
            {isEn ? "Average access time" : "Temps d’accès moyen"}
          </div>
          <div className="metric-box__detail">
            {isEn ? "Distance + queue penalty" : "Distance + pénalité d’attente"}
          </div>
        </div>
        <div className="metric-box">
          <div className="metric-box__value tabular">{simulation.saturationRate} %</div>
          <div className="metric-box__label">
            {isEn ? "Saturated zones (≥ 90%)" : "Zones saturées (≥ 90 %)"}
          </div>
          <div className="metric-box__detail tabular">
            {isEn ? "Avg. occupancy" : "Occupation moy."} {simulation.avgOccupancy} %
          </div>
        </div>
        <div className="metric-box">
          <div className="metric-box__value tabular">−{simulation.detourSavedPct} %</div>
          <div className="metric-box__label">
            {isEn ? "Detour saved vs. Greedy" : "Détour évité vs Glouton"}
          </div>
          <div className="metric-box__detail">
            {isEn ? "Analytical estimate" : "Estimation analytique"}
          </div>
        </div>
      </div>

      <div className="demo-split demo-split--parking">
        <div style={{ overflowX: "auto" }}>
          <svg
            viewBox="0 0 560 250"
            style={{
              width: "100%",
              display: "block",
              background: "rgba(9,13,12,0.5)",
              border: "1px solid var(--line)",
            }}
            role="img"
            aria-label={
              isEn
                ? "Parking network graph highlighting the recommended path"
                : "Graphe du réseau de stationnement mettant en évidence la route recommandée"
            }
          >
            {EDGES.map(([u, v]) => {
              const zu = ZONES.find((z) => z.id === u)!;
              const zv = ZONES.find((z) => z.id === v)!;
              const active = isEdgeActive(u, v);
              return (
                <line
                  key={`${u}-${v}`}
                  x1={zu.x}
                  y1={zu.y}
                  x2={zv.x}
                  y2={zv.y}
                  stroke={active ? "#7ec4a7" : "rgba(241,239,233,0.16)"}
                  strokeWidth={active ? 2.8 : 1.2}
                />
              );
            })}

            {ZONES.map((zone) => {
              const occ = simulation.occupancy.find((o) => o.id === zone.id);
              const isEntry = zone.id === "ENT";
              const isTarget = simulation.chosen.id === zone.id;
              const onPath = simulation.activePath.includes(zone.id);
              const fill = isEntry
                ? "#151f1c"
                : isTarget
                  ? "#17362e"
                  : occ && occ.pct >= 90
                    ? "#3a2520"
                    : "#101715";
              const stroke = isTarget
                ? "#7ec4a7"
                : onPath
                  ? "#b7d8c9"
                  : occ && occ.pct >= 90
                    ? "#e5a68e"
                    : "rgba(241,239,233,0.28)";

              return (
                <g key={zone.id}>
                  <circle
                    cx={zone.x}
                    cy={zone.y}
                    r={isEntry ? 24 : 26}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isTarget ? 2.4 : 1.3}
                  />
                  <text
                    x={zone.x}
                    y={isEntry ? zone.y + 4 : zone.y - 2}
                    fill="#f1efe9"
                    fontSize="11.5"
                    textAnchor="middle"
                    style={{ fontFamily: "var(--font-editorial)" }}
                  >
                    {isEntry ? zone.label[locale] : zone.id}
                  </text>
                  {!isEntry && occ && (
                    <text
                      x={zone.x}
                      y={zone.y + 13}
                      fill={occ.pct >= 90 ? "#e5a68e" : "#7ec4a7"}
                      fontSize="10.5"
                      textAnchor="middle"
                      style={{ fontFamily: "var(--font-editorial)" }}
                    >
                      {occ.pct}%
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {simulation.occupancy.map((zone) => (
            <div key={zone.id}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "13.5px",
                  marginBottom: "5px",
                }}
              >
                <span
                  style={{
                    color: zone.id === simulation.chosen.id ? "var(--accent)" : "var(--ink)",
                  }}
                >
                  {zone.label[locale]}{" "}
                  {zone.id === simulation.chosen.id
                    ? isEn
                      ? "· recommended"
                      : "· recommandée"
                    : ""}
                </span>
                <span className="tabular" style={{ color: "var(--quiet)" }}>
                  {zone.occupied}/{zone.capacity} ({zone.pct} %)
                </span>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    width: `${zone.pct}%`,
                    background:
                      zone.pct >= 90
                        ? "#e5a68e"
                        : zone.id === simulation.chosen.id
                          ? "var(--accent)"
                          : "var(--series-a)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
