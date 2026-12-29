/**
 * src/data/projects.ts
 * --------------------------------------------------------------------------
 * FICHIER À ÉDITER pour ajouter, réorganiser ou modifier vos projets.
 * - Passez `featured: true` pour afficher un projet sur la page d'accueil.
 * - Ajoutez `demoId` ("iot-pipeline" | "smart-parking" | "forest-risk")
 *   pour embarquer une démonstration interactive dans la page du projet.
 * - Chaque projet génère automatiquement les routes /projects/[slug] et
 *   /en/projects/[slug].
 * --------------------------------------------------------------------------
 */

import type { ProjectCategoryMeta, ProjectItem } from "./types";

export const PROJECT_CATEGORIES: ProjectCategoryMeta[] = [
  {
    id: "software-ai",
    title: {
      fr: "Logiciel, IA & Optimisation",
      en: "Software, AI & Optimization",
    },
    description: {
      fr: "Architectures temps réel, télémétrie IoT, vision par ordinateur, métaheuristiques et simulation stochastique.",
      en: "Real-time architectures, IoT telemetry, computer vision, metaheuristics, and stochastic simulation.",
    },
  },
  {
    id: "data-science",
    title: {
      fr: "Data Science, Optimisation & Statistique",
      en: "Data Science, Optimization & Statistics",
    },
    description: {
      fr: "Modélisation statistique, inférence causale, survie, comptage, séries temporelles, finance quantitative et guides reproductibles.",
      en: "Statistical modeling, causal inference, survival, counts, time series, quantitative finance, and reproducible guides.",
    },
  },
  {
    id: "mobile-products",
    title: {
      fr: "Applications mobiles & Produits",
      en: "Mobile Applications & Products",
    },
    description: {
      fr: "Produits mobiles conçus, livrés en équipe et publiés en production, avec outillage vidéo automatisé.",
      en: "Mobile products designed, shipped in teams, and released to production, including automated demo pipelines.",
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  // =========================================================================
  // 10 PROJETS PHARES (featured: true — affichés 01 à 10 sur l'accueil)
  // =========================================================================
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
            fr: "La démonstration interactive ci-dessous illustre le cheminement d’une trame de télémétrie à travers les 5 étapes selon 4 scénarios (nominal, anomalie thermique, coupure réseau et dérive capteur). Les latences et charges utiles présentées sont des exemples synthétiques fidèles à l’architecture réelle.",
            en: "The interactive demo below traces a telemetry frame through all 5 stages across 4 scenarios (nominal, thermal anomaly, network drop, and sensor drift). Latencies and payloads are illustrative synthetic examples reflecting the actual architecture.",
          },
        ],
      },
      limitations: {
        title: { fr: "Contraintes & confidentialité", en: "Constraints & confidentiality" },
        items: [
          {
            fr: "Les métriques internes de production et schémas ERP propriétaires ne sont pas publiés ; la démo utilise des données synthétiques.",
            en: "Proprietary ERP schemas and internal production metrics remain confidential; the interactive demo uses synthetic data.",
          },
          {
            fr: "En environnement réseau intermittent, la fiabilité repose sur le tamponnage local côté capteur et l’idempotence côté ERP.",
            en: "Under intermittent connectivity, reliability depends on edge buffering and idempotent ERP writes.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Rendre observables les états intermédiaires d’un pipeline IA réduit drastiquement le temps de diagnostic.",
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
      status: { fr: "Prototype fonctionnel", en: "Working prototype" },
      overview: [
        {
          fr: "Trouver une place dans un parking congestionné est un problème dynamique couplant files d’attente aléatoires et routage sur graphe. Ce projet modélise les arrivées de véhicules, les durées de stationnement et l’allocation de zones avec SimPy et NetworkX.",
          en: "Guiding vehicles through a congested parking network combines stochastic queueing and dynamic graph routing. This project models vehicle arrivals, dwell times, and zone allocation with SimPy and NetworkX.",
        },
        {
          fr: "Le simulateur logiciel est relié à une remontée d’état réelle via ESP32 et MQTT, permettant de visualiser l’occupation et les recommandations d’itinéraire en direct dans Streamlit.",
          en: "The software simulator links with ESP32/MQTT state updates to display occupancy and live routing recommendations inside a Streamlit dashboard.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Modèle de graphe & routage dynamique", en: "Graph model & dynamic routing" },
        paragraphs: [
          {
            fr: "Chaque zone est représentée comme un nœud doté d’une capacité finie et d’un taux d’occupation instantané. Les arêtes encodent la distance et la pénalité de congestion pour comparer trois stratégies.",
            en: "Each zone is modeled as a finite-capacity node with real-time occupancy. Edges encode travel distance and congestion penalties to compare three strategies.",
          },
        ],
        bullets: [
          {
            fr: "Glouton (plus proche) : choisit la zone libre la plus proche sans anticiper la saturation.",
            en: "Greedy (nearest): selects the closest free zone without accounting for downstream congestion.",
          },
          {
            fr: "Dijkstra (distance pondérée) : minimise le temps de parcours sur le réseau statique.",
            en: "Dijkstra (weighted distance): minimizes travel time on the weighted network.",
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
            fr: "Testez le simulateur interactif ci-dessous en faisant varier le taux d’arrivée λ (véhicules/heure) et l’algorithme : lorsque la charge dépasse 80 véh/h, l’heuristique composite A* équilibre mieux la charge entre zones que la règle gloutonne.",
            en: "Use the interactive simulator below to adjust arrival rate λ (vehicles/hour) and routing strategy: above 80 veh/h, composite A* balances demand across zones better than greedy assignment.",
          },
        ],
      },
      limitations: {
        title: { fr: "Hypothèses & limites du démonstrateur", en: "Model assumptions & limitations" },
        items: [
          {
            fr: "La démo web repose sur un modèle analytique simplifié (6 zones, taux d’arrivée stationnaire λ) fidèle aux équations du prototype Python.",
            en: "The web demo runs a simplified analytical model (6 zones, stationary arrival rate λ) faithful to the Python prototype.",
          },
          {
            fr: "En déploiement réel, les arrivées suivent un processus de Poisson non homogène avec pics horaires.",
            en: "In real deployments, arrivals follow a non-homogeneous Poisson process with rush-hour peaks.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "La simulation à événements discrets stresse une heuristique avant tout déploiement matériel.",
            en: "Discrete-event simulation stress-tests routing heuristics before hardware rollouts.",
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
          fr: "L’objectif était de livrer un score interprétable, stable et directement exploitable dans le protocole de collecte terrain.",
          en: "The goal was to deliver an interpretable, stable risk indicator usable directly in field survey protocols.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Protocole statistique", en: "Statistical protocol" },
        paragraphs: [
          {
            fr: "Avant toute modélisation prédictive, les relevés terrain ont fait l’objet d’un contrôle qualité rigoureux suivi de tests comparatifs non paramétriques.",
            en: "Before predictive modeling, field records underwent quality auditing followed by non-parametric group comparisons.",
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
            fr: "Rapport entièrement reproductible sous R et Quarto/LaTeX.",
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
            fr: "La forêt aléatoire s’est révélée sur-ajustée au faible nombre de chutes locales. Les splines naturelles capturent la courbure utile de la hauteur et son interaction avec le diamètre sans mémoriser le bruit.",
            en: "The random forest overfitted sparse local fall events. Natural splines capture smooth curvature in height and its interplay with diameter without memorizing noise.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites & prudence méthodologique", en: "Limitations & caveats" },
        items: [
          {
            fr: "Les métriques concernent principalement la parcelle Koto 6b ; une généralisation multi-parcelles exige un recalibrage.",
            en: "Metrics reflect plot Koto 6b specifically; generalizing to other plots requires recalibration.",
          },
          {
            fr: "La courbe interactive ci-dessous illustre la forme lisse des splines face à une forêt sur-ajustée.",
            en: "The interactive explorer illustrates smooth spline behavior versus an overfitted tree curve.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Confronter l’intuition métier à un test non paramétrique évite de bâtir des modèles complexes sur du bruit.",
            en: "Testing domain intuition with non-parametric inference prevents modeling around uninformative features.",
          },
          {
            fr: "Sur données terrain de taille modérée, la parcimonie surpasse régulièrement des ensembles profonds.",
            en: "On moderate field datasets, parsimonious models routinely outperform deep ensembles.",
          },
        ],
      },
    },
  },
  {
    slug: "recuit-simule-optimisation",
    title: {
      fr: "Benchmark d’optimisation combinatoire par Recuit Simulé",
      en: "Simulated Annealing Combinatorial Optimization Benchmark",
    },
    category: "software-ai",
    categoryLabel: { fr: "Optimisation & Python", en: "Optimization & Python" },
    year: "2026",
    context: {
      fr: "Exposé & benchmarks · TSP, MKP, Job-Shop",
      en: "Benchmarks & report · TSP, MKP, Job-Shop",
    },
    summary: {
      fr: "Évaluation chiffrée du recuit simulé en Python sur 3 problèmes NP-difficiles : TSP (45 villes), MKP (40×4 à 0,22 % du MILP exact) et Job-Shop ft06 (20/20 à l’optimum 55).",
      en: "Empirical Python benchmark of simulated annealing across 3 NP-hard problems: TSP (45 cities), MKP (40×4 within 0.22% of exact MILP), and Job-Shop ft06 (20/20 hits at optimum 55).",
    },
    stack: ["Python", "Simulated Annealing", "MILP", "2-opt", "LaTeX"],
    featured: true,
    caseStudy: {
      role: {
        fr: "Conception algorithmique, benchmarks Python & rapport LaTeX",
        en: "Algorithm design, Python benchmarking & LaTeX report",
      },
      status: { fr: "Achevé avec métriques complètes (2026)", en: "Completed with full metrics (2026)" },
      overview: [
        {
          fr: "Cette étude expérimentale compare la métaheuristique de recuit simulé (Simulated Annealing) face aux heuristiques gloutonnes, aux descentes locales itératives et aux bornes exactes (PL/MILP) sur trois problèmes classiques d’optimisation combinatoire.",
          en: "This experimental study benchmarks simulated annealing against greedy heuristics, local search, and exact LP/MILP bounds across three canonical combinatorial optimization problems.",
        },
        {
          fr: "Chaque configuration a été exécutée sur des séries répétées (temps d’exécution total de 102,6 s) avec sauvegarde structurée des résultats dans metrics_summary.json et génération automatique des 7 figures scientifiques.",
          en: "Every configuration was evaluated across repeated runs (102.6 s total runtime), recording structured metrics in metrics_summary.json and generating 7 publication figures.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Trois bancs d’essai NP-difficiles", en: "Three NP-hard testbeds" },
        paragraphs: [
          {
            fr: "L’architecture de voisinage et le traitement des contraintes se révèlent aussi déterminants que la loi de refroidissement géométrique T ← αT.",
            en: "Neighborhood design and constraint handling prove just as decisive as the geometric cooling schedule T ← αT.",
          },
        ],
        bullets: [
          {
            fr: "TSP (45 villes) : comparaison plus proche voisin, descente 2-opt, SA-swap, SA-2-opt et étude de sensibilité α ∈ {0,80 ; 0,90 ; 0,96 ; 0,99}.",
            en: "TSP (45 cities): nearest neighbor, 2-opt descent, SA-swap, SA-2-opt, and cooling-rate sweep α ∈ {0.80, 0.90, 0.96, 0.99}.",
          },
          {
            fr: "Sac à dos multidimensionnel MKP (40 objets, 4 dimensions) : SA avec pénalité vs SA avec réparation, confrontés à la borne LP (2 257,3) et à l’optimum exact MILP (2 225).",
            en: "Multidimensional knapsack MKP (40 items, 4 dims): penalty SA vs. repair SA compared to the LP bound (2,257.3) and exact MILP optimum (2,225).",
          },
          {
            fr: "Ordonnancement Job-Shop ft06 : comparaison SPT (120), MWKR (74), descente locale N1 et recuit simulé N1 face à l’optimum connu (55).",
            en: "Job-Shop scheduling ft06: SPT (120), MWKR (74), local search N1, and SA N1 against the known optimum (55).",
          },
        ],
      },
      results: {
        title: { fr: "Résultats expérimentaux mesurés", en: "Measured benchmark results" },
        metrics: [
          {
            label: { fr: "Job-Shop ft06 (SA)", en: "Job-Shop ft06 (SA)" },
            value: { fr: "20 / 20", en: "20 / 20" },
            detail: { fr: "Optimum exact 55 (gap 0,0 %)", en: "Exact optimum 55 (0.0% gap)" },
          },
          {
            label: { fr: "MKP 40×4 (SA réparation)", en: "MKP 40×4 (repair SA)" },
            value: "0,22 %",
            detail: { fr: "Gap moyen vs MILP exact (2 225)", en: "Mean gap vs. exact MILP (2,225)" },
          },
          {
            label: { fr: "TSP 45 villes (SA 2-opt)", en: "TSP 45 cities (SA 2-opt)" },
            value: "549,6",
            detail: { fr: "Min 539,4 vs Glouton 643,1", en: "Best 539.4 vs. Greedy 643.1" },
          },
          {
            label: { fr: "Sensibilité α = 0,99 (TSP)", en: "Cooling α = 0.99 (TSP)" },
            value: "548,4",
            detail: { fr: "Moyenne sur 819 paliers (668 ms)", en: "Mean over 819 steps (668 ms)" },
          },
        ],
        analysis: [
          {
            fr: "Sur le TSP, le simple changement de voisinage (swap → 2-opt) fait chuter la moyenne de 646,9 à 549,6. Sur le MKP, remplacer la pénalité par une réparation faisable divise l’écart moyen à l’optimum par plus de 12 (2,69 % → 0,22 %), contre 8,76 % pour le glouton. Sur ft06, la descente locale reste bloquée à 70,5 en moyenne (28,2 % d’écart, 0/20 succès), tandis que le recuit simulé atteint 55 sur les 20 exécutions.",
            en: "On TSP, upgrading the neighborhood (swap → 2-opt) cuts mean cost from 646.9 to 549.6. On MKP, feasible repair cuts the mean optimality gap by over 12× compared to penalty SA (2.69% → 0.22%) versus 8.76% greedy. On ft06, local search stalls at 70.5 (28.2% gap, 0/20 optimum hits), while SA hits 55 in 20 out of 20 runs.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites & compromis calcul", en: "Limitations & compute trade-offs" },
        items: [
          {
            fr: "Un refroidissement très lent (α = 0,99) améliore faiblement la moyenne sur TSP (548,4 vs 549,6) mais multiplie le temps de calcul par plus de 2.",
            en: "Very slow cooling (α = 0.99) yields marginal TSP improvement (548.4 vs. 549.6) while more than doubling runtime.",
          },
          {
            fr: "Sur les instances MKP de taille modérée (40×4), un solveur MILP exact reste compétitif (~3,15 s) lorsqu’une preuve d’optimalité est exigée.",
            en: "For moderate MKP sizes (40×4), exact MILP remains competitive (~3.15 s) when provable optimality is required.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Le choix du voisinage et de la réparation de faisabilité prime largement sur le réglage marginal de la température.",
            en: "Neighborhood geometry and feasibility repair matter far more than micro-tuning temperature schedules.",
          },
          {
            fr: "Comparer systématiquement contre une borne exacte (LP/MILP) quantifie honnêtement la qualité réelle d’une heuristique.",
            en: "Benchmarking against exact LP/MILP bounds honestly quantifies true heuristic quality.",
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
      role: { fr: "Analyste Data — Projet ClimAdapt-Agri", en: "Data Analyst — ClimAdapt-Agri Project" },
      status: { fr: "Actif depuis 2024", en: "Active since 2024" },
      overview: [
        {
          fr: "Le projet ClimAdapt-Agri au laboratoire LSIMA (ENSGMM / UNSTIM) étudie la vulnérabilité des rendements agricoles face aux variations climatiques locales à partir de relevés météorologiques et couches géospatiales.",
          en: "ClimAdapt-Agri at the LSIMA Lab (ENSGMM / UNSTIM) studies crop-yield vulnerability under local climate shifts using weather stations and geospatial layers.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Pipeline géospatial & ML", en: "Geospatial & ML pipeline" },
        paragraphs: [
          {
            fr: "Un travail d’harmonisation spatio-temporelle précède l’entraînement : alignement de systèmes de projection sous QGIS, valeurs manquantes et ingénierie de variables agro-climatiques.",
            en: "Spatio-temporal harmonization precedes training: coordinate alignment in QGIS, missing-data handling, and agro-climatic feature engineering.",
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
            fr: "Modélisation XGBoost pour capturer les interactions non linéaires climat × zone.",
            en: "XGBoost modeling capturing non-linear climate × zone interactions.",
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
            fr: "L’harmonisation des données porte l’essentiel du gain de fiabilité : une mauvaise correspondance spatiale dégrade davantage la prévision que le réglage d’hyperparamètres.",
            en: "Data harmonization drives most reliability gains: poor spatial matching degrades forecast quality more than hyperparameter tuning.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites connues", en: "Known limitations" },
        items: [
          {
            fr: "La couverture spatiale inégale des capteurs impose de surveiller les erreurs hors zones denses.",
            en: "Uneven station density requires careful monitoring of out-of-region error.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Une chaîne géospatiale propre est indispensable à toute modélisation climatique crédible.",
            en: "Sound geospatial pipelines are mandatory for credible climate modeling.",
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
      fr: "Plateforme mobile connectant urgences médicales et disponibilité de sang. Lead Tech : 3e sur 21 projets africains (score 84,4 %).",
      en: "Mobile platform connecting medical emergencies with blood availability. Lead Tech: 3rd out of 21 African teams (score 84.4%).",
    },
    stack: ["Flutter", "Dart", "Firebase", "Architecture temps réel"],
    featured: true,
    caseStudy: {
      role: { fr: "Lead Tech & Architecte Flutter / Firebase", en: "Lead Tech & Flutter / Firebase Architect" },
      status: { fr: "Lauréat hackathon (2026)", en: "Hackathon laureate (2026)" },
      overview: [
        {
          fr: "Conçue pour le hackathon continental Flufithon 2026, VitalLink réduit le temps critique nécessaire pour localiser des donneurs compatibles ou des stocks de sang disponibles lors d’une urgence.",
          en: "Built for the continental Flufithon 2026 hackathon, VitalLink shortens the critical window required to match compatible blood donors or stock during emergencies.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Conception orientée urgence", en: "Emergency-first engineering" },
        paragraphs: [
          {
            fr: "L’architecture Flutter + Firebase privilégie une propagation quasi instantanée des alertes et un parcours lisible sous stress.",
            en: "The Flutter + Firebase architecture prioritizes near-instant alert propagation and a low-friction UX.",
          },
        ],
        bullets: [
          {
            fr: "Coordination technique complète du prototype jusqu’à la soutenance.",
            en: "Led technical execution end-to-end from prototype to jury defense.",
          },
          {
            fr: "Synchronisation temps réel des requêtes urgentes via Firebase.",
            en: "Real-time synchronization of emergency requests via Firebase.",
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
            fr: "Le jury a salué l’adéquation au besoin sanitaire local, la démo bout-en-bout et la propreté de l’implémentation.",
            en: "The jury highlighted local healthcare relevance, live demo reliability, and clean mobile engineering.",
          },
        ],
      },
      limitations: {
        title: { fr: "Étapes vers la production hospitalière", en: "Path to hospital deployment" },
        items: [
          {
            fr: "Exigerait un cadre réglementaire de vérification des centres de transfusion et une gouvernance stricte des données de santé.",
            en: "Would require regulatory onboarding of blood banks and strict medical-data governance.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Livrer un produit démonstratif solide en temps contraint en guidant les choix d’architecture.",
            en: "Shipping a solid working product under tight deadlines while leading architecture decisions.",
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
          fr: "Projet final de la certification Deep Learning & Vision par Ordinateur (AfriAI Solutions). Au-delà de l’inférence brute avec YOLOv8, l’accent a été mis sur les faux positifs/négatifs et la calibration du seuil de confiance.",
          en: "Final capstone for AfriAI Solutions Deep Learning & Computer Vision certification, centered on false-positive/negative taxonomy and confidence calibration.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Évaluation contrôlée avant/après", en: "Controlled before/after protocol" },
        paragraphs: [
          {
            fr: "Chaque réglage a été évalué sur les mêmes séquences vidéo afin d’éviter toute illusion de progrès visuelle.",
            en: "Every adjustment was evaluated on identical video sequences to prevent cherry-picked impressions.",
          },
        ],
        bullets: [
          {
            fr: "Calibration des seuils de confiance et NMS pour arbitrer précision vs rappel.",
            en: "Confidence and NMS threshold tuning balancing precision against recall.",
          },
          {
            fr: "Taxonomie d’erreurs (occlusions, flou de mouvement, petits objets).",
            en: "Error taxonomy spanning occlusions, motion blur, and small objects.",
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
            fr: "Ajuster le seuil selon le coût asymétrique des erreurs améliore sensiblement la pertinence opérationnelle sans réentraîner le réseau.",
            en: "Tuning thresholds to real error costs improves operational usefulness without retraining.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites identifiées", en: "Identified limitations" },
        items: [
          {
            fr: "Sensibilité aux fortes variations lumineuses et changements de domaine hors jeu d’entraînement.",
            en: "Sensitivity to domain shifts and severe lighting changes outside training data.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Inspecter méthodiquement les modes d’échec compte autant que l’entraînement lui-même.",
            en: "Systematic failure-mode inspection matters as much as training loops.",
          },
        ],
      },
    },
  },
  {
    slug: "options-rainbow-eds",
    title: {
      fr: "Options Rainbow sous volatilité & corrélation locales (EDS 2D)",
      en: "Rainbow Options under Local Volatility & Correlation (2D SDEs)",
    },
    category: "data-science",
    categoryLabel: { fr: "Finance quantitative", en: "Quantitative Finance" },
    year: "2026–2027",
    context: {
      fr: "Protocole de recherche · ENSGMM",
      en: "Research protocol · ENSGMM",
    },
    summary: {
      fr: "Intégration numérique d’EDS bidimensionnelles (Euler–Maruyama vs Milstein 2D + aire de Lévy de Wiktorsson) pour tarifer et couvrir une option Rainbow multi-actifs.",
      en: "Numerical integration of 2D SDEs (Euler–Maruyama vs. 2D Milstein with Wiktorsson Lévy area) for pricing and hedging multi-asset Rainbow options.",
    },
    stack: ["Stochastic Calculus", "Monte Carlo", "2D SDEs", "Milstein", "LaTeX"],
    featured: true,
    caseStudy: {
      role: {
        fr: "Rédaction du protocole scientifique & formulation mathématique",
        en: "Research protocol authoring & mathematical formulation",
      },
      status: { fr: "Protocole rédigé (2026–2027)", en: "Protocol drafted (2026–2027)" },
      overview: [
        {
          fr: "Lorsqu’une option européenne Rainbow sur le maximum de deux actifs risqués max(S₁, S₂, K) − K évolue sous volatilité et corrélation locales (Dupire / Langnau / Guyon), aucune formule fermée n’existe : il faut intégrer numériquement un système d’EDS bidimensionnelles non commutatives.",
          en: "When a European Rainbow call max(S₁, S₂, K) − K trades under local volatility and local correlation (Dupire / Langnau / Guyon), no closed-form price exists and non-commutative 2D SDEs must be integrated numerically.",
        },
        {
          fr: "Ce protocole corrige trois limites identifiées dans la littérature de base (Moussa Djibril & Polimatidi, 2013) : cohérence de l’actualisation risque-neutre, approximation rigoureuse de l’aire de Lévy et estimation directe des Deltas de couverture.",
          en: "This protocol addresses three gaps in the baseline literature (Moussa Djibril & Polimatidi, 2013): risk-neutral discounting consistency, principled Lévy-area simulation, and direct Monte Carlo Delta estimation.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Programme méthodologique (O1–O5)", en: "Research objectives (O1–O5)" },
        paragraphs: [
          {
            fr: "Validation d’abord face à la formule fermée exacte de Stulz (1982) à paramètres constants, avant passage aux régimes de corrélation locale positive, négative et alternée.",
            en: "Algorithms are first validated against the exact Stulz (1982) closed form at constant parameters before analyzing positive, negative, and alternating local-correlation regimes.",
          },
        ],
        bullets: [
          {
            fr: "Reformulation sous mesure martingale équivalente (Girsanov, ellipticité uniforme, Novikov).",
            en: "Equivalent martingale-measure reformulation (Girsanov, uniform ellipticity, Novikov).",
          },
          {
            fr: "Comparaison Euler–Maruyama (ordre fort 1/2), Milstein 2D par sous-discrétisation et série de Fourier tronquée avec correction de queue (Wiktorsson, 2001).",
            en: "Comparison of Euler–Maruyama (strong order 1/2), sub-stepped 2D Milstein, and Wiktorsson (2001) Fourier-tail Lévy-area simulation.",
          },
          {
            fr: "Estimateurs Monte Carlo directs des Deltas et du risque de corrélation (CRN & pathwise) avec variables antithétiques et variable de contrôle Black–Scholes 2D.",
            en: "Direct Monte Carlo Deltas and correlation risk (CRN & pathwise) paired with antithetic variates and 2D Black–Scholes control variates.",
          },
        ],
      },
      results: {
        title: { fr: "Périmètre & jalons du protocole", en: "Protocol scope & milestones" },
        metrics: [
          {
            label: { fr: "Objectifs structurés", en: "Structured objectives" },
            value: "O1 – O5",
            detail: { fr: "Théorie → Milstein 2D → Hedging", en: "Theory → 2D Milstein → Hedging" },
          },
          {
            label: { fr: "Référence analytique", en: "Analytical benchmark" },
            value: "Stulz 1982",
            detail: { fr: "Prix & Deltas bivariés exacts", en: "Exact bivariate price & Deltas" },
          },
          {
            label: { fr: "Schémas comparés", en: "Schemes compared" },
            value: "3",
            detail: { fr: "Euler · Milstein · Wiktorsson", en: "Euler · Milstein · Wiktorsson" },
          },
        ],
        analysis: [
          {
            fr: "Le protocole formalise les conditions de Lipschitz, la croissance linéaire et l’arbitrage précision forte / coût de calcul indispensable au Delta-hedging discret.",
            en: "The protocol formalizes Lipschitz/linear-growth conditions and the strong-error versus runtime trade-off central to discrete Delta-hedging.",
          },
        ],
      },
      limitations: {
        title: { fr: "Hypothèses & statut", en: "Assumptions & status" },
        items: [
          {
            fr: "Hypothèse de marché continu sans coûts de transaction ni sauts ; les résultats numériques finaux relèvent de la phase d’implémentation du mémoire.",
            en: "Assumes continuous frictionless markets without jumps; final empirical tables belong to the upcoming thesis implementation phase.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Capacité à auditer un article mathématique, identifier des incohérences d’actualisation et concevoir un protocole numérique rigoureux.",
            en: "Demonstrates ability to audit mathematical literature, spot discounting bugs, and specify rigorous numerical benchmarks.",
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
          fr: "Modélisation de la probabilité de défaut de paiement sur un portefeuille de 30 000 clients (22 % de défauts), avec pondération des classes et feature engineering métier.",
          en: "Modeling payment default probability across 30,000 clients (22% defaults) with class weighting and domain feature engineering.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Sélection rigoureuse & diagnostics", en: "Selection & diagnostic checks" },
        paragraphs: [
          {
            fr: "Les hypothèses structurelles du modèle interprétable ont été contrôlées avant comparaison aux méthodes pénalisées et ensemblistes.",
            en: "Structural assumptions of the interpretable baseline were checked prior to comparing against regularized and ensemble methods.",
          },
        ],
        bullets: [
          {
            fr: "Sélection parcimonieuse par critère BIC : 14 variables retenues.",
            en: "Parsimonious BIC selection retaining 14 predictors.",
          },
          {
            fr: "Contrôles VIF, linéarité du logit (Box-Tidwell) et points influents (distances de Cook).",
            en: "VIF, logit linearity (Box-Tidwell), and influential points (Cook’s distance).",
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
            fr: "L’écart limité entre la régression logistique bien diagnostiquée et des ensembles complexes confirme l’intérêt de l’explicabilité directe en risque crédit.",
            en: "The narrow gap between a diagnosed logistic model and complex ensembles reinforces explainability in credit risk.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites & vigilances", en: "Limitations & caveats" },
        items: [
          {
            fr: "L’utilité opérationnelle dépend du seuil métier arbitrant défauts manqués vs refus injustifiés.",
            en: "Operational utility depends on the business threshold balancing missed defaults against false rejections.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Vérifier Box-Tidwell, VIF et Cook transforme un score en outil auditable.",
            en: "Checking Box-Tidwell, VIF, and Cook’s distance turns a score into an auditable tool.",
          },
        ],
      },
    },
  },
  {
    slug: "keke-benin-demo-pipeline",
    title: {
      fr: "KEKE BÉNIN & Pipeline Python automatisé de démo vidéo",
      en: "KEKE BÉNIN & Automated Python Video Demo Pipeline",
    },
    category: "mobile-products",
    categoryLabel: { fr: "Produit & Automatisation", en: "Product & Automation" },
    year: "2026",
    context: {
      fr: "Super-app & scripts Python · 16:9",
      en: "Super-app & Python scripts · 16:9",
    },
    summary: {
      fr: "Super-application béninoise (mobilité, livraison, portefeuille Mobile Money via FedaPay) accompagnée d’un pipeline Python générant la démo vidéo complète (02:29).",
      en: "Beninese super-app (mobility, delivery, Mobile Money wallet via FedaPay) paired with an automated Python pipeline rendering the guided 02:29 demo video.",
    },
    stack: ["Python", "Automation", "Voiceover & ASS Subtitles", "Mobile Money / FedaPay"],
    featured: true,
    caseStudy: {
      role: { fr: "Ingénierie logicielle & automatisation média Python", en: "Software engineering & Python media automation" },
      status: { fr: "Démo rendue (02:29, 16:9)", en: "Demo rendered (02:29, 16:9)" },
      overview: [
        {
          fr: "KEKE BÉNIN réunit mobilité urbaine, commande de repas et supermarchés, livraison par coursier et portefeuille compatible Mobile Money (MTN MoMo, Moov Money, Celtiis Cash via FedaPay).",
          en: "KEKE BÉNIN combines urban mobility, food/grocery ordering, courier delivery, and a Mobile Money wallet (MTN MoMo, Moov Money, Celtiis Cash via FedaPay).",
        },
        {
          fr: "Pour industrialiser la démonstration produit, un pipeline Python dédié analyse automatiquement la capture brute, génère la voix off et la musique de fond, synchronise les sous-titres .ass et rend la vidéo YouTube 16:9 finale.",
          en: "To streamline product demos, a dedicated Python pipeline analyzes raw screen recordings, generates voiceover and background audio, syncs .ass subtitles, and renders the final 16:9 video.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Pipeline automatisé en 4 scripts", en: "4-script automated pipeline" },
        paragraphs: [
          {
            fr: "Toute la post-production est pilotée par configuration déclarative (demo_config.py) afin de regénérer proprement la démo à chaque évolution de l’application.",
            en: "All post-production is driven declaratively by demo_config.py so demos can be regenerated whenever the app evolves.",
          },
        ],
        bullets: [
          {
            fr: "analyze_video.py : inspection des frames clés et synthèse du mouvement (motion_summary.json).",
            en: "analyze_video.py: keyframe extraction and motion summary (motion_summary.json).",
          },
          {
            fr: "generate_voiceover.py & generate_bgm.py : piste vocale segmentée et musique d’ambiance.",
            en: "generate_voiceover.py & generate_bgm.py: segmented voiceover and background audio generation.",
          },
          {
            fr: "render_demo.py : assemblage final, sous-titres .ass et planche de vérification visuelle.",
            en: "render_demo.py: final compositing, .ass subtitles, and visual verification sheet.",
          },
        ],
      },
      results: {
        title: { fr: "Livrables produits", en: "Produced deliverables" },
        metrics: [
          {
            label: { fr: "Durée finale", en: "Final runtime" },
            value: "02:29",
            detail: { fr: "Format YouTube 16:9", en: "16:9 YouTube format" },
          },
          {
            label: { fr: "Chapitres guidés", en: "Guided chapters" },
            value: "7",
            detail: { fr: "Accueil → FedaPay → Profil", en: "Home → FedaPay → Profile" },
          },
          {
            label: { fr: "Scripts Python", en: "Python scripts" },
            value: "5",
            detail: { fr: "Pipeline reproductible", en: "Reproducible pipeline" },
          },
        ],
        analysis: [
          {
            fr: "Automatiser le montage d’une démo logicielle garantit une cohérence exacte entre le produit livré, le script narratif et les sous-titres.",
            en: "Automating product demo assembly keeps the shipped app, narration, and subtitles cleanly synchronized.",
          },
        ],
      },
      limitations: {
        title: { fr: "Périmètre", en: "Scope note" },
        items: [
          {
            fr: "Les modules « Transport urbain et Covoiturage » y figurent explicitement en statut bientôt disponibles.",
            en: "Urban transport and carpooling screens are clearly flagged as coming soon in the walkthrough.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "L’automatisation Python s’applique tout autant à la communication produit qu’aux pipelines de données.",
            en: "Python automation accelerates product storytelling just as effectively as data engineering.",
          },
        ],
      },
    },
  },

  // =========================================================================
  // 14 PROJETS SUPPLÉMENTAIRES (catalogue complet /projects & /en/projects)
  // =========================================================================
  {
    slug: "modeles-comptage-zeros",
    title: {
      fr: "Arrestations, dissuasion pénale & excès de zéros (N = 2 725)",
      en: "Arrests, Deterrence & Excess Zeros (N = 2,725)",
    },
    category: "data-science",
    categoryLabel: { fr: "Économétrie", en: "Econometrics" },
    year: "2026",
    context: {
      fr: "Étude empirique · R & LaTeX",
      en: "Empirical study · R & LaTeX",
    },
    summary: {
      fr: "Comparaison de 7 spécifications de comptage (72,3 % de zéros, sans avgsen) : Hurdle-NB meilleur AIC (4 252,44, 1 970 zéros exacts) et ZINB restreint meilleur BIC (4 349,94).",
      en: "Benchmark of 7 count specifications (72.3% zeros, excluding avgsen): Hurdle-NB wins AIC (4,252.44, exact 1,970 zeros) and restricted ZINB wins BIC (4,349.94).",
    },
    stack: ["R", "glmmTMB", "Vuong", "Cameron-Trivedi", "LaTeX"],
    featured: false,
    caseStudy: {
      role: { fr: "Modélisation économétrique & rapport LaTeX", en: "Econometric modeling & LaTeX report" },
      status: { fr: "Achevé (2026)", en: "Completed (2026)" },
      overview: [
        {
          fr: "Étude complète des déterminants du nombre d’arrestations sur N = 2 725 individus présentant un fort excès de zéros (1 970 zéros, soit 72,3 %) et une surdispersion marquée.",
          en: "Full study of arrest counts across N = 2,725 individuals exhibiting strong excess zeros (1,970 zeros, 72.3%) and overdispersion.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Batterie de 5 tests éliminatoires", en: "5-test sequential selection" },
        paragraphs: [
          {
            fr: "Après retrait de la covariable avgsen (multicolinéarité VIF), sept spécifications ont été confrontées sur les critères d’information et l’adéquation par classe {0, 1, 2, 3, 4, 5+}.",
            en: "After dropping avgsen for VIF diagnostics, seven specifications were compared across information criteria and bin-level fit {0, 1, 2, 3, 4, 5+}.",
          },
        ],
        bullets: [
          {
            fr: "Cameron-Trivedi : φ̂ = 1,502 (z = 4,1118, p = 1,96×10⁻⁵) → rejet net de Poisson.",
            en: "Cameron-Trivedi: φ̂ = 1.502 (z = 4.1118, p = 1.96×10⁻⁵) → rejects Poisson.",
          },
          {
            fr: "Tests LR : Poisson vs NB (χ² = 183,26), ZIP vs ZINB (χ² = 69,81), Hurdle-P vs Hurdle-NB (χ² = 90,98).",
            en: "LR tests: Poisson vs. NB (χ² = 183.26), ZIP vs. ZINB (χ² = 69.81), Hurdle-P vs. Hurdle-NB (χ² = 90.98).",
          },
          {
            fr: "Test de Vuong (NB vs ZINB restreint) : V_BIC = −2,3326 (p = 0,00983) en faveur du double régime.",
            en: "Vuong test (NB vs. restricted ZINB): V_BIC = −2.3326 (p = 0.00983) favoring two-part structure.",
          },
        ],
      },
      results: {
        title: { fr: "Résultats mesurés (N = 2 725)", en: "Measured results (N = 2,725)" },
        metrics: [
          {
            label: { fr: "Hurdle-NB (AIC)", en: "Hurdle-NB (AIC)" },
            value: "4 252,44",
            detail: { fr: "ℓ = −2 107,22 · 1 970,0 zéros", en: "ℓ = −2,107.22 · 1,970.0 zeros" },
          },
          {
            label: { fr: "ZINB restreint (BIC)", en: "Restricted ZINB (BIC)" },
            value: "4 349,94",
            detail: { fr: "K = 16 paramètres", en: "K = 16 parameters" },
          },
          {
            label: { fr: "Poisson χ² ajustement", en: "Poisson χ² fit" },
            value: "420,26",
            detail: { fr: "vs 21,57 (NB2) · 23,86 (ZINB)", en: "vs. 21.57 (NB2) · 23.86 (ZINB)" },
          },
        ],
        analysis: [
          {
            fr: "L’effet des condamnations passées et du revenu légal demeure robuste à travers les quatre familles de modèles, contrairement à l’emploi qui varie selon la spécification.",
            en: "Prior convictions and legal income stay robust across all four model families, whereas employment effects shift with specification.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites", en: "Limitations" },
        items: [
          {
            fr: "Données observationnelles : les estimations décrivent des associations robustes sans garantie de causalité stricte.",
            en: "Observational data reveal robust associations rather than strict causality.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "AIC et BIC arbitrent différemment entre restitution exacte des zéros (Hurdle-NB) et parcimonie (ZINB restreint).",
            en: "AIC and BIC weigh exact zero matching (Hurdle-NB) differently against parsimony (restricted ZINB).",
          },
        ],
      },
    },
  },
  {
    slug: "analyse-survie-telco",
    title: {
      fr: "Analyse de survie · Résiliation télécom (N = 7 032)",
      en: "Survival Analysis · Telecom Churn (N = 7,032)",
    },
    category: "data-science",
    categoryLabel: { fr: "Biostat & Survie", en: "Survival Analysis" },
    year: "2026",
    context: {
      fr: "IBM Telco Churn · R & LaTeX",
      en: "IBM Telco Churn · R & LaTeX",
    },
    summary: {
      fr: "Modélisation du temps avant résiliation (73,42 % censurés) : Cox épuré (C = 0,847, HR = 0,034 sur contrat 2 ans), test de Schoenfeld et modèle Log-normal (AIC = 17 963,16).",
      en: "Time-to-churn modeling (73.42% right-censored): clean Cox (C = 0.847, HR = 0.034 for 2-year contract), Schoenfeld test, and Log-normal AFT (AIC = 17,963.16).",
    },
    stack: ["R", "Kaplan-Meier", "Cox PH", "Log-normal AFT", "RMST"],
    featured: false,
    caseStudy: {
      role: { fr: "Analyse statistique multivariée (examen)", en: "Multivariate statistical analysis" },
      status: { fr: "Achevé (2026)", en: "Completed (2026)" },
      overview: [
        {
          fr: "Étude du temps jusqu’à résiliation sur 7 032 abonnés (IBM Telco Customer Churn) dont 73,42 % sont censurés à droite.",
          en: "Modeling time-to-churn across 7,032 subscribers (IBM Telco Customer Churn) with 73.42% right-censoring.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Démarche de validation", en: "Validation workflow" },
        paragraphs: [
          {
            fr: "Le retrait de la facture mensuelle (VIF = 8,66) ramène tous les facteurs d’inflation de variance sous 1,93 avant l’ajustement de Kaplan-Meier, Cox et des modèles paramétriques AFT.",
            en: "Removing monthly charges (VIF = 8.66) lowers every VIF below 1.93 prior to fitting Kaplan-Meier, Cox PH, and parametric AFT specifications.",
          },
        ],
        bullets: [
          {
            fr: "Courbes de Kaplan-Meier stratifiées par type de contrat et options de sécurité.",
            en: "Kaplan-Meier curves stratified by contract duration and security add-ons.",
          },
          {
            fr: "Vérification formelle de la proportionnalité des risques par test de Schoenfeld.",
            en: "Formal proportional-hazards check via Schoenfeld residuals.",
          },
        ],
      },
      results: {
        title: { fr: "Résultats mesurés", en: "Measured results" },
        metrics: [
          {
            label: { fr: "Concordance Cox (C)", en: "Cox concordance (C)" },
            value: "0,847",
            detail: { fr: "Après épuration VIF (< 1,93)", en: "Post-VIF pruning (< 1.93)" },
          },
          {
            label: { fr: "HR contrat 2 ans", en: "2-year contract HR" },
            value: "0,034",
            detail: { fr: "Forte baisse du risque", en: "Strong churn reduction" },
          },
          {
            label: { fr: "Log-normal (AIC)", en: "Log-normal (AIC)" },
            value: "17 963,16",
            detail: { fr: "Schoenfeld rejeté (p < 2×10⁻¹⁶)", en: "Schoenfeld rejected (p < 2×10⁻¹⁶)" },
          },
          {
            label: { fr: "RMST(72) estimée", en: "Estimated RMST(72)" },
            value: "21,9–71,8",
            detail: { fr: "Mois selon profil client", en: "Months by customer profile" },
          },
        ],
        analysis: [
          {
            fr: "La violation de proportionnalité détectée par Schoenfeld justifie le basculement vers un modèle paramétrique Log-normal interprété en durée moyenne restreinte RMST(72).",
            en: "Proportional-hazards rejection motivates switching to a parametric Log-normal model interpreted via 72-month RMST.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites", en: "Limitations" },
        items: [
          {
            fr: "La censure administrative à 72 mois borne l’estimation directe des médianes de survie pour les profils les plus fidèles.",
            en: "Administrative censoring at 72 months limits median survival estimation for loyal cohorts.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Ne jamais conserver un modèle de Cox sans vérifier les résidus de Schoenfeld.",
            en: "Never deploy a Cox model without testing Schoenfeld residuals.",
          },
        ],
      },
    },
  },
  {
    slug: "variables-instrumentales-2sls",
    title: {
      fr: "Variables instrumentales (2SLS) · Productivité & PIB (165 pays)",
      en: "Instrumental Variables (2SLS) · Productivity & GDP (165 Countries)",
    },
    category: "data-science",
    categoryLabel: { fr: "Inférence causale", en: "Causal Inference" },
    year: "2026",
    context: {
      fr: "WDI 2015–2022 · R & LaTeX",
      en: "WDI 2015–2022 · R & LaTeX",
    },
    summary: {
      fr: "Estimation causale de l’élasticité productivité agricole → PIB/habitant (165 pays) par 2SLS : instruments pertinents (F = 17,03, Sargan p = 0,9903), élasticité +0,8111 vs +0,6489 MCO.",
      en: "Causal elasticity of agricultural productivity → GDP per capita (165 countries) via 2SLS: strong instruments (F = 17.03, Sargan p = 0.9903), +0.8111 vs. +0.6489 OLS.",
    },
    stack: ["R", "2SLS", "Sargan", "HC1", "World Bank WDI"],
    featured: false,
    caseStudy: {
      role: { fr: "Économétrie causale & rapport reproductible", en: "Causal econometrics & reproducible report" },
      status: { fr: "Achevé (2026)", en: "Completed (2026)" },
      overview: [
        {
          fr: "Sur N = 165 pays (World Development Indicators, 2015–2022), cette étude corrige l’endogénéité entre productivité du travail agricole et PIB réel par habitant grâce aux variables instrumentales (latitude absolue et terres arables).",
          en: "Across N = 165 countries (WDI 2015–2022), this study addresses endogeneity between agricultural labor productivity and real GDP per capita using absolute latitude and arable land as instruments.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Identification & tests d’instruments", en: "Identification & instrument tests" },
        paragraphs: [
          {
            fr: "Les erreurs standards robustes à l’hétéroscédasticité (HC1) accompagnent la comparaison MCO contre doubles moindres carrés (2SLS).",
            en: "Heteroskedasticity-robust standard errors (HC1) accompany the OLS versus two-stage least squares (2SLS) comparison.",
          },
        ],
        bullets: [
          {
            fr: "Pertinence de 1re étape : F = 17,03 (p = 2,0×10⁻⁷), au-dessus du seuil usuel de 10.",
            en: "First-stage relevance: F = 17.03 (p = 2.0×10⁻⁷), well above Stock-Yogo rule of thumb.",
          },
          {
            fr: "Sur-identification (test de Sargan) : p = 0,9903, cohérence mutuelle des deux instruments.",
            en: "Overidentification (Sargan test): p = 0.9903 confirming mutual instrument consistency.",
          },
        ],
      },
      results: {
        title: { fr: "Résultats mesurés", en: "Measured results" },
        metrics: [
          {
            label: { fr: "Pays couverts", en: "Countries covered" },
            value: { fr: "165 pays", en: "165 countries" },
            detail: { fr: "Fenêtre WDI 2015–2022", en: "WDI 2015–2022 window" },
          },
          {
            label: { fr: "Élasticité 2SLS (HC1)", en: "2SLS elasticity (HC1)" },
            value: "+0,8111",
            detail: { fr: "vs +0,6489 en MCO", en: "vs. +0.6489 OLS" },
          },
          {
            label: { fr: "Test F / Sargan", en: "First-stage F / Sargan" },
            value: "17,03",
            detail: { fr: "Sargan p = 0,9903", en: "Sargan p = 0.9903" },
          },
        ],
        analysis: [
          {
            fr: "La correction par 2SLS relève l’élasticité estimée de +0,6489 à +0,8111 (p = 4,4×10⁻¹³), cohérente avec un biais d’atténuation ou d’erreur de mesure.",
            en: "2SLS shifts the estimated elasticity upward from +0.6489 to +0.8111 (p = 4.4×10⁻¹³), consistent with attenuation or measurement bias.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites", en: "Limitations" },
        items: [
          {
            fr: "La restriction d’exclusion des instruments géographiques reste une hypothèse structurelle non testable directement.",
            en: "The exclusion restriction on geographic instruments remains an untestable structural assumption.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Un test F fort et Sargan non rejeté sont nécessaires, mais ne dispensent jamais d’une discussion économique honnête.",
            en: "Strong F and passing Sargan are necessary checks, never substitutes for honest domain reasoning.",
          },
        ],
      },
    },
  },
  {
    slug: "panel-afrique-subsaharienne",
    title: {
      fr: "Données de panel · Numérique & PIB (40 pays, 2008–2022)",
      en: "Panel Data · Digital Adoption & GDP (40 Countries, 2008–2022)",
    },
    category: "data-science",
    categoryLabel: { fr: "Économétrie panel", en: "Panel Econometrics" },
    year: "2026",
    context: {
      fr: "Afrique subsaharienne · 582 obs.",
      en: "Sub-Saharan Africa · 582 obs.",
    },
    summary: {
      fr: "Panel de 40 pays (N = 582) : Hausman (χ² = 15,90, p = 0,0071) retient les effets fixes doubles sous Arellano et Driscoll-Kraay ; l’investissement inverse son signe (−0,0082 → +0,0046).",
      en: "40-country panel (N = 582): Hausman (χ² = 15.90, p = 0.0071) selects two-way fixed effects with Arellano & Driscoll-Kraay SEs; investment flips sign (−0.0082 → +0.0046).",
    },
    stack: ["R", "Fixed Effects", "Hausman", "Arellano", "Driscoll-Kraay"],
    featured: false,
    caseStudy: {
      role: { fr: "Modélisation panel & inférence robuste", en: "Panel modeling & robust inference" },
      status: { fr: "Achevé (2026)", en: "Completed (2026)" },
      overview: [
        {
          fr: "Analyse de la relation entre accès Internet, téléphonie mobile, investissement et PIB réel par habitant sur n = 40 pays d’Afrique subsaharienne (2008–2022, N = 582 observations).",
          en: "Studying the relationship between internet access, mobile subscriptions, investment, and real GDP per capita across n = 40 Sub-Saharan African countries (2008–2022, N = 582 obs.).",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Sélection de spécification", en: "Model selection tests" },
        paragraphs: [
          {
            fr: "Les tests de Fisher (F = 632,38 et F = 1,72) et de Hausman (χ² = 15,90, p = 0,0071) imposent le modèle à effets fixes doubles corrigé pour l’hétéroscédasticité et la dépendance transversale.",
            en: "Fisher tests (F = 632.38 and F = 1.72) plus Hausman (χ² = 15.90, p = 0.0071) select two-way fixed effects with robust covariance corrections.",
          },
        ],
        bullets: [
          {
            fr: "Corrections d’Arellano et de Driscoll-Kraay sur les erreurs standards.",
            en: "Arellano and Driscoll-Kraay robust standard errors.",
          },
          {
            fr: "Contrôle de l’hétérogénéité inobservée pays et des chocs temporels communs.",
            en: "Controls for time-invariant country heterogeneity and common time shocks.",
          },
        ],
      },
      results: {
        title: { fr: "Résultats mesurés", en: "Measured results" },
        metrics: [
          {
            label: { fr: "Dimension panel", en: "Panel dimensions" },
            value: { fr: "40 pays", en: "40 countries" },
            detail: { fr: "582 observations (2008–2022)", en: "582 obs. (2008–2022)" },
          },
          {
            label: { fr: "Effet investissement", en: "Investment coefficient" },
            value: "+0,0046",
            detail: { fr: "vs −0,0082 MCO empilés", en: "vs. −0.0082 pooled OLS" },
          },
          {
            label: { fr: "Téléphonie mobile", en: "Mobile adoption" },
            value: "+0,0033",
            detail: { fr: "Hausman p = 0,0071", en: "Hausman p = 0.0071" },
          },
        ],
        analysis: [
          {
            fr: "Le renversement de signe de l’investissement entre MCO empilés (−0,0082) et effets fixes doubles (+0,0046) illustre concrètement le biais des effets inobservés.",
            en: "The sign reversal for investment from pooled OLS (−0.0082) to two-way fixed effects (+0.0046) clearly demonstrates omitted-heterogeneity bias.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites", en: "Limitations" },
        items: [
          {
            fr: "Les effets fixes neutralisent l’hétérogénéité constante mais ne règlent pas toute causalité inverse potentielle.",
            en: "Fixed effects remove constant heterogeneity without eliminating all reverse-causality risks.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "L’oubli des effets fixes peut inverser le signe même d’une conclusion économique.",
            en: "Ignoring fixed effects can literally flip the sign of an empirical conclusion.",
          },
        ],
      },
    },
  },
  {
    slug: "nmes1988-visites-medicales",
    title: {
      fr: "NMES1988 · Modélisation des visites médicales",
      en: "NMES1988 · Medical Visit Count Modeling",
    },
    category: "data-science",
    categoryLabel: { fr: "Biostatistique", en: "Biostatistics" },
    year: "2026",
    context: {
      fr: "ENSGMM · R & emmeans",
      en: "ENSGMM · R & emmeans",
    },
    summary: {
      fr: "Comparaison de 6 modèles de comptage (Poisson, NB, ZIP, ZINB, Hurdle-Poisson, Hurdle-NB) pour séparer non-recours aux soins et fréquence des consultations.",
      en: "Comparison of 6 count models (Poisson, NB, ZIP, ZINB, Hurdle-Poisson, Hurdle-NB) separating zero healthcare use from visit frequency.",
    },
    stack: ["R", "glmmTMB", "ZIP / ZINB", "Hurdle", "emmeans"],
    featured: false,
    caseStudy: {
      role: { fr: "Analyse biostatistique", en: "Biostatistical modeling" },
      status: { fr: "Achevé (2026)", en: "Completed (2026)" },
      overview: [
        {
          fr: "Analyse des données du National Medical Expenditure Survey (NMES1988) caractérisées par une forte surdispersion et un excès de zéros représentant les patients n’ayant pas consulté.",
          en: "Analysis of the National Medical Expenditure Survey (NMES1988) featuring overdispersion and excess zeros representing non-utilizing patients.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Décomposition à deux composantes", en: "Two-part decomposition" },
        paragraphs: [
          {
            fr: "Six familles de comptage ont été estimées puis interprétées à l’aide de prédictions marginales (emmeans).",
            en: "Six count families were estimated and interpreted using marginal predictions (emmeans).",
          },
        ],
        bullets: [
          {
            fr: "Poisson, Binomiale Négative (NB), ZIP, ZINB, Hurdle-Poisson et Hurdle-NB.",
            en: "Poisson, Negative Binomial (NB), ZIP, ZINB, Hurdle-Poisson, and Hurdle-NB.",
          },
          {
            fr: "Interprétation distincte de la probabilité de non-recours (zéro) vs intensité de soins.",
            en: "Separate interpretation of zero-use probability vs. visit intensity.",
          },
        ],
      },
      results: {
        title: { fr: "Spécifications couvertes", en: "Specifications covered" },
        metrics: [
          {
            label: { fr: "Familles comparées", en: "Model families" },
            value: "6",
            detail: { fr: "Poisson → Hurdle-NB", en: "Poisson → Hurdle-NB" },
          },
          {
            label: { fr: "Effets marginaux", en: "Marginal effects" },
            value: "emmeans",
            detail: { fr: "Composante zéro & comptage", en: "Zero & count parts" },
          },
        ],
        analysis: [
          {
            fr: "Séparer les deux mécanismes met en lumière des déterminants différents pour l’accès initial aux soins et pour le volume de visites.",
            en: "Separating both parts highlights distinct drivers of initial care access versus repeat visits.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites", en: "Limitations" },
        items: [
          {
            fr: "Coupe transversale historique (1988) servant de cas d’école méthodologique.",
            en: "Historical cross-section (1988) used as a methodological benchmark.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Les modèles Hurdle et ZINB rendent lisibles des comportements cliniques invisibles sous Poisson.",
            en: "Hurdle and ZINB models surface behavioral patterns obscured by Poisson.",
          },
        ],
      },
    },
  },
  {
    slug: "donnees-peche-comptage-16-etapes",
    title: {
      fr: "Données de pêche · Protocole de comptage en 16 étapes",
      en: "Fishing Count Data · 16-Step Modeling Protocol",
    },
    category: "data-science",
    categoryLabel: { fr: "Statistique appliquée", en: "Applied Statistics" },
    year: "2026",
    context: {
      fr: "250 groupes · Rapport & soutenance",
      en: "250 groups · Report & defense",
    },
    summary: {
      fr: "Protocole exhaustif en 16 étapes sur 250 groupes : diagnostic surdispersion/excès de zéros avant choix de modèle, test de Vuong, VIF et résidus simulés DHARMa.",
      en: "Comprehensive 16-step protocol across 250 visitor groups: pre-selection overdispersion/zero checks, Vuong test, VIF, and DHARMa simulated residuals.",
    },
    stack: ["R", "Quarto", "DHARMa", "Vuong", "VIF"],
    featured: false,
    caseStudy: {
      role: { fr: "Analyse statistique, rapport & soutenance orale", en: "Statistical analysis, report & defense" },
      status: { fr: "Achevé (2026)", en: "Completed (2026)" },
      overview: [
        {
          fr: "Étude méthodologique complète sur 250 groupes de visiteurs illustrant un protocole strict en 16 étapes de l’exploration initiale jusqu’au diagnostic des résidus simulés.",
          en: "Methodological study across 250 visitor groups demonstrating a strict 16-step workflow from exploratory checks through simulated residual diagnostics.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Disciplines vérifiées", en: "Checked safeguards" },
        paragraphs: [
          {
            fr: "Diagnostic systématique de surdispersion et d’excès de zéros réalisé avant toute sélection de modèle.",
            en: "Systematic overdispersion and excess-zero checks conducted before model selection.",
          },
        ],
        bullets: [
          {
            fr: "Comparaison Poisson, NB, ZIP et Hurdle départagés par test de Vuong.",
            en: "Poisson, NB, ZIP, and Hurdle compared via Vuong tests.",
          },
          {
            fr: "Contrôle VIF et validation par résidus simulés DHARMa.",
            en: "VIF screening and DHARMa simulated residual diagnostics.",
          },
        ],
      },
      results: {
        title: { fr: "Cadre de l’étude", en: "Study scope" },
        metrics: [
          {
            label: { fr: "Protocole structuré", en: "Structured protocol" },
            value: { fr: "16 étapes", en: "16 steps" },
            detail: { fr: "Exploration → DHARMa", en: "EDA → DHARMa" },
          },
          {
            label: { fr: "Échantillon", en: "Sample size" },
            value: "250",
            detail: { fr: "Groupes de visiteurs", en: "Visitor groups" },
          },
        ],
        analysis: [
          {
            fr: "Le formalisme en 16 étapes garantit qu’aucun contrôle critique (colinéarité, résidus simulés, zéros prédits) n’est omis.",
            en: "The 16-step checklist ensures zero critical diagnostics (collinearity, simulated residuals, predicted zeros) are skipped.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites", en: "Limitations" },
        items: [
          {
            fr: "Effectif modeste (250 groupes) exigeant une prudence sur le nombre de covariables par composante.",
            en: "Moderate sample (250 groups) limits parameter count per model component.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Une discipline reproductible Quarto + R rend l’audit et la soutenance immédiats.",
            en: "Reproducible Quarto + R workflows make audits and defenses straightforward.",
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
      fr: "Ouvrage de 63 pages en LaTeX avec code Python open source : ADF/KPSS, ARIMA/SARIMAX, VAR, VECM, GARCH et étude Box-Jenkins sur le CO₂ de Mauna Loa.",
      en: "63-page LaTeX monograph with open-source Python code covering ADF/KPSS, ARIMA/SARIMAX, VAR, VECM, GARCH, and Mauna Loa CO₂.",
    },
    stack: ["LaTeX", "Python", "statsmodels", "GitHub"],
    featured: false,
    repoUrl: "https://github.com/prosper-sogbedji",
    caseStudy: {
      role: { fr: "Auteur & développeur des implémentations", en: "Author & code maintainer" },
      status: { fr: "Publié (2026)", en: "Published (2026)" },
      overview: [
        {
          fr: "Monographie reliant démonstrations mathématiques et implémentations Python reproductibles sur les séries temporelles univariées, multivariées et financières.",
          en: "Monograph linking formal proofs with reproducible Python code across univariate, multivariate, and financial time series.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Contenu de la monographie", en: "Monograph scope" },
        paragraphs: [
          {
            fr: "Chaque chapitre combine preuves, hypothèses d’identification, pièges empiriques et code Python.",
            en: "Each chapter pairs proofs, identification assumptions, empirical pitfalls, and Python scripts.",
          },
        ],
        bullets: [
          {
            fr: "Tests de stationnarité ADF & KPSS, différenciation et décomposition.",
            en: "ADF & KPSS stationarity tests, differencing, and decomposition.",
          },
          {
            fr: "AR/ARMA/ARIMA/SARIMAX, VAR/VECM, GARCH et étude CO₂ Mauna Loa.",
            en: "AR/ARMA/ARIMA/SARIMAX, VAR/VECM, GARCH, and Mauna Loa CO₂ study.",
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
            fr: "Rédiger un cours complet force une clarté sans angle mort sur l’inversibilité, l’ergodicité et la cointégration.",
            en: "Authoring a full monograph enforces rigor across invertibility, ergodicity, and cointegration.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites", en: "Scope boundaries" },
        items: [
          {
            fr: "Cible les modèles économétriques classiques et GARCH (hors architectures deep forecasting).",
            en: "Focuses on classical econometric and GARCH families rather than deep forecasting.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Maîtriser stationnarité et résidus prévient les régressions fallacieuses.",
            en: "Mastering stationarity and residual checks prevents spurious regressions.",
          },
        ],
      },
    },
  },
  {
    slug: "guide-universel-statistiques",
    title: {
      fr: "Le Grand Guide Universel des Modèles et Tests Statistiques",
      en: "Universal Guide to Statistical Models & Hypothesis Tests",
    },
    category: "data-science",
    categoryLabel: { fr: "Ouvrage & Python", en: "Reference & Python" },
    year: "2026",
    context: {
      fr: "13 chapitres · Pipeline Python / LaTeX",
      en: "13 chapters · Python / LaTeX pipeline",
    },
    summary: {
      fr: "Manuel unifié de référence (13 chapitres, 17 modules, 5 figures matplotlib monochromes) avec pipeline Python produisant Markdown, LaTeX, HTML, archive Overleaf et PDF.",
      en: "Unified statistical reference (13 chapters, 17 modules, 5 monochrome matplotlib figures) with an automated Python build pipeline emitting Markdown, LaTeX, HTML, Overleaf ZIP, and PDF.",
    },
    stack: ["Python", "matplotlib", "LaTeX", "HTML / PDF", "Statistical Tests"],
    featured: false,
    caseStudy: {
      role: { fr: "Auteur, vulgarisation rigoureuse & pipeline de build Python", en: "Author, technical writing & Python build pipeline" },
      status: { fr: "Compilé (MD, LaTeX, HTML, PDF)", en: "Compiled (MD, LaTeX, HTML, PDF)" },
      overview: [
        {
          fr: "Ouvrage conçu pour décloisonner des disciplines souvent enseignées séparément (économétrie, biostatistique, sciences sociales, machine learning) autour d’une même logique : nature de Y, structure des observations et diagnostic.",
          en: "Reference book unifying econometrics, biostatistics, social sciences, and ML around a single framework: outcome type, observation structure, and residual diagnostics.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Organisation & compilation automatisée", en: "Structure & automated build" },
        paragraphs: [
          {
            fr: "Les 17 modules sources Markdown sont assemblés automatiquement par des scripts Python en documents prêts pour la lecture web ou Overleaf.",
            en: "17 modular Markdown sources are assembled automatically via Python scripts into web and Overleaf-ready artifacts.",
          },
        ],
        bullets: [
          {
            fr: "Chapitres 1–8 : linéaire, GLM/comptage, séries temporelles, panel/mixtes, survie, causalité, multivarié, bayésien/ML.",
            en: "Chapters 1–8: linear, GLM/counts, time series, panel/mixed, survival, causality, multivariate, Bayesian/ML.",
          },
          {
            fr: "Chapitres 9–13 : comparaisons de groupes, proportions, distributions, diagnostics et séries temporelles.",
            en: "Chapters 9–13: group comparisons, proportions, distributions, diagnostics, and time-series tests.",
          },
          {
            fr: "Pipeline : generate_figures.py, build_latex.py et build_document.py.",
            en: "Pipeline: generate_figures.py, build_latex.py, and build_document.py.",
          },
        ],
      },
      results: {
        title: { fr: "Contenu & formats produits", en: "Scope & generated formats" },
        metrics: [
          {
            label: { fr: "Chapitres complets", en: "Full chapters" },
            value: { fr: "13 chapitres", en: "13 chapters" },
            detail: { fr: "17 modules sources", en: "17 modular files" },
          },
          {
            label: { fr: "Figures vectorielles", en: "Generated figures" },
            value: "5",
            detail: { fr: "matplotlib monochrome", en: "Monochrome matplotlib" },
          },
          {
            label: { fr: "Cibles d’export", en: "Export targets" },
            value: "4",
            detail: { fr: "MD · LaTeX/ZIP · HTML · PDF", en: "MD · LaTeX/ZIP · HTML · PDF" },
          },
        ],
        analysis: [
          {
            fr: "L’association systématique des sigles français et anglais (MCO/OLS, ACP/PCA, Khi-deux/Chi-square) facilite le passage entre cours francophones et littérature internationale.",
            en: "Pairing French and English terminology systematically bridges coursework and international literature.",
          },
        ],
      },
      limitations: {
        title: { fr: "Périmètre", en: "Scope note" },
        items: [
          {
            fr: "Vise la synthèse claire et l’arbre de décision pratique plutôt que les démonstrations de théorie de la mesure.",
            en: "Prioritizes intuition, assumptions, and decision trees over measure-theoretic proofs.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Allie pédagogie scientifique (comme assistant d’enseignement) et automatisation documentaire Python.",
            en: "Blends clear mathematical pedagogy with reproducible Python document engineering.",
          },
        ],
      },
    },
  },
  {
    slug: "optimisation-simulation-stochastique",
    title: {
      fr: "Optimisation & Simulation Stochastique (5 études sous R)",
      en: "Optimization & Stochastic Simulation (5 R Studies)",
    },
    category: "data-science",
    categoryLabel: { fr: "Simulation & Stoch.", en: "Stochastic Simulation" },
    year: "2026",
    context: {
      fr: "ENSGMM · Dir. Dr Eliézer BIAO",
      en: "ENSGMM · Sup. Dr Eliézer BIAO",
    },
    summary: {
      fr: "Cinq études numériques reproductibles (set.seed(2026)) : pluies de Bohicon 2015, Karhunen–Loève, EDS par RK3 (10 000 traj.), Fokker–Planck (OU) et barrière logarithmique.",
      en: "Five reproducible R studies (set.seed(2026)): Bohicon 2015 rainfall tests, Karhunen–Loève, RK3 SDE (10k paths), Ornstein–Uhlenbeck Fokker–Planck, and log-barrier optimization.",
    },
    stack: ["R", "Stochastic Processes", "RK3", "Fokker-Planck", "LaTeX"],
    featured: false,
    caseStudy: {
      role: { fr: "Simulation numérique, implémentation R & rapport", en: "Numerical simulation, R coding & report" },
      status: { fr: "Achevé (2026)", en: "Completed (2026)" },
      overview: [
        {
          fr: "Travail pratique collectif (Avadra Martial & Prosper Sogbedji, dir. Dr Eliézer Biao) confrontant systématiquement cinq simulations R reproductibles aux bornes et solutions analytiques exactes.",
          en: "Team numerical study (supervised by Dr Eliézer Biao) systematically benchmarking five reproducible R simulations against exact analytical properties.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Cinq études numériques complémentaires", en: "Five complementary studies" },
        paragraphs: [
          {
            fr: "Toutes les expériences sont verrouillées avec set.seed(2026) pour une reproductibilité intégrale.",
            en: "All stochastic experiments fix set.seed(2026) for complete reproducibility.",
          },
        ],
        bullets: [
          {
            fr: "Pluies journalières de Bohicon (2015) : rejet du bruit blanc gaussien sur 4 tests + test des suites.",
            en: "Bohicon (2015) daily rainfall: white-noise rejection via 4 normality tests plus runs test.",
          },
          {
            fr: "Mouvement brownien par Karhunen–Loève (N = 10 → 1 000), convergence cohérente en 1/√N.",
            en: "Brownian motion via Karhunen–Loève (N = 10 → 1,000), matching 1/√N error decay.",
          },
          {
            fr: "EDS à bruit additif par RK3 sur 10 000 trajectoires (moyenne sin t, variance t/2 − sin 2t / 4).",
            en: "Additive-noise SDE via RK3 over 10,000 paths matching exact mean and variance.",
          },
          {
            fr: "Fokker–Planck (Ornstein–Uhlenbeck) par différences finies : conservation de masse et convergence vers N(0, D/γ).",
            en: "Ornstein–Uhlenbeck Fokker–Planck PDE: mass conservation and convergence to N(0, D/γ).",
          },
          {
            fr: "Optimisation convexe par barrière logarithmique : convergence vers x* = 5, f* = 2 (vitesses μ/6 et μ²/36).",
            en: "Log-barrier convex optimization converging to x* = 5, f* = 2 (rates μ/6 and μ²/36).",
          },
        ],
      },
      results: {
        title: { fr: "Repères chiffrés", en: "Key benchmarks" },
        metrics: [
          {
            label: { fr: "Études réalisées", en: "Completed studies" },
            value: { fr: "5 études", en: "5 studies" },
            detail: { fr: "Reproductibles (set.seed 2026)", en: "Reproducible (set.seed 2026)" },
          },
          {
            label: { fr: "Trajectoires EDS", en: "SDE trajectories" },
            value: "10 000",
            detail: { fr: "Schéma RK3 sur la dérive", en: "RK3 drift integration" },
          },
          {
            label: { fr: "Barrière log.", en: "Log-barrier optimum" },
            value: "x* = 5",
            detail: { fr: "f* = 2 · vitesse μ/6", en: "f* = 2 · rate μ/6" },
          },
        ],
        analysis: [
          {
            fr: "L’ordre fort global de l’EDS reste borné à 1 par la discrétisation du terme stochastique malgré l’ordre 3 sur la dérive.",
            en: "Global strong SDE order stays capped at 1 due to stochastic discretization despite 3rd-order drift integration.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites", en: "Limitations" },
        items: [
          {
            fr: "Schéma explicite pour Fokker–Planck soumis à la condition de stabilité CFL.",
            en: "Explicit finite-difference Fokker–Planck solver remains constrained by CFL stability.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Valider un solveur numérique sur des solutions exactes avant toute application réelle.",
            en: "Verify numerical solvers against closed-form benchmarks before real-world use.",
          },
        ],
      },
    },
  },
  {
    slug: "regression-quantile-econometrie",
    title: {
      fr: "Régression Quantile & Économétrie Statistique",
      en: "Quantile Regression & Statistical Econometrics",
    },
    category: "data-science",
    categoryLabel: { fr: "Économétrie", en: "Econometrics" },
    year: "2026",
    context: {
      fr: "R / Quarto / Beamer · quantreg",
      en: "R / Quarto / Beamer · quantreg",
    },
    summary: {
      fr: "Étude des dépenses de santé (quantile_health.csv) par régression quantile face aux MCO, intégrée à un support modulaire d’économétrie (12 modules Beamer : ARCH, MMG, panel, IV).",
      en: "Healthcare expenditure modeling (quantile_health.csv) comparing quantile regression to OLS, paired with 12 modular Beamer econometrics units (ARCH, GMM, panel, IV).",
    },
    stack: ["R", "quantreg", "Quarto", "Beamer", "LaTeX"],
    featured: false,
    caseStudy: {
      role: { fr: "Implémentation R/Quarto & rédaction Beamer", en: "R/Quarto coding & Beamer authoring" },
      status: { fr: "Achevé (2026)", en: "Completed (2026)" },
      overview: [
        {
          fr: "La régression aux moindres carrés ordinaires (MCO) ne résume que l’effet moyen. Sur des dépenses de santé asymétriques (quantile_health.csv), la régression quantile (quantreg) révèle l’effet différencié de l’assurance complémentaire et des maladies chroniques tout au long de la distribution.",
          en: "Ordinary least squares captures only the mean effect. On skewed healthcare expenditures (quantile_health.csv), quantile regression (quantreg) reveals varying effects across the full distribution.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Supports & scripts modulaires", en: "Modular scripts & decks" },
        paragraphs: [
          {
            fr: "Le dépôt rassemble les notebooks Quarto/Rmd reproductibles et 12 modules Beamer couvrant les grands chapitres de l’économétrie statistique.",
            en: "The repository bundles reproducible Quarto/Rmd decks alongside 12 Beamer modules covering core statistical econometrics.",
          },
        ],
        bullets: [
          {
            fr: "Modélisation totexp ~ suppins + totchr + age + female + white (MCO vs quantiles).",
            en: "Modeling totexp ~ suppins + totchr + age + female + white (OLS vs. quantiles).",
          },
          {
            fr: "Modules complémentaires : ARCH, hétéroscédasticité, MMG, panel, IV et modèles binaires.",
            en: "Companion decks: ARCH, heteroskedasticity, GMM, panel data, IV, and binary choice.",
          },
        ],
      },
      results: {
        title: { fr: "Organisation", en: "Deliverable structure" },
        metrics: [
          {
            label: { fr: "Modules Beamer", en: "Beamer modules" },
            value: "12",
            detail: { fr: "Comptage → Modèles binaires", en: "Counts → Binary models" },
          },
          {
            label: { fr: "Outil quantile", en: "Quantile package" },
            value: "quantreg",
            detail: { fr: "Quarto / RMarkdown", en: "Quarto / RMarkdown" },
          },
        ],
        analysis: [
          {
            fr: "Confronter MCO et quantiles permet de repérer immédiatement les variables dont l’impact s’accentue sur les profils les plus coûteux.",
            en: "Contrasting OLS against quantiles surfaces covariates whose impact escalates in upper cost tails.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites", en: "Limitations" },
        items: [
          {
            fr: "L’interprétation des quantiles élevés exige une taille suffisante dans la queue de distribution.",
            en: "Upper-quantile estimates carry higher variance when tail sample sizes are small.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Penser en distribution complète plutôt qu’en simple moyenne améliore la décision sur données asymétriques.",
            en: "Thinking in full conditional distributions beats relying solely on conditional means.",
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
          fr: "Implémentation sous R (geoR) de la simulation d’un champ aléatoire gaussien stationnaire isotrope sur une grille régulière 50 × 50.",
          en: "R (geoR) simulation of an isotropic stationary Gaussian random field on a 50 × 50 grid.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Paramétrage du champ", en: "Field specification" },
        paragraphs: [
          {
            fr: "La covariance exponentielle gouverne le décroissement de la corrélation en fonction de la distance euclidienne.",
            en: "An exponential covariance kernel governs correlation decay with Euclidean distance.",
          },
        ],
        bullets: [
          {
            fr: "Discrétisation sur grille spatiale 50 × 50 (2 500 nœuds).",
            en: "Discretization over a 50 × 50 spatial grid (2,500 nodes).",
          },
          {
            fr: "Lecture du variogramme empirique et de la portée spatiale.",
            en: "Empirical variogram diagnostics and spatial range interpretation.",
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
            fr: "Sert de base à l’interpolation spatiale (krigeage) sur données environnementales ou agricoles.",
            en: "Forms the foundation for spatial interpolation (kriging) on environmental and agricultural data.",
          },
        ],
      },
      limitations: {
        title: { fr: "Limites", en: "Limitations" },
        items: [
          {
            fr: "Cadre isotrope simplifié avant toute extension vers l’anisotropie directionnelle.",
            en: "Isotropic baseline prior to modeling directional anisotropy.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Ne pas traiter des observations géographiquement voisines comme indépendantes.",
            en: "Avoid falsely treating neighboring spatial observations as independent.",
          },
        ],
      },
    },
  },
  {
    slug: "cansd-data-afrique-hub",
    title: {
      fr: "Compétition nationale Data Science (CANSD · Data Afrique Hub)",
      en: "National Data Science Competition (CANSD · Data Afrique Hub)",
    },
    category: "data-science",
    categoryLabel: { fr: "Compétition Data", en: "Data Competition" },
    year: "2025",
    context: {
      fr: "Phase nationale · Équipe AST Bénin",
      en: "National stage · Team AST Bénin",
    },
    summary: {
      fr: "Participation en équipe (AST Bénin) à la phase nationale de la Compétition Africaine/Nationale de Data Science organisée par Data Afrique Hub (oct.–nov. 2025).",
      en: "Team participation (AST Bénin) in the national stage of the Data Science competition organized by Data Afrique Hub (Oct–Nov 2025).",
    },
    stack: ["Python", "Data Science", "Machine Learning", "Teamwork"],
    featured: false,
    caseStudy: {
      role: { fr: "Data Scientist — Équipe AST Bénin", en: "Data Scientist — Team AST Bénin" },
      status: { fr: "Phase nationale (oct.–nov. 2025)", en: "National stage (Oct–Nov 2025)" },
      overview: [
        {
          fr: "Participation à la phase nationale de la compétition CANSD organisée par Data Afrique Hub au sein de l’équipe AST Bénin, en conditions de temps contraint et d’évaluation sur jeux de données réels.",
          en: "Competed in the national stage of Data Afrique Hub’s CANSD competition with team AST Bénin under time constraints on real-world datasets.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Approche collaborative", en: "Collaborative approach" },
        paragraphs: [
          {
            fr: "Travail coordonné autour de l’exploration des données, du feature engineering et de la validation croisée collective.",
            en: "Coordinated workflow across exploratory analysis, feature engineering, and shared cross-validation.",
          },
        ],
        bullets: [
          {
            fr: "Structuration d’itérations rapides et reproductibles entre coéquipiers.",
            en: "Fast, reproducible experiment loops across teammates.",
          },
          {
            fr: "Priorisation des validations hors échantillon pour éviter le sur-ajustement de classement.",
            en: "Out-of-fold validation discipline to avoid leaderboard overfitting.",
          },
        ],
      },
      results: {
        title: { fr: "Participation", en: "Competition milestone" },
        metrics: [
          {
            label: { fr: "Niveau atteint", en: "Stage reached" },
            value: { fr: "Phase nationale", en: "National stage" },
            detail: { fr: "Équipe AST Bénin", en: "Team AST Bénin" },
          },
          {
            label: { fr: "Organisateur", en: "Organizer" },
            value: "Data Afrique Hub",
            detail: { fr: "Oct.–nov. 2025", en: "Oct–Nov 2025" },
          },
        ],
        analysis: [
          {
            fr: "L’expérience en compétition renforce la rapidité de diagnostic data et le travail rigoureux en équipe.",
            en: "Competition settings sharpen rapid data diagnosis and collaborative execution.",
          },
        ],
      },
      limitations: {
        title: { fr: "Confidentialité", en: "Scope note" },
        items: [
          {
            fr: "Les jeux de données privés de la compétition ne sont pas redistribués ici.",
            en: "Private competition datasets are not redistributed publicly.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Une bonne hygiène de validation évite les mauvaises surprises sur jeu de test caché.",
            en: "Strict validation hygiene prevents regressions on hidden test splits.",
          },
        ],
      },
    },
  },
  {
    slug: "frikpay-mobile",
    title: {
      fr: "FrikPay · Application mobile publiée (Google Play Store)",
      en: "FrikPay · Shipped Mobile App (Google Play Store)",
    },
    category: "mobile-products",
    categoryLabel: { fr: "Mobile & Produit", en: "Mobile & Product" },
    year: "2023–2024",
    context: {
      fr: "WINNER TECH & Freelance · Flutter",
      en: "WINNER TECH & Freelance · Flutter",
    },
    summary: {
      fr: "Conception, développement Flutter/Dart et mise en production complète de FrikPay jusqu’à sa publication sur le Google Play Store.",
      en: "End-to-end Flutter/Dart design, engineering, and production launch of FrikPay on the Google Play Store.",
    },
    stack: ["Flutter", "Dart", "REST API", "Google Play Store"],
    featured: false,
    caseStudy: {
      role: { fr: "Développeur mobile Flutter", en: "Flutter Mobile Developer" },
      status: { fr: "Publiée sur Google Play Store", en: "Published on Google Play Store" },
      overview: [
        {
          fr: "Application mobile menée jusqu’en production sur Google Play Store dans le cadre de mes activités WINNER TECH et freelance.",
          en: "Mobile product taken all the way through Google Play Store publication during WINNER TECH and freelance work.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Cycle de livraison complet", en: "End-to-end delivery" },
        paragraphs: [
          {
            fr: "Du développement des écrans Flutter jusqu’aux contraintes réelles de build, signature et publication store.",
            en: "From Flutter screen engineering through signing, QA, and Play Store release constraints.",
          },
        ],
        bullets: [
          {
            fr: "Intégration d’API REST et gestion des états réseau mobiles.",
            en: "REST API integration and resilient mobile network-state handling.",
          },
          {
            fr: "Déploiement et validation sur Google Play Store.",
            en: "Release packaging and publication on Google Play Store.",
          },
        ],
      },
      results: {
        title: { fr: "Livrable concret", en: "Concrete deliverable" },
        metrics: [
          {
            label: { fr: "Distribution", en: "Distribution" },
            value: "Play Store",
            detail: { fr: "Mise en production", en: "Production release" },
          },
          {
            label: { fr: "Stack principale", en: "Core stack" },
            value: "Flutter",
            detail: { fr: "Dart · REST API", en: "Dart · REST API" },
          },
        ],
        analysis: [
          {
            fr: "Première expérience majeure de mise en ligne auprès de vrais utilisateurs.",
            en: "Foundational experience shipping software to real end users.",
          },
        ],
      },
      limitations: {
        title: { fr: "Périmètre", en: "Scope note" },
        items: [
          {
            fr: "Les métriques commerciales privées ne sont pas publiées.",
            en: "Private commercial usage metrics are omitted.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Publier sur store apprend à anticiper les cas limites et contraintes de performance.",
            en: "Store releases enforce rigor around edge cases and mobile performance.",
          },
        ],
      },
    },
  },
  {
    slug: "rentit-mobile",
    title: {
      fr: "RentIt · Application mobile collaborative (Lead Dev)",
      en: "RentIt · Collaborative Mobile App (Lead Dev)",
    },
    category: "mobile-products",
    categoryLabel: { fr: "Mobile & Produit", en: "Mobile & Product" },
    year: "2024–2025",
    context: {
      fr: "Équipe de 5 · Open source GitHub",
      en: "5-person team · Open source GitHub",
    },
    summary: {
      fr: "Responsable du développement Flutter dans une équipe de 5 développeurs sur RentIt, avec workflow Git collaboratif public sur GitHub.",
      en: "Lead Flutter developer coordinating a 5-person engineering team on RentIt with a public collaborative GitHub workflow.",
    },
    stack: ["Flutter", "Dart", "Git / GitHub", "REST API"],
    featured: false,
    repoUrl: "https://github.com/prosper-sogbedji/rentit",
    caseStudy: {
      role: { fr: "Responsable du développement (équipe de 5)", en: "Lead Developer (team of 5)" },
      status: { fr: "Dépôt public sur GitHub", en: "Public GitHub repository" },
      overview: [
        {
          fr: "Coordination technique d’une équipe de 5 développeurs pour construire RentIt sous Flutter autour d’un dépôt Git structuré.",
          en: "Led technical execution across a 5-developer team building RentIt in Flutter with a structured Git workflow.",
        },
      ],
      architectureOrProtocol: {
        title: { fr: "Coordination & qualité logicielle", en: "Team workflow & code quality" },
        paragraphs: [
          {
            fr: "Répartition des fonctionnalités, revues de code et intégration continue des branches sur GitHub.",
            en: "Feature ownership, pull-request reviews, and branch integration on GitHub.",
          },
        ],
        bullets: [
          {
            fr: "Pilotage d’une équipe de 5 développeurs sur le cycle 2024–2025.",
            en: "Coordinated 5 developers across the 2024–2025 build cycle.",
          },
          {
            fr: "Code source accessible publiquement sur github.com/prosper-sogbedji/rentit.",
            en: "Source repository published at github.com/prosper-sogbedji/rentit.",
          },
        ],
      },
      results: {
        title: { fr: "Livrables & rôle", en: "Deliverables & role" },
        metrics: [
          {
            label: { fr: "Taille d’équipe", en: "Team size" },
            value: "5 devs",
            detail: { fr: "Lead developer", en: "Lead developer" },
          },
          {
            label: { fr: "Dépôt public", en: "Public repo" },
            value: "GitHub",
            detail: { fr: "prosper-sogbedji/rentit", en: "prosper-sogbedji/rentit" },
          },
        ],
        analysis: [
          {
            fr: "Démontre la capacité à encadrer l’architecture logicielle et le travail d’équipe au-delà du prototypage individuel.",
            en: "Demonstrates ability to coordinate architecture and teamwork beyond solo prototyping.",
          },
        ],
      },
      limitations: {
        title: { fr: "Périmètre", en: "Scope note" },
        items: [
          {
            fr: "Projet académique/collaboratif maintenu dans un dépôt public de référence.",
            en: "Collaborative build maintained in a public reference repository.",
          },
        ],
      },
      takeaways: {
        title: { fr: "Ce que ce projet apporte", en: "Key takeaways" },
        items: [
          {
            fr: "Des conventions Git claires évitent les conflits bloquants en équipe.",
            en: "Clear Git conventions prevent blocking merge conflicts in small teams.",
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
