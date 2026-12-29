import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import type { Locale, ProjectItem } from "@/data/types";

interface ProjectDetailPageViewProps {
  locale: Locale;
  project: ProjectItem;
  nextProject: ProjectItem;
}

export function ProjectDetailPageView({
  locale,
  project,
  nextProject,
}: ProjectDetailPageViewProps) {
  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main-content">
        <div className="wrap">
          <div className="page-intro">
            <p className="page-kicker">
              {project.categoryLabel[locale]} ·{" "}
              <span className="tabular">{project.year}</span>
            </p>
            <h1>{project.title[locale]}</h1>
            <p className="lead">{project.summary[locale]}</p>
          </div>
        </div>

        <CaseStudyLayout
          project={project}
          nextProject={nextProject}
          locale={locale}
        />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
