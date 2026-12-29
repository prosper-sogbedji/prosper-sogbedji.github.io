/**
 * src/data/site.ts
 * --------------------------------------------------------------------------
 * FICHIER À ÉDITER EN PRIORITÉ pour personnaliser votre identité et vos textes :
 * - nom, monogramme, localisation, email, téléphone, GitHub, LinkedIn
 * - titres, accroche du Hero, navigation et pied de page (FR et EN)
 *
 * Les composants lisent directement cet objet sans qu'il soit nécessaire de
 * modifier le code de mise en page.
 * --------------------------------------------------------------------------
 */

import type { SiteConfig } from "./types";

export const SITE_CONFIG: SiteConfig = {
  fullName: "Prosper Sogbedji",
  shortName: "Prosper Sogbedji",
  monogram: "ps.",
  role: {
    fr: "Développeur logiciel · Data & IA",
    en: "Software · Data & AI Engineer",
  },
  eyebrow: {
    fr: "Logiciel · Data · IA",
    en: "Software · Data · AI",
  },
  location: {
    fr: "Abomey-Calavi · Cotonou, Bénin",
    en: "Abomey-Calavi · Cotonou, Benin",
  },
  email: "sogbedjiprosper@gmail.com",
  phone: "(+229) 65 58 64 86",
  whatsappNumber: "22965586486",
  githubUrl: "https://github.com/prosper-sogbedji",
  linkedinUrl: "https://linkedin.com/in/prosper-sogbedji",
  cvUrl: "/cv",
  cvPdf: {
    fr: "/CV_Prosper_Sogbedji_FR.pdf",
    en: "/CV_Prosper_Sogbedji_EN.pdf",
  },
  siteUrl: "https://prosper-sogbedji.github.io",
  copyrightYear: 2026,
  copy: {
    fr: {
      metaTitle: "Prosper Sogbedji | Développeur logiciel, data & IA",
      metaDescription:
        "Portfolio de Prosper Sogbedji — élève-ingénieur en génie mathématique et modélisation (ENSGMM/UNSTIM), développeur logiciel, data scientist et ingénieur IA basé au Bénin.",
      nav: {
        projects: "Projets",
        research: "Recherche",
        about: "Parcours",
        notes: "Carnet",
        contact: "Contact",
        cv: "CV",
        switchLang: "EN",
        switchLangHref: "/en",
        menuOpen: "Ouvrir le menu",
        menuClose: "Fermer le menu",
      },
      hero: {
        summary:
          "Élève-ingénieur en génie mathématique et modélisation (ENSGMM / UNSTIM). Je conçois des logiciels fiables, des pipelines de données temps réel et des modèles statistiques rigoureusement évalués.",
        primaryCta: "Explorer les projets",
        contactCta: "Contact",
        cvCta: "CV",
        pauseLabel: "Mettre les animations en pause",
        resumeLabel: "Reprendre les animations",
        pauseText: "Pause",
        resumeText: "Reprendre",
      },
      sections: {
        selectedWorkTitle: "Projets choisis",
        selectedWorkAll: "Tous les projets",
        selectedWorkBottom: "Parcourir les",
        demoBadge: "Démo interactive",
        researchTitle: "Recherche et expériences",
        researchMore: "Axes de recherche",
        careerTitle: "Expérience et formation",
        careerMore: "Parcours complet",
        notesTitle: "Carnet d’ingénierie",
        notesMore: "Toutes les notes",
      },
      footer: {
        availability:
          "Ouvert aux opportunités de stage de fin d’études (5–6 mois, 2027), collaborations et missions techniques.",
        contact: "Contact",
        backToTop: "Haut de page",
        rights: "Prosper Sogbedji · Construit avec sobriété et méthode.",
      },
    },
    en: {
      metaTitle: "Prosper Sogbedji | Software, Data & AI Engineer",
      metaDescription:
        "Portfolio of Prosper Sogbedji — final-year Mathematical Engineering & Modeling student (ENSGMM/UNSTIM), software developer, data scientist, and AI engineer based in Benin.",
      nav: {
        projects: "Projects",
        research: "Research",
        about: "About",
        notes: "Notes",
        contact: "Contact",
        cv: "CV",
        switchLang: "FR",
        switchLangHref: "/",
        menuOpen: "Open menu",
        menuClose: "Close menu",
      },
      hero: {
        summary:
          "Final-year student in Mathematical Engineering and Modeling (ENSGMM / UNSTIM). I build reliable software systems, real-time data pipelines, and rigorously evaluated statistical and AI models.",
        primaryCta: "Explore projects",
        contactCta: "Contact",
        cvCta: "CV",
        pauseLabel: "Pause animations",
        resumeLabel: "Resume animations",
        pauseText: "Pause",
        resumeText: "Resume",
      },
      sections: {
        selectedWorkTitle: "Selected work",
        selectedWorkAll: "All projects",
        selectedWorkBottom: "Browse all",
        demoBadge: "Interactive demo",
        researchTitle: "Research & experiments",
        researchMore: "Research directions",
        careerTitle: "Experience & education",
        careerMore: "Full background",
        notesTitle: "Engineering notes",
        notesMore: "All notes",
      },
      footer: {
        availability:
          "Available for final-year engineering internships (5–6 months, 2027), research collaborations, and technical work.",
        contact: "Contact",
        backToTop: "Back to top",
        rights: "Prosper Sogbedji · Built with restraint and rigor.",
      },
    },
  },
};
