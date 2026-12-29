/**
 * src/data/career.ts
 * --------------------------------------------------------------------------
 * FICHIER À ÉDITER pour mettre à jour :
 * - Votre parcours professionnel et académique (accueil + page /about)
 * - Vos distinctions, hackathons et certifications
 * - Vos groupes de compétences techniques
 * --------------------------------------------------------------------------
 */

import type { CareerEntry, DistinctionItem, SkillGroup } from "./types";

export const CAREER_ENTRIES: CareerEntry[] = [
  {
    period: {
      fr: "Depuis sept. 2026",
      en: "Since Sept 2026",
    },
    organization: "BENJEDDOU Tech",
    role: {
      fr: "Ingénieur stagiaire IA, Mobile, IoT & Cloud — modules IA temps réel, flux MQTT/WebSockets/REST connectés à un ERP Cloud.",
      en: "AI, Mobile, IoT & Cloud Engineering Intern — real-time AI modules and MQTT/WebSockets/REST telemetry connected to a Cloud ERP.",
    },
    location: {
      fr: "À distance",
      en: "Remote",
    },
    description: {
      fr: "Conception et intégration d’interfaces mobiles Flutter et de services Python/IA alimentés par la télémétrie industrielle en temps réel.",
      en: "Design and integration of Flutter interfaces and Python/AI services powered by real-time industrial telemetry.",
    },
  },
  {
    period: {
      fr: "Juil. – Août 2026",
      en: "Jul – Aug 2026",
    },
    organization: "Société Nationale du Bois (SNB)",
    role: {
      fr: "Stagiaire Data Analyst — modélisation du risque forestier (parcelle Koto 6b), splines naturelles (AUC = 0,815), rapport reproductible R/Quarto.",
      en: "Data Analyst Intern — forest-risk modeling (Koto 6b plot), natural splines (AUC = 0.815), reproducible R/Quarto reporting.",
    },
    location: {
      fr: "Cotonou, Bénin",
      en: "Cotonou, Benin",
    },
    description: {
      fr: "Audit qualité d’un inventaire dendrométrique multi-parcelles, inférence non paramétrique (Wilcoxon, d de Cohen) et recommandations opérationnelles pour la collecte terrain.",
      en: "Data quality audit across a multi-plot dendrometric inventory, non-parametric inference (Wilcoxon, Cohen’s d), and field collection recommendations.",
    },
  },
  {
    period: {
      fr: "Depuis 2024",
      en: "Since 2024",
    },
    organization: "Laboratoire LSIMA · ClimAdapt-Agri",
    role: {
      fr: "Analyste Data — harmonisation de plus de 15 000 observations géospatiales/météo et prévision XGBoost des rendements agricoles.",
      en: "Data Analyst — harmonization of 15,000+ geospatial & weather observations and XGBoost crop-yield forecasting.",
    },
    location: {
      fr: "ENSGMM / UNSTIM",
      en: "ENSGMM / UNSTIM",
    },
    description: {
      fr: "Nettoyage et structuration des séries agro-climatiques avec Python et QGIS pour évaluer les impacts climatiques sur l’agriculture locale.",
      en: "Cleaning and structuring agro-climatic datasets using Python and QGIS to assess climate impacts on local agriculture.",
    },
  },
  {
    period: {
      fr: "Depuis 2024",
      en: "Since 2024",
    },
    organization: "INSPEI / UNSTIM",
    role: {
      fr: "Assistant d’enseignement en mathématiques (CPGE) — corrigés LaTeX/Beamer, encadrement méthodologique et critique d’exposés.",
      en: "Mathematics Teaching Assistant (CPGE) — LaTeX/Beamer problem sets, exam solutions, and student presentation reviews.",
    },
    location: {
      fr: "Abomey, Bénin",
      en: "Abomey, Benin",
    },
    description: {
      fr: "Accompagnement des étudiants de classes préparatoires en analyse, algèbre et probabilités en parallèle du cycle ingénieur.",
      en: "Mentoring preparatory-class students in analysis, algebra, and probability alongside the engineering degree.",
    },
  },
  {
    period: {
      fr: "2023 – 2025",
      en: "2023 – 2025",
    },
    organization: "WINNER TECH & Freelance",
    role: {
      fr: "Développeur mobile (Flutter) — conception et mise en production de FrikPay (Google Play Store) et RentIt (lead dev, équipe de 5).",
      en: "Mobile Developer (Flutter) — shipped FrikPay (Google Play Store) and RentIt (lead developer in a 5-person team).",
    },
    location: {
      fr: "Cotonou, Bénin",
      en: "Cotonou, Benin",
    },
    description: {
      fr: "Architecture d’applications mobiles complètes, gestion d’état, intégration d’API et publication en production.",
      en: "End-to-end mobile architecture, state management, API integration, and production store releases.",
    },
  },
  {
    period: {
      fr: "Diplôme prévu en 2027",
      en: "Expected graduation 2027",
    },
    organization: "ENSGMM · UNSTIM Abomey",
    role: {
      fr: "Ingénieur en Génie Mathématique et Modélisation — spécialité Modélisation aléatoire, statistique et finance (stage de fin d’études 2027).",
      en: "M.Eng. in Mathematical Engineering & Modeling — Stochastic Modeling, Statistics & Finance (final internship 2027).",
    },
    location: {
      fr: "Abomey, Bénin",
      en: "Abomey, Benin",
    },
    description: {
      fr: "Cycle ingénieur (grade Master, parcours intégré 5 ans). Cours clés : GLM et modèles de comptage, survie, panel, variables instrumentales, séries temporelles (AR–GARCH), Monte-Carlo, optimisation et géostatistique.",
      en: "Five-year integrated Master’s-level engineering track. Core topics: GLMs, count models, survival analysis, panel data, instrumental variables, time series (AR–GARCH), Monte Carlo, optimization, and geostatistics.",
    },
    highlight: true,
    isEducation: true,
  },
  {
    period: {
      fr: "2022 – 2024",
      en: "2022 – 2024",
    },
    organization: "INSPEI · UNSTIM Abomey",
    role: {
      fr: "CPGE Mathématiques, Physique & Informatique — Major de promotion (1er / Valedictorian).",
      en: "CPGE Mathematics, Physics & Computer Science — Valedictorian (1st in class).",
    },
    location: {
      fr: "Abomey, Bénin",
      en: "Abomey, Benin",
    },
    description: {
      fr: "Deux années intensives de classes préparatoires scientifiques aux études d’ingénieur.",
      en: "Two intensive preparatory years in mathematics, physics, and computer science.",
    },
    isEducation: true,
  },
];

export const DISTINCTIONS: DistinctionItem[] = [
  {
    year: "2026",
    title: {
      fr: "1er du Bénin — FlutterFire Summer Camp",
      en: "1st in Benin — FlutterFire Summer Camp",
    },
    issuer: "NextFlutter (Google Developer Experts)",
    detail: {
      fr: "Classé premier béninois parmi 229 candidats sélectionnés sur le continent africain (juil.–oct. 2026, certifié le 23 oct. 2026).",
      en: "Ranked first in Benin among 229 selected candidates across Africa (Jul–Oct 2026, certified Oct 23, 2026).",
    },
  },
  {
    year: "2026",
    title: {
      fr: "3e place continentale — Hackathon Flufithon",
      en: "3rd place continental — Flufithon Hackathon",
    },
    issuer: "Flufithon Africa",
    detail: {
      fr: "Score de 84,4 % sur 21 projets avec VitalLink, plateforme d’urgence médicale et de don de sang (rôle Lead Tech).",
      en: "Scored 84.4% across 21 competing teams with VitalLink, an emergency care & blood-donation platform (Lead Tech).",
    },
  },
  {
    year: "2026",
    title: {
      fr: "Certification Deep Learning & Vision par ordinateur (16/20)",
      en: "Deep Learning & Computer Vision Certification (16/20)",
    },
    issuer: "AfriAI Solutions",
    detail: {
      fr: "Projet final YOLOv8 sur détection vidéo avec calibration de seuils et analyse quantitative d’erreurs (sept. 2026).",
      en: "Final YOLOv8 video detection project featuring threshold calibration and quantitative error analysis (Sept 2026).",
    },
  },
  {
    year: "2025",
    title: {
      fr: "Compétition nationale Data Science (CANSD)",
      en: "National Data Science Competition (CANSD)",
    },
    issuer: "Data Afrique Hub",
    detail: {
      fr: "Qualification et participation à la phase nationale avec l’équipe AST Bénin (oct.–nov. 2025).",
      en: "Competed in the national stage with team AST Bénin (Oct–Nov 2025).",
    },
  },
  {
    year: "2024",
    title: {
      fr: "Major de promotion — CPGE MPI",
      en: "Valedictorian — CPGE MPI",
    },
    issuer: "INSPEI / UNSTIM Abomey",
    detail: {
      fr: "1er de promotion à l’issue du cycle préparatoire Mathématiques, Physique et Informatique (2022–2024).",
      en: "Ranked 1st overall at the completion of the preparatory track in Mathematics, Physics & Computer Science (2022–2024).",
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "software-iot",
    title: {
      fr: "Ingénierie logicielle & IoT",
      en: "Software Engineering & IoT",
    },
    description: {
      fr: "Conception d’applications mobiles, d’API et de flux temps réel résilients.",
      en: "Building mobile products, APIs, and resilient real-time telemetry streams.",
    },
    items: [
      "Python",
      "TypeScript",
      "Flutter / Dart",
      "Firebase",
      "API REST",
      "MQTT",
      "WebSockets",
      "ESP32",
      "ERP Cloud",
      "Docker",
    ],
  },
  {
    id: "ai-ml",
    title: {
      fr: "IA, Machine Learning & Vision",
      en: "AI, Machine Learning & Vision",
    },
    description: {
      fr: "Apprentissage supervisé, réseaux profonds et calibration rigoureuse.",
      en: "Supervised learning, deep neural networks, and careful threshold calibration.",
    },
    items: [
      "scikit-learn",
      "XGBoost",
      "Random Forest",
      "Lasso / Ridge",
      "PyTorch",
      "TensorFlow",
      "YOLOv8",
      "ACP & Clustering",
      "Validation croisée",
    ],
  },
  {
    id: "stats-modeling",
    title: {
      fr: "Statistique & modélisation",
      en: "Statistics & Modeling",
    },
    description: {
      fr: "Inférence probabiliste, diagnostics de résidus et séries temporelles.",
      en: "Probabilistic inference, residual diagnostics, and time-series modeling.",
    },
    items: [
      "GLM & Comptage (ZIP / ZINB / Hurdle)",
      "Splines naturelles",
      "Analyse de survie",
      "Variables instrumentales",
      "Données de panel",
      "AR–SARIMAX · VAR/VECM · GARCH",
      "Géostatistique (geoR)",
      "Simulation de Monte-Carlo",
      "DHARMa · Vuong · Box-Tidwell · VIF",
    ],
  },
  {
    id: "data-tools",
    title: {
      fr: "Data, simulation & reproductibilité",
      en: "Data, Simulation & Reproducibility",
    },
    description: {
      fr: "Chaînes d’analyse reproductibles, documentation scientifique et graphes.",
      en: "Reproducible analysis pipelines, scientific writing, and graph simulation.",
    },
    items: [
      "R (glmmTMB, emmeans, geoR)",
      "pandas / NumPy / SciPy",
      "statsmodels",
      "SimPy & NetworkX",
      "Streamlit",
      "SQL",
      "QGIS",
      "Git / GitHub",
      "Quarto · LaTeX · Beamer",
    ],
  },
];
