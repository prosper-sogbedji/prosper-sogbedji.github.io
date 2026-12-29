/**
 * src/data/notes.ts
 * --------------------------------------------------------------------------
 * FICHIER À ÉDITER pour ajouter ou modifier des articles du Carnet d'ingénierie.
 * - Passez `featured: true` pour afficher un article sur la page d'accueil.
 * - Chaque article génère automatiquement une page /blog/[slug].
 * --------------------------------------------------------------------------
 */

import type { EngineeringNote } from "./types";

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    slug: "splines-naturelles-vs-foret-aleatoire",
    title: {
      fr: "Pourquoi un modèle parcimonieux bat une forêt aléatoire sur données terrain",
      en: "Why a parsimonious model beats a random forest on field data",
    },
    category: { fr: "Statistique appliquée", en: "Applied statistics" },
    date: { fr: "18 nov. 2026", en: "Nov 18, 2026" },
    isoDate: "2026-11-18",
    readingTime: { fr: "6 min de lecture", en: "6 min read" },
    summary: {
      fr: "Retour d’expérience sur la parcelle Koto 6b (SNB) : comment les tests non paramétriques et les splines naturelles évitent le sur-ajustement silencieux.",
      en: "Field lessons from plot Koto 6b (SNB): how non-parametric tests and natural splines prevent silent overfitting.",
    },
    featured: true,
    sections: [
      {
        heading: {
          fr: "L’illusion du score sur échantillon d’entraînement",
          en: "The illusion of in-sample scores",
        },
        paragraphs: [
          {
            fr: "Lorsque l’on reçoit un inventaire terrain comme celui de la Société Nationale du Bois, le réflexe courant consiste à lancer immédiatement une forêt aléatoire ou un gradient boosting. Sur quelques centaines d’arbres et un événement minoritaire, ces modèles produisent volontiers des courbes d’apprentissage flatteuses tout en mémorisant le bruit local de la parcelle.",
            en: "When handed a field inventory like the one at Société Nationale du Bois, the common instinct is to immediately reach for a random forest or gradient boosting. With a few hundred trees and minority events, those models easily generate flattering training metrics while memorizing local plot noise.",
          },
          {
            fr: "Avant même d’ajuster le premier classifieur, comparer les distributions avec un test de Wilcoxon et mesurer la taille d’effet (d de Cohen) évite de courir après des variables non informatives. Sur Koto 6b, le diamètre seul ne discriminait pas les chutes (p = 0,707), alors que la hauteur affichait un effet net (d = −0,71).",
            en: "Before fitting any classifier, checking group distributions with a Wilcoxon test and effect size (Cohen’s d) prevents chasing uninformative features. On plot Koto 6b, trunk diameter alone did not separate falls (p = 0.707), while height carried a clear signal (d = −0.71).",
          },
        ],
      },
      {
        heading: {
          fr: "La douceur fonctionnelle des splines naturelles",
          en: "Smooth functional behavior with natural splines",
        },
        paragraphs: [
          {
            fr: "Les splines cubiques naturelles conservent une flexibilité locale contrôlée tout en imposant la linéarité aux bornes extrêmes. Résultat : si un agent de terrain observe un arbre légèrement plus haut que la moyenne de l’échantillon, la probabilité estimée évolue de manière monotone et compréhensible au lieu de sauter brutalement d’un palier d’arbre de décision à l’autre.",
            en: "Natural cubic splines keep controlled local flexibility while enforcing linearity at extreme tails. When a field agent measures a tree slightly taller than the sample average, predicted risk moves smoothly instead of jumping across arbitrary decision-tree thresholds.",
          },
        ],
        bullets: [
          {
            fr: "AUC hors échantillon retenue : 0,815 (sensibilité 77 %, spécificité 94 %).",
            en: "Selected out-of-sample AUC: 0.815 (77% sensitivity, 94% specificity).",
          },
          {
            fr: "Interprétabilité immédiate pour appuyer les recommandations de collecte terrain.",
            en: "Immediate interpretability supporting field survey recommendations.",
          },
          {
            fr: "Stabilité accrue face aux petites variations d’échantillonnage entre plis.",
            en: "Greater stability under cross-validation sampling variation.",
          },
        ],
      },
      {
        heading: {
          fr: "Une règle pratique",
          en: "A practical rule of thumb",
        },
        paragraphs: [
          {
            fr: "Tant qu’un modèle interprétable (GLM régularisé, splines naturelles, modèle additif) n’est pas clairement battu hors échantillon par une méthode plus complexe, la complexité supplémentaire représente une dette de maintenance sans contrepartie.",
            en: "Until an interpretable model (regularized GLM, natural splines, additive model) is clearly outperformed out-of-sample by a complex alternative, extra complexity is pure maintenance debt.",
          },
        ],
      },
    ],
  },
  {
    slug: "pipeline-iot-ia-erp-fiable",
    title: {
      fr: "Concevoir un pipeline IoT → IA → ERP observable avec MQTT et WebSockets",
      en: "Designing an observable IoT → AI → ERP pipeline with MQTT & WebSockets",
    },
    category: { fr: "Ingénierie logicielle", en: "Software engineering" },
    date: { fr: "02 nov. 2026", en: "Nov 2, 2026" },
    isoDate: "2026-11-02",
    readingTime: { fr: "8 min de lecture", en: "8 min read" },
    summary: {
      fr: "Découpler l’ingestion, le scoring IA et la persistance ERP pour garder un système temps réel lisible même en cas de coupure réseau.",
      en: "Decoupling ingestion, AI scoring, and ERP persistence to keep real-time systems legible even through network drops.",
    },
    featured: true,
    sections: [
      {
        heading: {
          fr: "Pourquoi tout couplage synchrone finit par casser",
          en: "Why synchronous coupling eventually breaks",
        },
        paragraphs: [
          {
            fr: "Brancher directement un capteur ESP32 sur un appel HTTP bloquant vers un modèle d’IA puis vers un ERP Cloud fonctionne lors d’une démonstration de bureau. Sur site industriel, le moindre pic de latence, redémarrage de worker ou micro-coupure réseau provoque des pertes de mesures et des doublons d’alertes.",
            en: "Connecting an ESP32 sensor directly through blocking HTTP calls into an AI endpoint and Cloud ERP works in a desk demo. On an industrial floor, any latency spike, worker restart, or brief network drop causes lost readings and duplicate alerts.",
          },
        ],
      },
      {
        heading: {
          fr: "Séparer clairement cinq responsabilités",
          en: "Separating five explicit responsibilities",
        },
        paragraphs: [
          {
            fr: "Une architecture robuste découpe le trajet en cinq étages indépendants, chacun journalisé et mesurable séparément :",
            en: "A resilient architecture isolates five independent stages, each logged and measured separately:",
          },
        ],
        bullets: [
          {
            fr: "Capteur (edge) : horodatage UTC, identifiant de lot et tampon circulaire local.",
            en: "Sensor (edge): UTC timestamping, sequence ID, and local ring buffering.",
          },
          {
            fr: "Broker MQTT : transport léger découplé, QoS 1 et topics structurés.",
            en: "MQTT broker: lightweight decoupled transport, QoS 1, and structured topics.",
          },
          {
            fr: "Passerelle WebSockets : diffusion temps réel vers les clients mobiles et web.",
            en: "WebSocket gateway: low-overhead live push to mobile and web clients.",
          },
          {
            fr: "Scoring IA : inférence asynchrone, version de modèle attachée à chaque prédiction.",
            en: "AI scoring: asynchronous inference stamping model version on every prediction.",
          },
          {
            fr: "ERP Cloud (REST) : écritures idempotentes pour qu’une reprise réseau ne crée pas deux tickets.",
            en: "Cloud ERP (REST): idempotent writes so replayed messages never trigger duplicate tickets.",
          },
        ],
        code: `{
  "device_id": "esp32-line-04",
  "seq": 10842,
  "ts": "2026-11-02T09:14:22Z",
  "metrics": { "temp_c": 41.8, "vibration_rms": 0.72 },
  "quality": "nominal"
}`,
        codeCaption: {
          fr: "Exemple de contrat de télémétrie versionné et idempotent (données synthétiques).",
          en: "Sample versioned, idempotent telemetry contract (synthetic payload).",
        },
      },
      {
        heading: {
          fr: "L’observabilité avant l’optimisation",
          en: "Observability before optimization",
        },
        paragraphs: [
          {
            fr: "Pouvoir inspecter en un coup d’œil l’âge de la dernière trame reçue, le taux de rejet de schéma et le temps de réponse de chaque étage rend le système exploitable par toute l’équipe.",
            en: "Exposing last-frame age, schema rejection rate, and per-stage latency at a glance makes the system operable by the entire team.",
          },
        ],
      },
    ],
  },
  {
    slug: "diagnostiquer-exces-de-zeros",
    title: {
      fr: "Diagnostiquer l’excès de zéros avant de choisir un modèle de comptage",
      en: "Diagnosing excess zeros before picking a count model",
    },
    category: { fr: "Biostatistique", en: "Biostatistics" },
    date: { fr: "12 oct. 2026", en: "Oct 12, 2026" },
    isoDate: "2026-10-12",
    readingTime: { fr: "7 min de lecture", en: "7 min read" },
    summary: {
      fr: "De Poisson à Hurdle-NB : distinguer la probabilité de non-occurrence de l’intensité d’un événement grâce à Vuong et DHARMa.",
      en: "From Poisson to Hurdle-NB: separating non-occurrence probability from event intensity with Vuong and DHARMa.",
    },
    featured: false,
    sections: [
      {
        heading: {
          fr: "Deux mécanismes très différents derrière un zéro",
          en: "Two very different mechanisms behind a zero",
        },
        paragraphs: [
          {
            fr: "Dans les données de santé (NMES1988) ou d’arrestations pénales (72,3 % de zéros), observer un zéro ne signifie pas toujours la même chose : une personne peut ne jamais avoir recours à un service (zéro structurel) ou simplement n’avoir connu aucun événement durant la fenêtre observée (zéro d’échantillonnage).",
            en: "In health utilization (NMES1988) or arrest data (72.3% zeros), not all zeros share the same cause: someone may systematically opt out (structural zero) or merely experience no event during the observation window (sampling zero).",
          },
        ],
      },
      {
        heading: {
          fr: "Séquence de vérification recommandée",
          en: "Recommended diagnostic sequence",
        },
        paragraphs: [
          {
            fr: "Un protocole structuré évite de sur-paramétrer un modèle Zero-Inflated lorsque une simple Binomiale Négative suffit déjà :",
            en: "A structured workflow prevents over-parameterizing a Zero-Inflated model when a plain Negative Binomial already fits adequately:",
          },
        ],
        bullets: [
          {
            fr: "Comparer la variance observée à la moyenne et exécuter le test de surdispersion de Cameron-Trivedi.",
            en: "Compare sample variance against the mean and run the Cameron-Trivedi overdispersion test.",
          },
          {
            fr: "Comparer le taux de zéros prédit par Poisson/NB au taux empirique.",
            en: "Check zero counts predicted by Poisson/NB against empirical zeros.",
          },
          {
            fr: "Inspecter les résidus simulés DHARMa et départager les modèles non emboîtés avec Vuong et AIC/BIC.",
            en: "Inspect DHARMa simulated residuals and compare non-nested specifications via Vuong and AIC/BIC.",
          },
        ],
      },
    ],
  },
  {
    slug: "series-temporelles-ar-garch",
    title: {
      fr: "De l’AR au GARCH : stationnarité, pièges et rigueur sur séries réelles",
      en: "From AR to GARCH: stationarity, pitfalls, and rigor on real series",
    },
    category: { fr: "Séries temporelles", en: "Time series" },
    date: { fr: "24 sept. 2026", en: "Sep 24, 2026" },
    isoDate: "2026-09-24",
    readingTime: { fr: "9 min de lecture", en: "9 min read" },
    summary: {
      fr: "Notes issues d’une monographie de 63 pages : croiser ADF et KPSS, modéliser les regroupements de volatilité et valider les résidus.",
      en: "Notes from a 63-page monograph: cross-checking ADF and KPSS, modeling volatility clustering, and validating residuals.",
    },
    featured: false,
    sections: [
      {
        heading: {
          fr: "Ne jamais se fier à un seul test de stationnarité",
          en: "Never rely on a single stationarity test",
        },
        paragraphs: [
          {
            fr: "Les tests ADF et KPSS inversent leurs hypothèses nulles. Les utiliser conjointement permet de distinguer une série clairement stationnaire, une série intégrée nécessitant une différenciation et une zone grise imposant une analyse plus fine de la tendance déterministe.",
            en: "ADF and KPSS reverse their null hypotheses. Running both together separates clearly stationary series, integrated processes needing differencing, and ambiguous zones that warrant closer trend analysis.",
          },
        ],
      },
      {
        heading: {
          fr: "Quand la moyenne est propre mais la variance varie",
          en: "When the mean is clean yet variance shifts",
        },
        paragraphs: [
          {
            fr: "Même après un filtrage ARMA satisfaisant, les résidus au carré peuvent rester fortement autocorrélés : c’est le regroupement de volatilité. Un terme GARCH permet alors de produire des intervalles de prévision réalistes au lieu de sous-estimer le risque dans les périodes agitées.",
            en: "Even after a clean ARMA fit, squared residuals can remain strongly autocorrelated—volatility clustering. Adding a GARCH layer produces realistic prediction intervals instead of underestimating risk during turbulent regimes.",
          },
        ],
      },
    ],
  },
];

export const FEATURED_NOTES = ENGINEERING_NOTES.filter((n) => n.featured);

export function getNoteBySlug(slug: string): EngineeringNote | undefined {
  return ENGINEERING_NOTES.find((n) => n.slug === slug);
}
