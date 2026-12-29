"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/data/types";

interface ForestRiskDemoProps {
  locale?: Locale;
}

function logistic(z: number): number {
  return 1 / (1 + Math.exp(-z));
}

function splineProbability(heightM: number, diameterCm: number): number {
  const hCentered = (heightM - 19) / 5.5;
  const dCentered = (diameterCm - 46) / 22;
  const splineTerm =
    0.15 +
    1.18 * Math.tanh(hCentered * 0.92) +
    0.28 * Math.max(0, hCentered - 0.8) ** 1.15 -
    0.14 * dCentered +
    0.12 * hCentered * -dCentered;
  return logistic(splineTerm - 0.55);
}

function overfitForestProbability(heightM: number, diameterCm: number): number {
  const base = splineProbability(heightM, diameterCm);
  const stepHeight = Math.round(heightM / 3.2) * 3.2;
  const jagged =
    Math.sin(stepHeight * 1.45) * 0.14 +
    Math.cos(Math.floor(diameterCm / 12) * 2.1) * 0.08;
  return Math.max(0.03, Math.min(0.96, base + jagged));
}

export function ForestRiskDemo({ locale = "fr" }: ForestRiskDemoProps) {
  const isEn = locale === "en";
  const [heightM, setHeightM] = useState(21);
  const [diameterCm, setDiameterCm] = useState(44);
  const [showForest, setShowForest] = useState(true);

  const pSpline = splineProbability(heightM, diameterCm);
  const pForest = overfitForestProbability(heightM, diameterCm);

  const riskPercent = Math.round(pSpline * 100);
  const verdict =
    riskPercent >= 62
      ? { label: isEn ? "High risk" : "Risque élevé", color: "#e5a68e" }
      : riskPercent >= 36
        ? { label: isEn ? "Moderate watch" : "Vigilance", color: "var(--series-a)" }
        : { label: isEn ? "Low risk" : "Risque faible", color: "var(--accent)" };

  const chartWidth = 560;
  const chartHeight = 220;
  const padL = 44;
  const padR = 18;
  const padT = 18;
  const padB = 34;
  const plotW = chartWidth - padL - padR;
  const plotH = chartHeight - padT - padB;

  const { splinePath, forestPath, markerX, markerY } = useMemo(() => {
    const steps = 60;
    const xOf = (h: number) => padL + ((h - 6) / (34 - 6)) * plotW;
    const yOf = (p: number) => padT + (1 - p) * plotH;

    let sPath = "";
    let fPath = "";

    for (let i = 0; i <= steps; i++) {
      const h = 6 + ((34 - 6) * i) / steps;
      const sx = xOf(h).toFixed(1);
      const sy = yOf(splineProbability(h, diameterCm)).toFixed(1);
      const fy = yOf(overfitForestProbability(h, diameterCm)).toFixed(1);
      sPath += i === 0 ? `M ${sx} ${sy}` : ` L ${sx} ${sy}`;
      fPath += i === 0 ? `M ${sx} ${fy}` : ` L ${sx} ${fy}`;
    }

    return {
      splinePath: sPath,
      forestPath: fPath,
      markerX: xOf(heightM),
      markerY: yOf(splineProbability(heightM, diameterCm)),
    };
  }, [diameterCm, heightM, plotH, plotW]);

  return (
    <div
      className="demo-panel"
      aria-label={
        isEn
          ? "Interactive forest-risk modeling explorer"
          : "Simulateur pédagogique du risque forestier SNB"
      }
    >
      <div className="demo-panel__header">
        <div>
          <h3 className="demo-panel__title">
            {isEn
              ? "Interactive explorer · Natural splines vs. Random forest"
              : "Explorateur interactif · Splines naturelles vs Forêt aléatoire"}
          </h3>
          <p style={{ margin: "4px 0 0", fontSize: "13.5px", color: "var(--faint)" }}>
            {isEn
              ? "Educational simulation illustrating smooth splines versus the overfitting observed on plot Koto 6b."
              : "Simulation pédagogique illustrant la régularité des splines face au sur-ajustement observé sur la parcelle Koto 6b."}
          </p>
        </div>
        <span className="demo-panel__badge">
          {isEn ? "Interactive demo" : "Démo interactive"}
        </span>
      </div>

      <div className="demo-controls">
        <div className="demo-slider-group">
          <label htmlFor="tree-height-slider">
            <span>{isEn ? "Tree height" : "Hauteur de l’arbre"}</span>
            <strong className="tabular" style={{ color: "var(--accent)", fontWeight: 400 }}>
              {heightM} m
            </strong>
          </label>
          <input
            id="tree-height-slider"
            type="range"
            min={6}
            max={34}
            step={1}
            value={heightM}
            onChange={(e) => setHeightM(Number(e.target.value))}
          />
        </div>

        <div className="demo-slider-group">
          <label htmlFor="tree-diameter-slider">
            <span>{isEn ? "Trunk diameter" : "Diamètre du tronc"}</span>
            <strong className="tabular" style={{ color: "var(--series-a)", fontWeight: 400 }}>
              {diameterCm} cm
            </strong>
          </label>
          <input
            id="tree-diameter-slider"
            type="range"
            min={15}
            max={95}
            step={1}
            value={diameterCm}
            onChange={(e) => setDiameterCm(Number(e.target.value))}
          />
        </div>
      </div>

      <div style={{ marginBottom: "22px" }} className="demo-tabs">
        <button
          type="button"
          className="demo-tab"
          aria-pressed={!showForest}
          onClick={() => setShowForest(false)}
        >
          {isEn ? "Natural splines only" : "Splines naturelles uniquement"}
        </button>
        <button
          type="button"
          className="demo-tab"
          aria-pressed={showForest}
          onClick={() => setShowForest(true)}
        >
          {isEn
            ? "Compare with Random forest (overfitted)"
            : "Comparer avec Forêt aléatoire (sur-ajustée)"}
        </button>
      </div>

      <div className="metrics-strip" style={{ marginTop: 0 }}>
        <div className="metric-box">
          <div className="metric-box__value tabular">{riskPercent} %</div>
          <div className="metric-box__label">
            {isEn ? "Estimated probability (splines)" : "Probabilité estimée (splines)"}
          </div>
          <div className="metric-box__detail" style={{ color: verdict.color }}>
            {verdict.label}
          </div>
        </div>
        <div className="metric-box">
          <div className="metric-box__value tabular">{Math.round(pForest * 100)} %</div>
          <div className="metric-box__label">
            {isEn ? "Random forest (noisy ref.)" : "Forêt aléatoire (réf. bruitée)"}
          </div>
          <div className="metric-box__detail">
            {isEn ? "Gap:" : "Écart :"}{" "}
            <span className="tabular">
              {Math.abs(Math.round((pForest - pSpline) * 100))} pts
            </span>
          </div>
        </div>
        <div className="metric-box">
          <div className="metric-box__value tabular">{isEn ? "0.815" : "0,815"}</div>
          <div className="metric-box__label">
            {isEn ? "Selected AUC (SNB study)" : "AUC retenue (étude SNB)"}
          </div>
          <div className="metric-box__detail">
            {isEn ? "Sens. 77% · Spec. 94%" : "Sens. 77 % · Spéc. 94 %"}
          </div>
        </div>
      </div>

      <div style={{ overflowX: "auto" }}>
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          style={{ width: "100%", maxWidth: "680px", display: "block" }}
          role="img"
          aria-label={
            isEn
              ? "Predicted tree-fall probability curve as a function of height"
              : "Courbe de probabilité de chute en fonction de la hauteur"
          }
        >
          {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
            const y = padT + (1 - tick) * plotH;
            return (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={y}
                  x2={padL + plotW}
                  y2={y}
                  stroke="rgba(241,239,233,0.1)"
                  strokeDasharray={tick === 0.5 ? "4 4" : undefined}
                />
                <text
                  x={padL - 8}
                  y={y + 4}
                  fill="#8b9791"
                  fontSize="11"
                  textAnchor="end"
                  style={{ fontFamily: "var(--font-editorial)" }}
                >
                  {Math.round(tick * 100)}%
                </text>
              </g>
            );
          })}

          {[6, 13, 20, 27, 34].map((h) => {
            const x = padL + ((h - 6) / (34 - 6)) * plotW;
            return (
              <text
                key={h}
                x={x}
                y={chartHeight - 10}
                fill="#8b9791"
                fontSize="11"
                textAnchor="middle"
                style={{ fontFamily: "var(--font-editorial)" }}
              >
                {h} m
              </text>
            );
          })}

          {showForest && (
            <path
              d={forestPath}
              fill="none"
              stroke="#e5d7be"
              strokeWidth="1.6"
              strokeDasharray="5 4"
              strokeOpacity="0.88"
            />
          )}

          <path d={splinePath} fill="none" stroke="#7ec4a7" strokeWidth="2.4" />

          <line
            x1={markerX}
            y1={padT}
            x2={markerX}
            y2={padT + plotH}
            stroke="rgba(126,196,167,0.38)"
            strokeDasharray="3 3"
          />
          <circle
            cx={markerX}
            cy={markerY}
            r={6}
            fill="#090d0c"
            stroke="#7ec4a7"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      <p
        style={{
          margin: "14px 0 0",
          fontSize: "13px",
          color: "var(--faint)",
          lineHeight: 1.6,
        }}
      >
        {isEn
          ? "Measured statistical results on plot Koto 6b: diameter (Wilcoxon p = 0.707, not discriminative alone) · height (Cohen’s d = −0.71, strong effect). Move the sliders to see how height drives risk while diameter gently modulates it."
          : "Résultats statistiques réels sur Koto 6b : diamètre (Wilcoxon p = 0,707, non discriminant seul) · hauteur (d de Cohen = −0,71, effet marqué). Faites varier les curseurs pour observer pourquoi la hauteur déplace fortement la courbe alors que le diamètre la module doucement."}
      </p>
    </div>
  );
}
