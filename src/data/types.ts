/**
 * src/data/types.ts
 * --------------------------------------------------------------------------
 * Types TypeScript partagés par tous les fichiers de données éditables :
 *   - src/data/site.ts     (identité, navigation, libellés FR/EN)
 *   - src/data/projects.ts (projets et études de cas détaillées)
 *   - src/data/research.ts (section Recherche & benchmarks)
 *   - src/data/career.ts   (parcours, distinctions, compétences)
 *   - src/data/notes.ts    (carnet d'ingénierie / articles)
 * --------------------------------------------------------------------------
 */

export type Locale = "fr" | "en";

export type LocalizedText = {
  fr: string;
  en: string;
};

export type ProjectCategoryId =
  | "software-ai"
  | "data-science"
  | "mobile-products";

export type DemoId = "iot-pipeline" | "smart-parking" | "forest-risk";

export interface SiteConfig {
  fullName: string;
  shortName: string;
  monogram: string;
  role: LocalizedText;
  eyebrow: LocalizedText;
  location: LocalizedText;
  email: string;
  phone: string;
  whatsappNumber: string;
  githubUrl: string;
  linkedinUrl: string;
  cvUrl: string;
  cvPdf: LocalizedText;
  siteUrl: string;
  copyrightYear: number;
  copy: Record<
    Locale,
    {
      metaTitle: string;
      metaDescription: string;
      nav: {
        projects: string;
        research: string;
        about: string;
        notes: string;
        contact: string;
        cv: string;
        switchLang: string;
        switchLangHref: string;
        menuOpen: string;
        menuClose: string;
      };
      hero: {
        summary: string;
        primaryCta: string;
        contactCta: string;
        cvCta: string;
        pauseLabel: string;
        resumeLabel: string;
        pauseText: string;
        resumeText: string;
      };
      sections: {
        selectedWorkTitle: string;
        selectedWorkAll: string;
        selectedWorkBottom: string;
        demoBadge: string;
        researchTitle: string;
        researchMore: string;
        careerTitle: string;
        careerMore: string;
        notesTitle: string;
        notesMore: string;
      };
      footer: {
        availability: string;
        contact: string;
        backToTop: string;
        rights: string;
      };
    }
  >;
}

export interface ProjectMetric {
  label: LocalizedText;
  value: string | LocalizedText;
  detail?: LocalizedText;
}

export interface ProjectCaseStudy {
  role: LocalizedText;
  status: LocalizedText;
  overview: LocalizedText[];
  architectureOrProtocol: {
    title: LocalizedText;
    paragraphs: LocalizedText[];
    bullets: LocalizedText[];
  };
  results: {
    title: LocalizedText;
    metrics: ProjectMetric[];
    analysis: LocalizedText[];
  };
  limitations: {
    title: LocalizedText;
    items: LocalizedText[];
  };
  takeaways: {
    title: LocalizedText;
    items: LocalizedText[];
  };
}

export interface ProjectItem {
  slug: string;
  title: LocalizedText;
  category: ProjectCategoryId;
  categoryLabel: LocalizedText;
  year: string;
  context: LocalizedText;
  summary: LocalizedText;
  stack: string[];
  featured: boolean;
  demoId?: DemoId;
  repoUrl?: string;
  liveUrl?: string;
  caseStudy: ProjectCaseStudy;
}

export interface ProjectCategoryMeta {
  id: ProjectCategoryId;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ResearchBenchmarkRow {
  metric: LocalizedText;
  seriesAValue: string;
  seriesAPercent: number;
  seriesBValue: string;
  seriesBPercent: number;
}

export interface ResearchHighlight {
  kicker: LocalizedText;
  title: LocalizedText;
  paragraphs: {
    fr: string[];
    en: string[];
  };
  linkLabel: LocalizedText;
  linkHref: string;
  figure: {
    title: LocalizedText;
    unit: LocalizedText;
    seriesALabel: LocalizedText;
    seriesBLabel: LocalizedText;
    rows: ResearchBenchmarkRow[];
    caption: LocalizedText;
  };
}

export interface SecondaryResearchItem {
  domain: LocalizedText;
  title: LocalizedText;
  href: string;
  summary: LocalizedText;
}

export interface ResearchPerspective {
  index: string;
  title: LocalizedText;
  description: LocalizedText;
  focus: LocalizedText;
}

export interface CareerEntry {
  period: LocalizedText;
  organization: string;
  role: LocalizedText;
  location: LocalizedText;
  description: LocalizedText;
  highlight?: boolean;
  isEducation?: boolean;
  url?: string;
}

export interface DistinctionItem {
  year: string;
  title: LocalizedText;
  issuer: string;
  detail: LocalizedText;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  items: string[];
}

export interface NoteSection {
  heading: LocalizedText;
  paragraphs: LocalizedText[];
  bullets?: LocalizedText[];
  code?: string;
  codeCaption?: LocalizedText;
}

export interface EngineeringNote {
  slug: string;
  title: LocalizedText;
  category: LocalizedText;
  date: LocalizedText;
  isoDate: string;
  readingTime: LocalizedText;
  summary: LocalizedText;
  featured: boolean;
  sections: NoteSection[];
}
