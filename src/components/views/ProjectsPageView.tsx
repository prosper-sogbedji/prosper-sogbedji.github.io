import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProjectsCatalog } from "@/components/ProjectsCatalog";
import { PROJECTS } from "@/data/projects";
import type { Locale } from "@/data/types";

interface ProjectsPageViewProps {
  locale: Locale;
}

export function ProjectsPageView({ locale }: ProjectsPageViewProps) {
  const isEn = locale === "en";

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main-content">
        <div className="wrap">
          <div className="page-intro">
            <p className="page-kicker">{isEn ? "Full catalog" : "Catalogue complet"}</p>
            <h1>
              {isEn ? "Projects & case studies" : "Projets & études"}
              <span className="brand-dot">.</span>
            </h1>
            <p className="lead">
              {isEn
                ? `${PROJECTS.length} works spanning software engineering, real-time IoT/AI systems, reproducible statistical modeling, and production mobile apps.`
                : `${PROJECTS.length} réalisations couvrant l’ingénierie logicielle, les systèmes IoT/IA temps réel, la modélisation statistique reproductible et le développement mobile en production.`}
            </p>
          </div>

          <section style={{ paddingBottom: "84px" }}>
            <ProjectsCatalog locale={locale} />
          </section>
        </div>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
