/**
 * src/data/projects.ts
 * --------------------------------------------------------------------------
 * FICHIER À ÉDITER pour ajouter, réorganiser ou modifier vos projets.
 * - Passez `featured: true` pour afficher un projet sur la page d'accueil.
 * - Ajoutez `demoId` ("iot-pipeline" | "smart-parking" | "forest-risk")
 *   pour embarquer une démonstration interactive dans la page du projet.
 * - Chaque projet génère automatiquement une route /projects/[slug].
 * --------------------------------------------------------------------------
 */

import type { ProjectCategoryMeta, ProjectItem } from "./types";

export const PROJECT_CATEGORIES: ProjectCategoryMeta[] = [
  {
    id: "software-ai",
    title: {
      fr: "Logiciel, IA & Systèmes temps réel",
      en: "Software, AI & Real-time Systems",
    },
    description: {
      fr: "Architectures logicielles, télémétrie IoT, vision par ordinateur et simulation stochastique.",
      en: "Software architectures, IoT telemetry, computer vision, and stochastic simulation.",
    },
  },
  {
    id: "data-science",
    title: {
      fr: "Data Science & Modélisation statistique",
      en: "Data Science & Statistical Modeling",
    },
    description: {
      fr: "Études appliquées, inférence causale, risque, comptage et séries temporelles reproductibles.",
      en: "Applied studies, causal inference, risk modeling, count processes, and reproducible time series.",
    },
  },
  {
    id: "mobile-products",
    title: {
      fr: "Applications mobiles & Produits",
      en: "Mobile Applications & Products",
    },
    description: {
      fr: "Produits conçus, livrés en équipe et publiés en production sur mobile.",
      en: "Products designed, built in teams, and shipped to production on mobile.",
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "benjeddou-iot-ia-erp",
    title: {
      fr: "BENJEDDOU Tech · Télémétrie IoT, IA & ERP Cloud",
      en: "BENJEDDOU Tech · IoT Telemetry, AI & Cloud ERP",
    },
    category: "software-ai",
    categoryLabel: { fr: "Logiciel & IA", en: "Software & AI" },
    year: "2026",
    context: {
      fr: "Stage ingénieur · À distance",
      en: "Engineering internship · Remote",
    },
    summary: {
      fr: "Modules d’IA et interfaces connectées en temps réel à un ERP Cloud via MQTT, WebSockets et REST sur des flux industriels.",
      en: "Real-time AI modules and interfaces linked to a Cloud ERP via MQTT, WebSockets, and REST over industrial sensor streams.",
    },
    stack: ["Python", "Flutter", "MQTT", "WebSockets", "REST", "ERP Cloud"],
    featured: true,
    demoId: "iot-pipeline",
    caseStudy: {
      role: {
        fr: "Ingénieur stagiaire IA, Mobile, IoT & Cloud",
        en: "AI, Mobile, IoT & Cloud Engineering Intern",
      },
      status: {
        fr: "En cours (depuis sept. 2026)",
        en: "Ongoing (since Sept 2026)",
      },
      overview: [
        {
          fr: "Dans un contexte industriel connecté, la valeur d’un modèle d’intelligence artificielle dépend autant de la fiabilité du pipeline de collecte que de l’algorithme de scoring. Ce stage porte sur l’intégration complète entre les capteurs de terrain, la couche de transport asynchrone, les services Python/IA et l’ERP Cloud.",
          en: "In connected industrial settings, an AI model is only as useful as the telemetry pipeline feeding it. This internship bridges field sensors, asynchronous transport layers, Python/AI services, and a Cloud ERP platform.",
        },
        {
          fr: "Les flux issus des capteurs sont normalisés avant leur exposition en WebSockets vers les interfaces de supervision mobiles et web, tandis que des appels REST synchronisent les décisions opérationnelles dans l’ERP.",
          en: "Incoming sensor feeds are validated and normalized before streaming over WebSockets to mobile and web supervision interfaces, while REST calls reconcile operational decisions inside the ERP.",
        },
      ],
      architectureOrProtocol: {
        title: {
          fr: "Architecture de flux temps réel",
          en: "Real-time stream architecture",
        },
        paragraphs: [
          {
            fr: "La séparation stricte entre l’ingestion (MQTT QoS 1), la diffusion (WebSockets), l’inférence (Python) et la persistance métier (ERP Cloud) évite qu’un ralentissement analytique ne bloque la réception de la télémétrie.",
            en: "Decoupling ingestion (MQTT QoS 1), fan-out (WebSockets), inference (Python), and business state (Cloud ERP) ensures analytical delays never stall incoming telemetry.",
          },
        ],
        bullets: [
          {
            fr: "Collecte multi-capteurs sur broker MQTT avec horodatage et schéma JSON strict.",
            en: "Multi-sensor ingestion over an MQTT broker with timestamps and strict JSON schemas.",
          },
          {
            fr: "Diffusion bidirectionnelle WebSockets pour rafraîchir les écrans Flutter sans polling agressif.",
            en: "Bidirectional WebSocket fan-out powering Flutter monitoring screens without wasteful polling.",
          },
          {
            fr: "Scoring IA découplé pour détecter les dérives et anomalies avant escalade vers l’ERP.",
            en: "Decoupled AI scoring to flag sensor drift and operational anomalies prior to ERP escalation.",
          },
        ],
      },
      results: {
        title: { fr: "Points de fonctionnement visés", en: "Key operational highlights" },
        metrics: [
          {
            label: { fr: "Protocoles intégrés", en: "Integrated protocols" },
            value: "3",
            detail: { fr: "MQTT · WebSockets · REST", en: "MQTT · WebSockets · REST" },
          },
          {
            label: { fr: "Couches bout-en-bout", en: "End-to-end layers" },
            value: "5",
            detail: { fr: "Capteur → Broker → Stream → IA → ERP", en: "Sensor → Broker → Stream → AI → ERP" },
          },
          {
            label: { fr: "Synchronisation ERP", en: "ERP sync model" },
            value: { fr: "Événementiel", en: "Event-driven" },
            detail: { fr: "Alertes qualifiées & reprise", en: "Qualified alerts & recovery" },
          },
        ],
        analysis: [
          {
            fr: "La démonstration interactive ci-dessous illustre le cheminement d’une trame de télémétrie à travers les 5 étapes selon 4 scénarios (nominal, anomalie thermique, coupure réseau et dérive capteur). Les latences et charges utiles présentées dans le simulateur sont des exemples pédagogiques illustrant l’architecture réelle.",
            en: "The interactive demo below traces a telemetry frame through all 5 stages across 4 scenarios (nominal, thermal anomaly, network drop, and sensor drift). Latencies and payloads in the simulator are illustrative examples reflecting the actual architecture.",
          },
        ],
      },
      limitations: {
        title: { fr: "Contraintes & confidentialité", en: "Constraints & confidentiality" },
        items: [
          {
            fr: "Les métriques internes de production et schémas ERP propriétaires ne sont pas publiés ; la démo utilise des données synthétiques fidèles à l’architecture.",
            en: "Proprietary ERP schemas and internal production metrics remain confidential; the interactive demo uses synthetic data faithful to the architecture.",
          },
          {
            fr: "En environnement réseau intermittent, la qualité de détection repose sur le tamponnage local côté capteur et l’idempotence côté ERP.",
            en: "Under intermittent connectivity, detection reliability depends on edge buffering and idempotent ERP writes.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Rendre observables les états intermédiaires d’un pipeline IA réduit drastiquement le temps de diagnostic lors d’incidents.",
            en: "Making intermediate AI pipeline states observable sharply cuts incident triage time.",
          },
          {
            fr: "Un contrat de données explicite entre l’IoT, l’IA et le mobile évite les régressions silencieuses.",
            en: "Explicit data contracts across IoT, AI, and mobile prevent silent regressions.",
          },
        ],
      },
    },
  },
  {
    slug: "simulateur-stationnement-stochastique",
    title: {
      fr: "Simulateur stochastique de stationnement intelligent",
      en: "Stochastic Smart-Parking Simulator",
    },
    category: "software-ai",
    categoryLabel: { fr: "Logiciel & IA", en: "Software & AI" },
    year: "2026",
    context: {
      fr: "Simulation & IoT · Python / ESP32",
      en: "Simulation & IoT · Python / ESP32",
    },
    summary: {
      fr: "Simulation à événements discrets et allocation optimale sur graphe (A*, Dijkstra), couplée à des capteurs ESP32/MQTT et un dashboard Streamlit.",
      en: "Discrete-event simulation and optimal graph allocation (A*, Dijkstra), paired with ESP32/MQTT sensors and a real-time Streamlit dashboard.",
    },
    stack: ["Python", "SimPy", "NetworkX", "NumPy", "SciPy", "Streamlit", "ESP32", "MQTT"],
    featured: true,
    demoId: "smart-parking",
    caseStudy: {
      role: {
        fr: "Conception mathématique, simulation & intégration IoT",
        en: "Mathematical modeling, simulation & IoT integration",
      },
      status: {
        fr: "Prototype fonctionnel",
        en: "Working prototype",
      },
      overview: [
        {
          fr: "Trouver une place dans un parking congestionné est un problème dynamique couplant files d’attente aléatoires et routage sur graphe. Ce projet modélise les arrivées de véhicules, les durées de stationnement et l’allocation de zones à l’aide de SimPy et NetworkX.",
          en: "Guiding vehicles through a congested parking network combines stochastic queueing and dynamic graph routing. This project models vehicle arrivals, dwell times, and zone allocation with SimPy and NetworkX.",
        },
        {
          fr: "Le simulateur logiciel est relié à une remontée d’état réelle via ESP32 et MQTT, permettant de visualiser l’occupation et les recommandations d’itinéraire en direct dans Streamlit.",
          en: "The software simulator links with ESP32/MQTT state updates to display occupancy and live routing recommendations inside a Streamlit dashboard.",
        },
      ],
      architectureOrProtocol: {
        title: {
          fr: "Modèle de graphe & routage dynamique",
          en: "Graph model & dynamic routing",
        },
        paragraphs: [
          {
            fr: "Chaque zone est représentée comme un nœud doté d’une capacité finie et d’un taux d’occupation instantané. Les arêtes encodent la distance et la pénalité de congestion pour comparer trois stratégies d’affectation.",
            en: "Each zone is modeled as a finite-capacity node with real-time occupancy. Edges encode travel distance and congestion penalties to compare three routing strategies.",
          },
        ],
        bullets: [
          {
            fr: "Glouton (plus proche) : choisit la zone libre géographiquement la plus proche, sans anticiper la saturation.",
            en: "Greedy (nearest): selects the closest free zone without accounting for downstream congestion.",
          },
          {
            fr: "Dijkstra (distance pondérée) : minimise le temps de parcours sur le réseau statique.",
            en: "Dijkstra (weighted distance): minimizes travel time on the current weighted network.",
          },
          {
            fr: "A* (coût composite) : combine heuristique de distance, probabilité de saturation et coût de détour.",
            en: "A* (composite cost): combines distance heuristics, saturation risk, and detour penalties.",
          },
        ],
      },
      results: {
        title: { fr: "Propriétés du système simulé", en: "Simulated system properties" },
        metrics: [
          {
            label: { fr: "Algorithmes comparés", en: "Algorithms compared" },
            value: "3",
            detail: { fr: "A* · Dijkstra · Glouton", en: "A* · Dijkstra · Greedy" },
          },
          {
            label: { fr: "Couplage matériel", en: "Hardware coupling" },
            value: "ESP32",
            detail: { fr: "Télémétrie MQTT en direct", en: "Live MQTT telemetry" },
          },
          {
            label: { fr: "Moteur stochastique", en: "Stochastic engine" },
            value: "SimPy",
            detail: { fr: "Événements discrets & NetworkX", en: "Discrete-event & NetworkX" },
          },
        ],
        analysis: [
          {
            fr: "Testez le simulateur interactif ci-dessous en faisant varier le taux d’arrivée λ (véhicules/heure) et l’algorithme de routage : lorsque la charge dépasse 80 véh/h, l’heuristique composite A* équilibre mieux la charge entre zones périphériques et centrales que la règle gloutonne.",
            en: "Use the interactive simulator below to adjust arrival rate λ (vehicles/hour) and routing strategy: above 80 veh/h, the composite A* heuristic balances demand across outer and inner zones better than greedy nearest-slot assignment.",
          },
        ],
      },
      limitations: {
        title: { fr: "Hypothèses & limites du démonstrateur", en: "Model assumptions & limitations" },
        items: [
          {
            fr: "La démo web repose sur un modèle analytique simplifié (6 zones, taux d’arrivée stationnaire λ) fidèle aux équations du prototype Python, sans dépendre d’un backend serveur.",
            en: "The web demo runs a simplified analytical model (6 zones, stationary arrival rate λ) faithful to the Python prototype without requiring a live backend.",
          },
          {
            fr: "En déploiement réel, les arrivées suivent un processus de Poisson non homogène avec pics horaires et non-respect occasionnel de la recommandation par le conducteur.",
            en: "In real deployments, arrivals follow a non-homogeneous Poisson process with rush-hour peaks and occasional driver deviation from assigned routes.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "La simulation à événements discrets permet de stresser une heuristique avant tout déploiement matériel coûteux.",
            en: "Discrete-event simulation stress-tests routing heuristics before expensive hardware rollouts.",
          },
          {
            fr: "Optimiser la distance seule aggrave l’engorgement local en forte charge.",
            en: "Minimizing distance alone exacerbates local bottlenecks at high demand.",
          },
        ],
      },
    },
  },
  {
    slug: "risque-forestier-snb",
    title: {
      fr: "Modélisation du risque forestier · SNB Koto 6b",
      en: "Forest Risk Modeling · SNB Koto 6b",
    },
    category: "data-science",
    categoryLabel: { fr: "Data & Statistique", en: "Data & Statistics" },
    year: "2026",
    context: {
      fr: "Stage Data Analyst · SNB / SONAB",
      en: "Data Analyst internship · SNB / SONAB",
    },
    summary: {
      fr: "Audit dendrométrique multi-parcelles, inférence non paramétrique (Wilcoxon, d de Cohen) et régression logistique à splines naturelles (AUC = 0,815).",
      en: "Multi-plot dendrometric audit, non-parametric inference (Wilcoxon, Cohen’s d), and natural-spline logistic regression (AUC = 0.815).",
    },
    stack: ["R", "Quarto", "LaTeX", "Splines naturelles", "GPS / terrain"],
    featured: true,
    demoId: "forest-risk",
    caseStudy: {
      role: {
        fr: "Stagiaire Data Analyst (encadrant : Cap. Daniel SOUNOU)",
        en: "Data Analyst Intern (supervisor: Capt. Daniel SOUNOU)",
      },
      status: {
        fr: "Livré & rapporté (juil.–août 2026)",
        en: "Delivered & reported (Jul–Aug 2026)",
      },
      overview: [
        {
          fr: "Réalisée à la Société Nationale du Bois (Cotonou), cette étude analyse un inventaire dendrométrique multi-parcelles mêlant mesures de diamètre, de hauteur et relevés GPS afin d’identifier les facteurs associés à la chute d’arbres sur la parcelle Koto 6b.",
          en: "Conducted at Société Nationale du Bois (Cotonou), this study analyzes a multi-plot dendrometric inventory combining diameter, height, and GPS readings to identify factors associated with tree falls on plot Koto 6b.",
        },
        {
          fr: "L’objectif n’était pas de maximiser une métrique brute à tout prix, mais de livrer un score interprétable, stable et directement utilisable dans le protocole de collecte terrain.",
          en: "The goal was not to chase a raw black-box score, but to deliver an interpretable, stable risk indicator usable directly in field survey protocols.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Protocole statistique", en: "Statistical protocol" },
        paragraphs: [
          {
            fr: "Avant toute modélisation prédictive, les relevés terrain ont fait l’objet d’un contrôle qualité rigoureux (doublons, unités hétérogènes, cohérence spatiale GPS) suivi de tests comparatifs non paramétriques.",
            en: "Before predictive modeling, field records underwent thorough quality auditing (duplicates, unit normalization, GPS spatial consistency) followed by non-parametric group comparisons.",
          },
        ],
        bullets: [
          {
            fr: "Test de Wilcoxon et taille d’effet (d de Cohen) pour séparer les variables réellement discriminantes.",
            en: "Wilcoxon rank-sum tests and Cohen’s d effect sizes to isolate genuinely discriminative predictors.",
          },
          {
            fr: "Comparaison contrôlée entre forêt aléatoire et régression logistique à splines naturelles (diamètre, hauteur).",
            en: "Controlled comparison between a random forest and natural-spline logistic regression (diameter, height).",
          },
          {
            fr: "Rédaction d’un rapport entièrement reproductible sous R et Quarto/LaTeX.",
            en: "Fully reproducible report authored in R and Quarto/LaTeX.",
          },
        ],
      },
      results: {
        title: { fr: "Résultats mesurés sur Koto 6b", en: "Measured results on Koto 6b" },
        metrics: [
          {
            label: { fr: "AUC (splines naturelles)", en: "AUC (natural splines)" },
            value: "0,815",
            detail: { fr: "Retenu face à Random Forest", en: "Selected over Random Forest" },
          },
          {
            label: { fr: "Sensibilité / Spécificité", en: "Sensitivity / Specificity" },
            value: "77 % / 94 %",
            detail: { fr: "Compromis opérationnel retenu", en: "Selected operational trade-off" },
          },
          {
            label: { fr: "Diamètre (Wilcoxon)", en: "Diameter (Wilcoxon)" },
            value: "p = 0,707",
            detail: { fr: "Non discriminant seul", en: "Not discriminative alone" },
          },
          {
            label: { fr: "Hauteur (d de Cohen)", en: "Height (Cohen’s d)" },
            value: "−0,71",
            detail: { fr: "Effet net et significatif", en: "Strong negative effect size" },
          },
        ],
        analysis: [
          {
            fr: "La forêt aléatoire s’est révélée sur-ajustée au faible nombre de chutes locales, produisant une frontière de décision erratique. Les splines naturelles capturent la courbure utile de la hauteur et de son interaction avec le diamètre sans mémoriser le bruit de la parcelle.",
            en: "The random forest overfitted sparse local fall events, creating jagged decision boundaries. Natural splines capture smooth curvature in height and its interplay with diameter without memorizing plot noise.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites & prudence méthodologique", en: "Limitations & caveats" },
        items: [
          {
            fr: "Les résultats chiffrés ci-dessus concernent principalement la parcelle Koto 6b ; une généralisation à d’autres sols ou essences exige un recalibrage multi-parcelles.",
            en: "Metrics above reflect plot Koto 6b specifically; generalizing to other soils or tree species requires multi-plot recalibration.",
          },
          {
            fr: "La courbe interactive ci-dessous illustre la forme lisse des splines par opposition à l’aspect en escalier d’une forêt sur-ajustée (simulation pédagogique calibrée sur les conclusions de l’étude).",
            en: "The interactive explorer below illustrates smooth spline behavior versus jagged overfitted tree curves (educational simulation aligned with the study findings).",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Confronter l’intuition métier à un simple test non paramétrique évite de bâtir des modèles complexes sur une variable peu informative.",
            en: "Testing domain intuition with non-parametric inference prevents building complex models around uninformative features.",
          },
          {
            fr: "Sur données terrain de taille modérée, la régularisation et les splines surpassent régulièrement des ensembles profonds.",
            en: "On moderate-sized field datasets, regularization and splines routinely outperform deep ensembles.",
          },
        ],
      },
    },
  },
  {
    slug: "climadapt-agri",
    title: {
      fr: "ClimAdapt-Agri · Prévision agro-climatique",
      en: "ClimAdapt-Agri · Agro-climatic Forecasting",
    },
    category: "data-science",
    categoryLabel: { fr: "Data & ML", en: "Data & ML" },
    year: "2024–2026",
    context: {
      fr: "Laboratoire LSIMA · ENSGMM",
      en: "LSIMA Lab · ENSGMM",
    },
    summary: {
      fr: "Préparation et harmonisation de plus de 15 000 observations géospatiales/météorologiques et modélisation XGBoost des rendements agricoles.",
      en: "Harmonization of 15,000+ geospatial and weather observations with XGBoost modeling of crop-yield impacts.",
    },
    stack: ["Python", "QGIS", "XGBoost", "pandas", "scikit-learn"],
    featured: true,
    caseStudy: {
      role: {
        fr: "Analyste Data — Projet ClimAdapt-Agri",
        en: "Data Analyst — ClimAdapt-Agri Project",
      },
      status: { fr: "Actif depuis 2024", en: "Active since 2024" },
      overview: [
        {
          fr: "Le projet ClimAdapt-Agri au laboratoire LSIMA (ENSGMM / UNSTIM) étudie la vulnérabilité des rendements agricoles face aux variations climatiques locales à partir de sources hétérogènes combinant relevés météorologiques et couches géospatiales.",
          en: "ClimAdapt-Agri at the LSIMA Lab (ENSGMM / UNSTIM) studies crop-yield vulnerability under local climate shifts by combining heterogeneous weather stations and geospatial layers.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Pipeline géospatial & ML", en: "Geospatial & ML pipeline" },
        paragraphs: [
          {
            fr: "Un important travail d’harmonisation spatio-temporelle précède l’entraînement : alignement de systèmes de projection sous QGIS, traitement des valeurs manquantes et ingénierie de variables agro-climatiques.",
            en: "Extensive spatio-temporal harmonization precedes training: coordinate alignment in QGIS, missing-data handling, and agro-climatic feature engineering.",
          },
        ],
        bullets: [
          {
            fr: "Nettoyage et fusion de plus de 15 000 observations multi-sources.",
            en: "Cleaning and merging 15,000+ multi-source observations.",
          },
          {
            fr: "Croisement de variables spatiales (QGIS) et séries météorologiques (Python).",
            en: "Joining spatial layers (QGIS) with meteorological series (Python).",
          },
          {
            fr: "Modélisation par gradient boosting (XGBoost) pour capturer les interactions non linéaires climat × zone.",
            en: "Gradient boosting (XGBoost) to capture non-linear climate × zone interactions.",
          },
        ],
      },
      results: {
        title: { fr: "Volume & périmètre", en: "Scale & scope" },
        metrics: [
          {
            label: { fr: "Observations harmonisées", en: "Harmonized observations" },
            value: "15 000+",
            detail: { fr: "Météo & géospatial", en: "Weather & geospatial" },
          },
          {
            label: { fr: "Famille de modèle", en: "Model family" },
            value: "XGBoost",
            detail: { fr: "Interactions non linéaires", en: "Non-linear interactions" },
          },
          {
            label: { fr: "Cadre scientifique", en: "Research setting" },
            value: "LSIMA",
            detail: { fr: "ENSGMM / UNSTIM", en: "ENSGMM / UNSTIM" },
          },
        ],
        analysis: [
          {
            fr: "L’harmonisation des données constitue l’essentiel du gain de fiabilité : une mauvaise correspondance spatiale entre station météo et parcelle dégraderait plus fortement la prévision que le réglage fin des hyperparamètres.",
            en: "Data harmonization drives most reliability gains: inaccurate spatial matching between weather stations and plots hurts forecast quality far more than hyperparameter tuning.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites connues", en: "Known limitations" },
        items: [
          {
            fr: "La couverture spatiale inégale des capteurs météorologiques impose de surveiller les erreurs de généralisation hors des zones les plus denses.",
            en: "Uneven weather-station density requires monitoring out-of-region generalization error carefully.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Une bonne chaîne de données géospatiales est la condition préalable à toute modélisation climatique sérieuse.",
            en: "Sound geospatial data pipelines are a prerequisite for credible climate modeling.",
          },
        ],
      },
    },
  },
  {
    slug: "vitallink-flufithon",
    title: {
      fr: "VitalLink · Urgence médicale & don de sang",
      en: "VitalLink · Emergency Care & Blood Donation",
    },
    category: "mobile-products",
    categoryLabel: { fr: "Mobile & Produit", en: "Mobile & Product" },
    year: "2026",
    context: {
      fr: "3e place continentale · Flufithon 2026",
      en: "3rd place continental · Flufithon 2026",
    },
    summary: {
      fr: "Plateforme mobile connectant urgences médicales et disponibilité de sang. Lead Tech de l’équipe : 3e sur 21 projets africains (score 84,4 %).",
      en: "Mobile platform connecting medical emergencies with blood availability. Lead Tech: 3rd out of 21 African teams (score 84.4%).",
    },
    stack: ["Flutter", "Dart", "Firebase", "Architecture temps réel"],
    featured: true,
    caseStudy: {
      role: { fr: "Lead Tech & Architecte Flutter / Firebase", en: "Lead Tech & Flutter / Firebase Architect" },
      status: { fr: "Lauréat hackathon (2026)", en: "Hackathon laureate (2026)" },
      overview: [
        {
          fr: "Conçue dans le cadre du hackathon continental Flufithon 2026, VitalLink vise à réduire le temps critique nécessaire pour localiser des donneurs compatibles ou des stocks de sang disponibles lors d’une urgence médicale.",
          en: "Built for the continental Flufithon 2026 hackathon, VitalLink shortens the critical window required to match compatible blood donors or available stock during medical emergencies.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Conception orientée urgence", en: "Emergency-first engineering" },
        paragraphs: [
          {
            fr: "En situation critique, chaque écran superflu coûte du temps. L’architecture Flutter + Firebase privilégie une propagation quasi instantanée des alertes et un parcours lisible sous stress.",
            en: "In emergencies, every extra screen costs time. The Flutter + Firebase architecture prioritizes near-instant alert propagation and a focused, low-friction flow.",
          },
        ],
        bullets: [
          {
            fr: "Coordination technique complète en tant que Lead Tech du prototype jusqu’à la soutenance.",
            en: "Led technical execution end-to-end from prototype design to jury defense.",
          },
          {
            fr: "Synchronisation temps réel des requêtes urgentes et statuts de disponibilité via Firebase.",
            en: "Real-time synchronization of emergency requests and availability states via Firebase.",
          },
          {
            fr: "Parcours utilisateur direct pensé pour la clarté en situation d’urgence.",
            en: "Direct UX flow designed for legibility under time pressure.",
          },
        ],
      },
      results: {
        title: { fr: "Reconnaissance jury", en: "Jury outcome" },
        metrics: [
          {
            label: { fr: "Classement continental", en: "Continental rank" },
            value: { fr: "3e / 21", en: "3rd / 21" },
            detail: { fr: "Flufithon 2026", en: "Flufithon 2026" },
          },
          {
            label: { fr: "Score obtenu", en: "Evaluation score" },
            value: "84,4 %",
            detail: { fr: "Impact & qualité technique", en: "Impact & engineering quality" },
          },
          {
            label: { fr: "Rôle tenu", en: "Role" },
            value: "Lead Tech",
            detail: { fr: "Architecture & livraison", en: "Architecture & delivery" },
          },
        ],
        analysis: [
          {
            fr: "Le jury a particulièrement valorisé la cohérence entre le besoin sanitaire local, la rapidité de démonstration de bout en bout et la propreté de l’implémentation mobile.",
            en: "The jury highlighted the alignment between local healthcare needs, reliable live demo execution, and clean mobile engineering.",
          },
        ],
      },
      limitations: {
        title: { fr: "Étapes vers une mise en production hospitalière", en: "Path to hospital deployment" },
        items: [
          {
            fr: "Un déploiement clinique exigerait un cadre réglementaire de vérification des centres de transfusion et une gouvernance stricte des données de santé.",
            en: "Clinical rollout would require regulatory onboarding of blood banks and strict medical-data governance.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Savoir livrer un produit démonstratif solide en temps contraint tout en coordonnant les choix d’architecture.",
            en: "Delivering a solid working product under tight deadlines while leading architecture decisions.",
          },
        ],
      },
    },
  },
  {
    slug: "yolov8-detection-video",
    title: {
      fr: "YOLOv8 · Détection d’objets en vidéo & calibration",
      en: "YOLOv8 · Video Object Detection & Calibration",
    },
    category: "software-ai",
    categoryLabel: { fr: "Vision & IA", en: "Vision & AI" },
    year: "2026",
    context: {
      fr: "AfriAI Solutions · Note finale 16/20",
      en: "AfriAI Solutions · Final score 16/20",
    },
    summary: {
      fr: "Pipeline de détection vidéo sous PyTorch/YOLOv8 avec calibration de seuils, analyse quantitative d’erreurs et comparaison avant/après amélioration.",
      en: "PyTorch/YOLOv8 video detection pipeline featuring threshold calibration, quantitative error analysis, and controlled before/after evaluation.",
    },
    stack: ["Python", "PyTorch", "YOLOv8", "Computer Vision"],
    featured: true,
    caseStudy: {
      role: { fr: "Développeur Vision par Ordinateur", en: "Computer Vision Developer" },
      status: { fr: "Certifié · 16/20 (sept. 2026)", en: "Certified · 16/20 (Sept 2026)" },
      overview: [
        {
          fr: "Projet final de la certification Deep Learning & Vision par Ordinateur (AfriAI Solutions). Au-delà de l’inférence brute avec YOLOv8, l’accent a été mis sur l’évaluation quantitative des faux positifs, des faux négatifs et la calibration du seuil de confiance.",
          en: "Final capstone for the AfriAI Solutions Deep Learning & Computer Vision certification. Beyond raw YOLOv8 inference, focus centered on quantifying false positives/negatives and calibrating confidence thresholds.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Évaluation contrôlée avant/après", en: "Controlled before/after protocol" },
        paragraphs: [
          {
            fr: "Chaque modification du pipeline a été mesurée sur les mêmes séquences vidéo afin d’éviter toute illusion de progrès visuelle.",
            en: "Every pipeline adjustment was evaluated on identical video sequences to prevent cherry-picked visual impressions.",
          },
        ],
        bullets: [
          {
            fr: "Calibration des seuils de confiance et NMS pour arbitrer précision vs rappel.",
            en: "Confidence and NMS threshold tuning to balance precision against recall.",
          },
          {
            fr: "Analyse qualitative et quantitative des cas d’échec (occlusions, flou de mouvement, petite taille).",
            en: "Error taxonomy spanning occlusions, motion blur, and small-object misses.",
          },
          {
            fr: "Comparaison mesurée avant et après ajustements de post-traitement.",
            en: "Measured comparison before and after post-processing adjustments.",
          },
        ],
      },
      results: {
        title: { fr: "Validation de la certification", en: "Certification outcome" },
        metrics: [
          {
            label: { fr: "Note du projet final", en: "Final project grade" },
            value: "16 / 20",
            detail: { fr: "AfriAI Solutions", en: "AfriAI Solutions" },
          },
          {
            label: { fr: "Architecture", en: "Architecture" },
            value: "YOLOv8",
            detail: { fr: "PyTorch · flux vidéo", en: "PyTorch · video streams" },
          },
          {
            label: { fr: "Méthodologie", en: "Methodology" },
            value: { fr: "Avant / Après", en: "Before / After" },
            detail: { fr: "Calibration & analyse d’erreurs", en: "Calibration & error analysis" },
          },
        ],
        analysis: [
          {
            fr: "Ajuster le seuil de détection en fonction du coût réel d’une erreur (oubli vs fausse alarme) modifie nettement la pertinence opérationnelle sans réentraîner le réseau.",
            en: "Tuning detection thresholds according to real error costs (missed objects vs. false alarms) substantially improves operational usefulness without retraining.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites identifiées", en: "Identified limitations" },
        items: [
          {
            fr: "Les performances restent sensibles à la distribution visuelle des scènes et aux fortes variations lumineuses hors jeu d’entraînement.",
            en: "Performance remains sensitive to domain shifts and severe lighting variations outside training conditions.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Un bon ingénieur vision passe autant de temps à inspecter ses matrices d’erreurs qu’à lancer des entraînements.",
            en: "Inspecting failure modes systematically is as important as running training loops.",
          },
        ],
      },
    },
  },
  {
    slug: "risque-defaut-credit",
    title: {
      fr: "Risque de défaut de paiement · 30 000 clients",
      en: "Credit Default Risk · 30,000 Clients",
    },
    category: "data-science",
    categoryLabel: { fr: "Data & Risque", en: "Data & Risk" },
    year: "2025–2026",
    context: {
      fr: "Benchmark statistique & ML · R",
      en: "Statistical & ML benchmark · R",
    },
    summary: {
      fr: "Sélection BIC (14 variables, OR = 4,0 pour retard grave), contrôles VIF/Box-Tidwell et distances de Cook ; AUC = 0,77 face à Lasso, Ridge, RF et XGBoost.",
      en: "BIC selection (14 features, OR = 4.0 for severe delay), VIF/Box-Tidwell & Cook diagnostics; AUC = 0.77 benchmarked against Lasso, Ridge, RF, and XGBoost.",
    },
    stack: ["R", "Régression logistique", "Lasso / Ridge", "Random Forest", "XGBoost"],
    featured: true,
    caseStudy: {
      role: { fr: "Modélisation du risque & diagnostics", en: "Risk modeling & diagnostics" },
      status: { fr: "Achevé (2025–2026)", en: "Completed (2025–2026)" },
      overview: [
        {
          fr: "Modélisation de la probabilité de défaut de paiement sur un portefeuille de 30 000 clients présentant un déséquilibre modéré (22 % de défauts), avec pondération des classes et feature engineering métier.",
          en: "Modeling payment default probability across 30,000 clients with moderate class imbalance (22% defaults), class weighting, and domain feature engineering.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Sélection rigoureuse & diagnostics", en: "Selection & diagnostic checks" },
        paragraphs: [
          {
            fr: "Chaque modèle interprétable a été vérifié sur ses hypothèses structurelles avant d’être confronté aux algorithmes pénalisés et aux forêts/boostings.",
            en: "Interpretable specifications underwent formal assumption checks before comparison against regularized and tree-ensemble baselines.",
          },
        ],
        bullets: [
          {
            fr: "Sélection parcimonieuse par critère BIC : 14 variables retenues.",
            en: "Parsimonious BIC selection retaining 14 predictors.",
          },
          {
            fr: "Contrôles de colinéarité (VIF), linéarité du logit (test de Box-Tidwell) et points influents (distances de Cook).",
            en: "Multicollinearity (VIF), logit linearity (Box-Tidwell), and influential points (Cook’s distance).",
          },
          {
            fr: "Benchmark hors échantillon face à Lasso, Ridge, Random Forest et XGBoost.",
            en: "Out-of-sample benchmark against Lasso, Ridge, Random Forest, and XGBoost.",
          },
        ],
      },
      results: {
        title: { fr: "Principales mesures", en: "Key metrics" },
        metrics: [
          {
            label: { fr: "Taille de cohorte", en: "Cohort size" },
            value: "30 000",
            detail: { fr: "22 % de défauts observés", en: "22% observed default rate" },
          },
          {
            label: { fr: "AUC hors échantillon", en: "Out-of-sample AUC" },
            value: "0,77",
            detail: { fr: "Benchmark 5 familles", en: "5-family benchmark" },
          },
          {
            label: { fr: "Odds Ratio (retard grave)", en: "Odds Ratio (severe delay)" },
            value: "4,0",
            detail: { fr: "14 variables retenues (BIC)", en: "14 features selected (BIC)" },
          },
        ],
        analysis: [
          {
            fr: "L’écart limité entre la régression logistique bien diagnostiquée et des ensembles complexes confirme l’intérêt de l’explicabilité directe en contexte crédit.",
            en: "The narrow gap between a properly diagnosed logistic model and complex ensembles reinforces the value of direct explainability in credit scoring.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites & vigilances", en: "Limitations & caveats" },
        items: [
          {
            fr: "Les performances hors échantillon dépendent du seuil métier retenu et du coût asymétrique entre défaut manqué et refus injustifié.",
            en: "Operational utility depends on the business threshold balancing missed defaults against false rejections.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Vérifier Box-Tidwell, VIF et Cook transforme un score statistique en un outil réellement auditable.",
            en: "Checking Box-Tidwell, VIF, and Cook’s distance turns a score into an auditable decision tool.",
          },
        ],
      },
    },
  },
  {
    slug: "frikpay-rentit-mobile",
    title: {
      fr: "FrikPay & RentIt · Applications mobiles en production",
      en: "FrikPay & RentIt · Production Mobile Apps",
    },
    category: "mobile-products",
    categoryLabel: { fr: "Mobile & Produit", en: "Mobile & Product" },
    year: "2023–2025",
    context: {
      fr: "WINNER TECH & Freelance · Flutter",
      en: "WINNER TECH & Freelance · Flutter",
    },
    summary: {
      fr: "Conception et mise en production d’applications Flutter dont FrikPay (publiée sur Google Play Store) et RentIt (lead dev d’une équipe de 5).",
      en: "Designed and shipped Flutter apps including FrikPay (published on Google Play Store) and RentIt (lead dev in a 5-person team).",
    },
    stack: ["Flutter", "Dart", "REST API", "Git", "Google Play Store"],
    featured: true,
    repoUrl: "https://github.com/prosper-sogbedji/rentit",
    caseStudy: {
      role: { fr: "Développeur mobile / Lead dev (équipe de 5 sur RentIt)", en: "Mobile Developer / Lead Dev (team of 5 on RentIt)" },
      status: { fr: "En production / open source", en: "Shipped / open source" },
      overview: [
        {
          fr: "Avant de me spécialiser davantage en IA et data, j’ai construit et livré des applications mobiles complètes en Flutter — une expérience fondatrice pour comprendre les contraintes réelles des utilisateurs, des API instables et du cycle de publication sur store.",
          en: "Alongside my mathematical engineering training, shipping full Flutter applications built strong instincts for real user constraints, unstable networks, and app-store release cycles.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Livraison produit & travail d’équipe", en: "Product delivery & teamwork" },
        paragraphs: [
          {
            fr: "FrikPay a été mené jusqu’à la publication sur Google Play Store ; RentIt a demandé la coordination technique d’une équipe de 5 développeurs autour d’un dépôt Git structuré.",
            en: "FrikPay was shipped all the way to Google Play Store; RentIt involved coordinating a 5-person engineering team around a structured Git workflow.",
          },
        ],
        bullets: [
          {
            fr: "FrikPay : cycle complet du développement jusqu’au déploiement Google Play Store.",
            en: "FrikPay: end-to-end engineering through Google Play Store publication.",
          },
          {
            fr: "RentIt (2024–2025) : responsable du développement au sein d’une équipe de 5 personnes.",
            en: "RentIt (2024–2025): lead developer coordinating a team of 5.",
          },
        ],
      },
      results: {
        title: { fr: "Livrables concrets", en: "Concrete deliverables" },
        metrics: [
          {
            label: { fr: "Publication store", en: "Store release" },
            value: "Play Store",
            detail: { fr: "Application FrikPay", en: "FrikPay app" },
          },
          {
            label: { fr: "Taille d’équipe (RentIt)", en: "Team size (RentIt)" },
            value: "5 devs",
            detail: { fr: "Responsable développement", en: "Lead developer" },
          },
          {
            label: { fr: "Dépôt public", en: "Public repo" },
            value: "GitHub",
            detail: { fr: "prosper-sogbedji/rentit", en: "prosper-sogbedji/rentit" },
          },
        ],
        analysis: [
          {
            fr: "Cette double casquette développement logiciel + modélisation mathématique facilite aujourd’hui l’intégration directe des modèles d’IA dans des interfaces prêtes à l’emploi.",
            en: "This dual background in software delivery and mathematical modeling directly bridges AI models into usable end-user interfaces.",
          },
        ],
      },
      limitations: {
        title: { fr: "Périmètre", en: "Scope note" },
        items: [
          {
            fr: "Les métriques commerciales privées (volumes transactionnels FrikPay) ne sont pas rendues publiques.",
            en: "Private commercial usage metrics for FrikPay are intentionally omitted.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Livrer sur store oblige à soigner les cas limites, la performance mobile et l’expérience utilisateur réelle.",
            en: "Shipping to a store forces rigor around edge cases, performance, and real-world UX.",
          },
        ],
      },
    },
  },
  {
    slug: "modeles-comptage-zeros",
    title: {
      fr: "Surdispersion & excès de zéros (NMES1988, Arrestations & Pêche)",
      en: "Overdispersion & Excess Zeros (NMES1988, Arrests & Fishing)",
    },
    category: "data-science",
    categoryLabel: { fr: "Biostat & Économétrie", en: "Biostat & Econometrics" },
    year: "2026",
    context: {
      fr: "ENSGMM · Dir. Dr Nicodème ATCHADE",
      en: "ENSGMM · Sup. Dr Nicodème ATCHADE",
    },
    summary: {
      fr: "Suite d’études comparant 6 modèles de comptage (Poisson, NB, ZIP, ZINB, Hurdle) avec tests de Vuong, Cameron-Trivedi, DHARMa et effets marginaux.",
      en: "Suite of studies comparing 6 count models (Poisson, NB, ZIP, ZINB, Hurdle) with Vuong, Cameron-Trivedi, DHARMa, and marginal effects.",
    },
    stack: ["R", "glmmTMB", "DHARMa", "emmeans", "Bootstrap", "LaTeX"],
    featured: false,
    caseStudy: {
      role: { fr: "Analyse statistique & rapport scientifique", en: "Statistical analysis & scientific report" },
      status: { fr: "Achevé (2026)", en: "Completed (2026)" },
      overview: [
        {
          fr: "Trois jeux de données complémentaires (visites médicales NMES1988, arrestations sur 2 725 individus avec 72,3 % de zéros, données de pêche sur 250 groupes) ont servi à éprouver un protocole complet en 16 étapes pour les variables de comptage.",
          en: "Three complementary datasets (NMES1988 medical visits, arrest records on 2,725 individuals with 72.3% zeros, and 250 fishing groups) tested a 16-step protocol for count outcomes.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Protocole de diagnostic avant sélection", en: "Diagnostic-first selection protocol" },
        paragraphs: [
          {
            fr: "Un modèle de Poisson appliqué aveuglément sous-estime fortement les erreurs standards dès qu’apparaît une surdispersion ou un excès structurel de zéros.",
            en: "Blindly fitting Poisson regression understates standard errors whenever overdispersion or structural zeros are present.",
          },
        ],
        bullets: [
          {
            fr: "6 spécifications comparées : Poisson, Binomiale Négative (NB), ZIP, ZINB, Hurdle-Poisson et Hurdle-NB.",
            en: "6 specifications benchmarked: Poisson, Negative Binomial (NB), ZIP, ZINB, Hurdle-Poisson, and Hurdle-NB.",
          },
          {
            fr: "Tests de Cameron-Trivedi, rapport de vraisemblance (LR), test de Vuong, AIC/BIC, VIF et résidus simulés DHARMa.",
            en: "Cameron-Trivedi, likelihood-ratio (LR), Vuong, AIC/BIC, VIF, and DHARMa simulated residuals.",
          },
          {
            fr: "Interprétation séparée du processus de zéro (non-recours) et de la fréquence via emmeans et bootstrap.",
            en: "Separate interpretation of zero-hurdle probability vs. event frequency via emmeans and bootstrap.",
          },
        ],
      },
      results: {
        title: { fr: "Constats clés", en: "Key findings" },
        metrics: [
          {
            label: { fr: "Arrestations analysées", en: "Individuals analyzed" },
            value: "2 725",
            detail: { fr: "72,3 % de zéros observés", en: "72.3% observed zeros" },
          },
          {
            label: { fr: "Familles comparées", en: "Model families" },
            value: "6",
            detail: { fr: "Poisson → Hurdle-NB", en: "Poisson → Hurdle-NB" },
          },
          {
            label: { fr: "Protocole pêche", en: "Fishing protocol" },
            value: { fr: "16 étapes", en: "16 steps" },
            detail: { fr: "250 groupes · rapport & oral", en: "250 groups · report & defense" },
          },
        ],
        analysis: [
          {
            fr: "Sur l’étude dissuasion pénale, l’effet des condamnations passées et du revenu légal reste robuste à travers les 4 grandes familles de modèles, contrairement à l’effet de l’emploi qui dépend fortement de la spécification choisie.",
            en: "In the deterrence study, prior convictions and legal income remain robust across all 4 model families, whereas the estimated employment effect shifts substantially with specification.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites", en: "Limitations" },
        items: [
          {
            fr: "Ces données observationnelles ne permettent pas d’affirmer une causalité stricte sans stratégie d’identification dédiée.",
            en: "Observational cross-sections cannot establish strict causality without dedicated identification strategies.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Tester systématiquement la robustesse inter-modèles protège contre les conclusions fragiles liées à une seule spécification.",
            en: "Cross-model robustness checks guard against fragile conclusions tied to a single specification.",
          },
        ],
      },
    },
  },
  {
    slug: "monographie-series-temporelles",
    title: {
      fr: "Monographie Séries Temporelles : de l’AR au GARCH",
      en: "Time-Series Monograph: from AR to GARCH",
    },
    category: "data-science",
    categoryLabel: { fr: "Séries temporelles", en: "Time Series" },
    year: "2026",
    context: {
      fr: "Cours complet de 63 pages · LaTeX & Python",
      en: "63-page monograph · LaTeX & Python",
    },
    summary: {
      fr: "Rédaction d’un ouvrage de 63 pages en LaTeX avec implémentations Python open source : ADF/KPSS, ARIMA/SARIMAX, VAR, VECM, GARCH et cas CO₂ Mauna Loa.",
      en: "63-page LaTeX monograph with open-source Python code covering ADF/KPSS, ARIMA/SARIMAX, VAR, VECM, GARCH, and the Mauna Loa CO₂ case study.",
    },
    stack: ["LaTeX", "Python", "statsmodels", "GitHub"],
    featured: false,
    repoUrl: "https://github.com/prosper-sogbedji",
    caseStudy: {
      role: { fr: "Auteur & développeur des implémentations", en: "Author & code maintainer" },
      status: { fr: "Publié (2026)", en: "Published (2026)" },
      overview: [
        {
          fr: "Une monographie structurée couvrant le socle mathématique et l’application Python des modèles de séries temporelles classiques et financiers, de la stationnarité à la volatilité conditionnelle.",
          en: "A structured monograph linking mathematical foundations with Python implementations across classical and financial time-series models, from stationarity to conditional volatility.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Contenu de la monographie", en: "Monograph scope" },
        paragraphs: [
          {
            fr: "Chaque chapitre combine démonstrations formelles, hypothèses d’identification, pièges pratiques et code Python reproductible.",
            en: "Each chapter pairs formal derivations, identification assumptions, common pitfalls, and reproducible Python scripts.",
          },
        ],
        bullets: [
          {
            fr: "Tests de racine unitaire et stationnarité (ADF, KPSS), différenciation et décomposition.",
            en: "Unit-root and stationarity testing (ADF, KPSS), differencing, and decomposition.",
          },
          {
            fr: "Familles univariées AR/ARMA/ARIMA/SARIMAX et multivariées VAR/VECM.",
            en: "Univariate AR/ARMA/ARIMA/SARIMAX and multivariate VAR/VECM models.",
          },
          {
            fr: "Hétéroscédasticité conditionnelle (GARCH) et étude Box-Jenkins complète sur le CO₂ de Mauna Loa.",
            en: "Conditional heteroskedasticity (GARCH) plus a full Box-Jenkins case study on Mauna Loa CO₂.",
          },
        ],
      },
      results: {
        title: { fr: "Format & étendue", en: "Format & extent" },
        metrics: [
          {
            label: { fr: "Volume rédigé", en: "Written length" },
            value: "63 pages",
            detail: { fr: "Composées en LaTeX", en: "Typeset in LaTeX" },
          },
          {
            label: { fr: "Code compagnon", en: "Companion code" },
            value: "Python",
            detail: { fr: "Exemples reproductibles", en: "Reproducible examples" },
          },
          {
            label: { fr: "Étude complète", en: "Full case study" },
            value: "CO₂ Mauna Loa",
            detail: { fr: "Démarche Box-Jenkins", en: "Box-Jenkins workflow" },
          },
        ],
        analysis: [
          {
            fr: "Écrire un cours complet impose une clarté sans angle mort : chaque hypothèse (inversibilité, ergodicité, cointégration) est reliée à une vérification empirique précise.",
            en: "Authoring a full monograph enforces zero blind spots: every assumption (invertibility, ergodicity, cointegration) maps directly to an empirical check.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites", en: "Scope boundaries" },
        items: [
          {
            fr: "L’ouvrage cible les modèles économétriques linéaires et GARCH ; les approches deep forecasting (TFT, PatchTST) n’y sont pas traitées.",
            en: "The monograph focuses on classical econometric and GARCH families; deep forecasting architectures are outside its scope.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Maîtriser finement les résidus et la stationnarité évite les régressions fallacieuses en série temporelle.",
            en: "Mastering stationarity and residual diagnostics prevents spurious time-series regressions.",
          },
        ],
      },
    },
  },
  {
    slug: "survie-panel-causalite",
    title: {
      fr: "Analyse de survie, Variables instrumentales & Panel",
      en: "Survival Analysis, Instrumental Variables & Panel Data",
    },
    category: "data-science",
    categoryLabel: { fr: "Inférence causale", en: "Causal Inference" },
    year: "2026",
    context: {
      fr: "ENSGMM · 7 032 ind. & 40 pays",
      en: "ENSGMM · 7,032 individuals & 40 countries",
    },
    summary: {
      fr: "Analyse de survie sur cohorte de 7 032 individus et économétrie causale (variables instrumentales, données de panel) sur 40 pays (2008–2022).",
      en: "Survival analysis on a 7,032-individual cohort plus causal econometrics (instrumental variables, panel data) across 40 countries (2008–2022).",
    },
    stack: ["R", "LaTeX", "Analyse de survie", "Variables instrumentales", "Panel"],
    featured: false,
    caseStudy: {
      role: { fr: "Étude économétrique (dir. Dr Nicodème ATCHADE)", en: "Econometric study (sup. Dr Nicodème ATCHADE)" },
      status: { fr: "Achevé (2026)", en: "Completed (2026)" },
      overview: [
        {
          fr: "Deux volets complémentaires d’inférence statistique avancée : modélisation du temps jusqu’à événement sur une cohorte censurée de 7 032 individus, et identification causale par variables instrumentales et effets fixes sur un panel de 40 pays couvrant 2008–2022.",
          en: "Two complementary inference tracks: time-to-event modeling on a censored cohort of 7,032 individuals, and causal identification via instrumental variables and fixed effects on a 40-country panel (2008–2022).",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Méthodes mises en œuvre", en: "Methods applied" },
        paragraphs: [
          {
            fr: "Les estimateurs tiennent compte de la censure à droite en survie et de l’hétérogénéité inobservée constante dans le temps pour les données de panel.",
            en: "Estimators account for right-censoring in survival outcomes and time-invariant unobserved heterogeneity across countries.",
          },
        ],
        bullets: [
          {
            fr: "Estimation et diagnostic sur cohorte longitudinale de 7 032 individus/clients.",
            en: "Estimation and diagnostics on a longitudinal cohort of 7,032 individuals/customers.",
          },
          {
            fr: "Économétrie de panel et variables instrumentales sur 40 pays (2008–2022).",
            en: "Panel econometrics and instrumental variables across 40 countries (2008–2022).",
          },
        ],
      },
      results: {
        title: { fr: "Périmètre analysé", en: "Analyzed scope" },
        metrics: [
          {
            label: { fr: "Cohorte de survie", en: "Survival cohort" },
            value: "7 032",
            detail: { fr: "Individus / clients", en: "Individuals / customers" },
          },
          {
            label: { fr: "Panel macro", en: "Macro panel" },
            value: { fr: "40 pays", en: "40 countries" },
            detail: { fr: "Fenêtre 2008–2022", en: "2008–2022 window" },
          },
          {
            label: { fr: "Rédaction", en: "Reporting" },
            value: "R · LaTeX",
            detail: { fr: "Rapport reproductible", en: "Reproducible report" },
          },
        ],
        analysis: [
          {
            fr: "Dans les deux études, traiter explicitement la censure ou l’endogénéité évite de biaiser les estimations naïves par moindres carrés ou moyennes simples.",
            en: "In both tracks, explicitly addressing censoring or endogeneity removes bias introduced by naive OLS or simple averages.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites", en: "Limitations" },
        items: [
          {
            fr: "La validité d’une variable instrumentale repose sur une hypothèse d’exclusion qui reste par nature non testable directement.",
            en: "Instrumental-variable validity rests on an exclusion restriction that cannot be tested directly.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Relier rigoureusement la question métier au bon mécanisme de censure ou d’identification causale.",
            en: "Matching business questions rigorously to the appropriate censoring or causal identification framework.",
          },
        ],
      },
    },
  },
  {
    slug: "geostatistique-champs-gaussiens",
    title: {
      fr: "Géostatistique · Simulation de champs gaussiens spatiaux",
      en: "Geostatistics · Spatial Gaussian Field Simulation",
    },
    category: "data-science",
    categoryLabel: { fr: "Géostatistique", en: "Geostatistics" },
    year: "2026",
    context: {
      fr: "Simulation spatiale · R / geoR",
      en: "Spatial simulation · R / geoR",
    },
    summary: {
      fr: "Simulation et analyse d’un champ aléatoire gaussien sur grille 50 × 50 à covariance exponentielle pour modéliser la dépendance spatiale.",
      en: "Simulation and analysis of a Gaussian random field on a 50 × 50 grid with exponential covariance to study spatial dependence.",
    },
    stack: ["R", "geoR", "Covariance spatiale", "Simulation"],
    featured: false,
    caseStudy: {
      role: { fr: "Modélisation & simulation spatiale", en: "Spatial modeling & simulation" },
      status: { fr: "Achevé (2026)", en: "Completed (2026)" },
      overview: [
        {
          fr: "Implémentation sous R (geoR) de la simulation d’un champ aléatoire gaussien stationnaire isotrope sur une grille régulière 50 × 50 afin d’observer l’impact de la portée et de la variance sur la structure spatiale.",
          en: "R (geoR) simulation of an isotropic stationary Gaussian random field on a 50 × 50 grid to examine how range and variance shape spatial dependence.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Paramétrage du champ", en: "Field specification" },
        paragraphs: [
          {
            fr: "La fonction de covariance exponentielle gouverne le décroissement de la corrélation entre deux sites en fonction de leur distance euclidienne.",
            en: "An exponential covariance kernel governs correlation decay between pairs of spatial locations as a function of Euclidean distance.",
          },
        ],
        bullets: [
          {
            fr: "Discrétisation sur grille spatiale 50 × 50 (2 500 nœuds simulés).",
            en: "Discretization over a 50 × 50 spatial grid (2,500 simulated nodes).",
          },
          {
            fr: "Covariance exponentielle et lecture du variogramme empirique.",
            en: "Exponential covariance kernel paired with empirical variogram diagnostics.",
          },
        ],
      },
      results: {
        title: { fr: "Grille & noyau", en: "Grid & kernel" },
        metrics: [
          {
            label: { fr: "Grille spatiale", en: "Spatial grid" },
            value: "50 × 50",
            detail: { fr: "2 500 points simulés", en: "2,500 simulated points" },
          },
          {
            label: { fr: "Covariance", en: "Covariance" },
            value: { fr: "Exponentielle", en: "Exponential" },
            detail: { fr: "Dépendance isotrope", en: "Isotropic dependence" },
          },
          {
            label: { fr: "Outil principal", en: "Primary tool" },
            value: "geoR",
            detail: { fr: "Environnement R", en: "R ecosystem" },
          },
        ],
        analysis: [
          {
            fr: "Cette approche forme la base nécessaire à l’interpolation spatiale (krigeage) sur données environnementales ou agricoles.",
            en: "This foundation underpins spatial interpolation (kriging) for environmental and agricultural datasets.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites", en: "Limitations" },
        items: [
          {
            fr: "Le cadre isotrope exponentiel est une simplification utile avant d’aborder l’anisotropie directionnelle sur relevés terrain.",
            en: "An isotropic exponential kernel serves as a baseline before modeling directional anisotropy in field data.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Comprendre la structure de covariance spatiale évite de traiter à tort des observations voisines comme indépendantes.",
            en: "Accounting for spatial covariance avoids falsely treating neighboring observations as independent.",
          },
        ],
      },
    },
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
