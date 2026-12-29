import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { FEATURED_PROJECTS, PROJECTS } from "@/data/projects";
import { RESEARCH_HIGHLIGHT, SECONDARY_RESEARCH } from "@/data/research";
import { CAREER_ENTRIES } from "@/data/career";
import { FEATURED_NOTES } from "@/data/notes";
import type { Locale } from "@/data/types";
import { localizePath } from "@/lib/i18n";
import { SiteHeader } from "./SiteHeader";
import { HeroSection } from "./HeroAtmosphere";
import { ResearchFigure } from "./ResearchFigure";
import { SiteFooter } from "./SiteFooter";

interface HomeViewProps {
  locale: Locale;
}

export function HomeView({ locale }: HomeViewProps) {
  const sec = SITE_CONFIG.copy[locale].sections;
  const projectsHref = localizePath("/projects", locale);
  const aboutHref = localizePath("/about", locale);
  const blogHref = localizePath("/blog", locale);

  return (
    <>
      <SiteHeader locale={locale} overlay />
      <main id="main-content">
        <HeroSection locale={locale} />

        {/* 1. Projets choisis */}
        <section id="travaux" className="home-section">
          <div className="wrap">
            <div className="chapter-header">
              <h2>{sec.selectedWorkTitle}</h2>
              <Link href={projectsHref} className="chapter-more">
                <span>
                  {sec.selectedWorkAll} ({PROJECTS.length})
                </span>
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>

            <ol className="selected-list">
              {FEATURED_PROJECTS.map((project, idx) => (
                <li key={project.slug} className="selected-item">
                  <span className="selected-index tabular">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="selected-title-col">
                    <h3>
                      <Link
                        href={localizePath(`/projects/${project.slug}`, locale)}
                        className="selected-link"
                      >
                        {project.title[locale]}
                      </Link>
                    </h3>
                    <p className="selected-meta">
                      <span>{project.context[locale]}</span>
                      <span className="tabular">{project.year}</span>
                      {project.demoId && (
                        <span className="demo-tag">{sec.demoBadge}</span>
                      )}
                    </p>
                  </div>
                  <p className="selected-summary">{project.summary[locale]}</p>
                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.5}
                    className="selected-arrow"
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ol>

            <div className="section-foot-action">
              <Link href={projectsHref} className="chapter-more">
                <span>
                  {sec.selectedWorkBottom} {PROJECTS.length}{" "}
                  {locale === "en" ? "projects" : "projets"}
                </span>
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 2. Recherche & expériences */}
        <section id="research" className="home-section">
          <div className="wrap">
            <div className="chapter-header">
              <h2>{sec.researchTitle}</h2>
              <Link href={`${aboutHref}#perspectives`} className="chapter-more">
                <span>{sec.researchMore}</span>
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>

            <div className="research-feature">
              <div className="research-copy">
                <p className="research-kicker">{RESEARCH_HIGHLIGHT.kicker[locale]}</p>
                <h3>{RESEARCH_HIGHLIGHT.title[locale]}</h3>
                {RESEARCH_HIGHLIGHT.paragraphs[locale].map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                <Link
                  href={localizePath(RESEARCH_HIGHLIGHT.linkHref, locale)}
                  className="research-link"
                >
                  <span>{RESEARCH_HIGHLIGHT.linkLabel[locale]}</span>
                  <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>

              <ResearchFigure locale={locale} />
            </div>

            <div className="secondary-research">
              {SECONDARY_RESEARCH.map((item) => (
                <article key={item.href} className="workshop-link">
                  <span className="workshop-domain">{item.domain[locale]}</span>
                  <Link href={localizePath(item.href, locale)} className="workshop-title">
                    <span>{item.title[locale]}</span>
                    <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                  </Link>
                  <p className="workshop-summary">{item.summary[locale]}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Expérience & formation */}
        <section id="parcours" className="home-section">
          <div className="wrap">
            <div className="chapter-header">
              <h2>{sec.careerTitle}</h2>
              <Link href={`${aboutHref}#parcours`} className="chapter-more">
                <span>{sec.careerMore}</span>
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>

            <div className="career-list">
              {CAREER_ENTRIES.slice(0, 6).map((entry) => (
                <div key={`${entry.organization}-${entry.period.fr}`} className="career-row">
                  <span
                    className={`career-period tabular ${
                      entry.highlight ? "career-period--highlight" : ""
                    }`}
                  >
                    {entry.period[locale]}
                  </span>
                  <div>
                    <h3 className="career-org">{entry.organization}</h3>
                    <p className="career-location">{entry.location[locale]}</p>
                  </div>
                  <p className="career-role">{entry.role[locale]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Carnet d'ingénierie */}
        <section id="notes" className="home-section">
          <div className="wrap">
            <div className="chapter-header">
              <h2>{sec.notesTitle}</h2>
              <Link href={blogHref} className="chapter-more">
                <span>{sec.notesMore}</span>
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>

            <div className="notes-grid">
              {FEATURED_NOTES.map((note) => (
                <article key={note.slug} className="note-card">
                  <div className="note-meta">
                    <span className="note-category">{note.category[locale]}</span>
                    <span className="tabular">{note.date[locale]}</span>
                  </div>
                  <h3>
                    <Link
                      href={localizePath(`/blog/${note.slug}`, locale)}
                      className="note-link"
                    >
                      {note.title[locale]}{" "}
                      <ArrowUpRight
                        size={17}
                        strokeWidth={1.5}
                        style={{ display: "inline", verticalAlign: "-2px" }}
                        aria-hidden="true"
                      />
                    </Link>
                  </h3>
                  <p className="note-summary">{note.summary[locale]}</p>
                  <span className="note-readtime tabular">{note.readingTime[locale]}</span>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
