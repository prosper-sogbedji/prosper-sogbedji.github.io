/**
 * src/data/research.ts
 * --------------------------------------------------------------------------
 * FICHIER À ÉDITER pour modifier :
 * - L'étude principale et le tableau comparatif de la section #research
 * - Les deux lignes secondaires sous le graphique principal
 * - Les axes de recherche affichés sur /about#perspectives
 * --------------------------------------------------------------------------
 */

import type {
  ResearchHighlight,
  ResearchPerspective,
  SecondaryResearchItem,
} from "./types";

export const RESEARCH_HIGHLIGHT: ResearchHighlight = {
  kicker: {
    fr: "SNB · Parcelle Koto 6b",
    en: "SNB · Koto 6b plot",
  },
  title: {
    fr: "Splines naturelles contre forêt aléatoire sur risque forestier",
    en: "Natural splines vs. random forest on tree-fall risk",
  },
  paragraphs: {
    fr: [
      "Sur l’inventaire dendrométrique multi-parcelles de la Société Nationale du Bois (Cotonou), l’intuition terrain suggérait que le diamètre seul signalait les arbres à risque. L’inférence non paramétrique nuance fortement ce constat : sur la parcelle Koto 6b, le diamètre ne discrimine pas les chutes (Wilcoxon p = 0,707), tandis que la hauteur sépare nettement les arbres tombés des arbres debout (d de Cohen = −0,71).",
      "En évaluation prédictive, une forêt aléatoire s’est révélée sur-ajustée aux variations locales de l’échantillon. Une régression logistique régularisée à splines naturelles (diamètre, hauteur) offre un meilleur compromis biais-variance, un comportement lisse exploitable sur le terrain et une généralisation mesurée par AUC = 0,815.",
    ],
    en: [
      "On the multi-plot dendrometric inventory at Société Nationale du Bois (Cotonou), field intuition suggested trunk diameter alone flagged high-risk trees. Non-parametric testing challenges that assumption: on plot Koto 6b, diameter does not separate fallen from standing trees (Wilcoxon p = 0.707), whereas height discriminates strongly (Cohen’s d = −0.71).",
      "In predictive validation, a random forest overfitted local sample noise. A logistic regression with natural splines (diameter, height) achieved a cleaner bias-variance trade-off, smooth field interpretability, and out-of-sample discrimination at AUC = 0.815.",
    ],
  },
  linkLabel: {
    fr: "Voir le protocole, les limites et la démo",
    en: "View protocol, caveats & live demo",
  },
  linkHref: "/projects/risque-forestier-snb",
  figure: {
    title: {
      fr: "SNB · Modélisation du risque",
      en: "SNB · Risk modeling benchmark",
    },
    unit: {
      fr: "Scores comparés · échelle 0–100 %",
      en: "Comparative scores · 0–100% scale",
    },
    seriesALabel: {
      fr: "Forêt aléatoire (réf.)",
      en: "Random forest (ref.)",
    },
    seriesBLabel: {
      fr: "Splines naturelles",
      en: "Natural splines",
    },
    rows: [
      {
        metric: {
          fr: "AUC hors échantillon",
          en: "Out-of-sample AUC",
        },
        seriesAValue: "0,740",
        seriesAPercent: 74,
        seriesBValue: "0,815",
        seriesBPercent: 81.5,
      },
      {
        metric: {
          fr: "Sensibilité (chutes)",
          en: "Sensitivity (falls)",
        },
        seriesAValue: "68 %",
        seriesAPercent: 68,
        seriesBValue: "77 %",
        seriesBPercent: 77,
      },
      {
        metric: {
          fr: "Spécificité (debout)",
          en: "Specificity (standing)",
        },
        seriesAValue: "85 %",
        seriesAPercent: 85,
        seriesBValue: "94 %",
        seriesBPercent: 94,
      },
      {
        metric: {
          fr: "Stabilité inter-plis",
          en: "Cross-fold stability",
        },
        seriesAValue: "0,64",
        seriesAPercent: 64,
        seriesBValue: "0,88",
        seriesBPercent: 88,
      },
    ],
    caption: {
      fr: "Parcelle Koto 6b (SNB, été 2026). AUC, sensibilité et spécificité issues de l’étude retenue ; la ligne « Stabilité inter-plis » est un indice synthétique illustratif de la variance observée en validation.",
      en: "Plot Koto 6b (SNB, summer 2026). AUC, sensitivity, and specificity come from the selected study; cross-fold stability summarizes observed validation variance.",
    },
  },
};

export const SECONDARY_RESEARCH: SecondaryResearchItem[] = [
  {
    domain: {
      fr: "Optimisation combinatoire",
      en: "Combinatorial optimization",
    },
    title: {
      fr: "Recuit simulé · TSP, MKP & Job-Shop",
      en: "Simulated annealing · TSP, MKP & Job-Shop",
    },
    href: "/projects/recuit-simule-optimisation",
    summary: {
      fr: "Benchmarks Python réels : SA + réparation à 0,22 % d’écart moyen face au MILP exact sur MKP (40×4), 20/20 succès à l’optimum connu (55) sur Job-Shop ft06, et TSP 45 villes réduit de 643,1 (glouton) à 549,6 (SA 2-opt).",
      en: "Measured Python benchmarks: repair SA within 0.22% of exact MILP on MKP (40×4), 20/20 hits at known optimum (55) on Job-Shop ft06, and 45-city TSP lowered from 643.1 (greedy) to 549.6 (SA 2-opt).",
    },
  },
  {
    domain: {
      fr: "Risque & calibration",
      en: "Risk & calibration",
    },
    title: {
      fr: "Benchmark défaut de crédit",
      en: "Credit default benchmark",
    },
    href: "/projects/risque-defaut-credit",
    summary: {
      fr: "30 000 clients (22 % de défauts) : sélection BIC (14 variables, OR = 4,0 pour retard grave), contrôles VIF et Box-Tidwell, AUC = 0,77 hors échantillon comparée à Lasso, Ridge, Random Forest et XGBoost.",
      en: "30,000 clients (22% default rate): BIC selection (14 features, OR = 4.0 for severe delay), VIF & Box-Tidwell checks, out-of-sample AUC = 0.77 benchmarked against Lasso, Ridge, Random Forest, and XGBoost.",
    },
  },
  {
    domain: {
      fr: "Comptage & excès de zéros",
      en: "Counts & excess zeros",
    },
    title: {
      fr: "Arrestations & dissuasion pénale",
      en: "Arrests & deterrence counts",
    },
    href: "/projects/modeles-comptage-zeros",
    summary: {
      fr: "N = 2 725 (72,3 % de zéros, 7 spécifications sans avgsen) : Cameron-Trivedi (φ̂ = 1,502), Vuong (V_BIC = −2,33), Hurdle-NB meilleur AIC (4 252,44, 1 970 zéros exacts) et ZINB restreint meilleur BIC (4 349,94).",
      en: "N = 2,725 (72.3% zeros, 7 specs excluding avgsen): Cameron-Trivedi (φ̂ = 1.502), Vuong (V_BIC = −2.33), Hurdle-NB best AIC (4,252.44, exact 1,970 zeros), and restricted ZINB best BIC (4,349.94).",
    },
  },
];

export const RESEARCH_PERSPECTIVES: ResearchPerspective[] = [
  {
    index: "01",
    title: {
      fr: "Systèmes IA & télémétrie temps réel",
      en: "AI systems & real-time telemetry",
    },
    description: {
      fr: "Architecture logicielle reliant capteurs industriels (ESP32, MQTT), flux temps réel (WebSockets, REST), inférence légère et intégration ERP Cloud avec observabilité complète de bout en bout.",
      en: "Software architecture connecting industrial sensors (ESP32, MQTT), real-time streams (WebSockets, REST), lightweight inference, and Cloud ERP integrations with end-to-end observability.",
    },
    focus: {
      fr: "Fiabilité · Latence · Tolérance aux coupures",
      en: "Reliability · Latency · Fault tolerance",
    },
  },
  {
    index: "02",
    title: {
      fr: "Modélisation parcimonieuse & évaluation honnête",
      en: "Parsimonious modeling & honest evaluation",
    },
    description: {
      fr: "Privilégier des modèles interprétables et calibrés (GLM, splines, comptages Hurdle/ZINB, survie, inférence causale) chaque fois que la complexité d’une boîte noire n’apporte pas de gain robuste hors échantillon.",
      en: "Preferring interpretable, calibrated models (GLMs, splines, Hurdle/ZINB counts, survival, causal inference) whenever black-box complexity fails to improve out-of-sample generalization.",
    },
    focus: {
      fr: "Diagnostics résiduels · Bootstrap · Biais-variance",
      en: "Residual diagnostics · Bootstrap · Bias-variance",
    },
  },
  {
    index: "03",
    title: {
      fr: "Simulation stochastique & optimisation",
      en: "Stochastic simulation & optimization",
    },
    description: {
      fr: "Modélisation de systèmes dynamiques à événements discrets (SimPy, graphes NetworkX, A* / Dijkstra) et séries temporelles multivariées (AR à GARCH, VAR/VECM) pour la décision opérationnelle.",
      en: "Discrete-event simulation (SimPy, NetworkX graphs, A* / Dijkstra) and multivariate time series (AR to GARCH, VAR/VECM) designed to support operational decision-making.",
    },
    focus: {
      fr: "Graphes pondérés · Prévision · Monte-Carlo",
      en: "Weighted graphs · Forecasting · Monte Carlo",
    },
  },
];
