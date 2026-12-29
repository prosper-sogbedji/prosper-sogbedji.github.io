import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Locale, ProjectItem } from "@/data/types";
import { localizePath } from "@/lib/i18n";
import { ForestRiskDemo } from "./demos/ForestRiskDemo";
import { SmartParkingDemo } from "./demos/SmartParkingDemo";
import { IoTPipelineDemo } from "./demos/IoTPipelineDemo";

interface CaseStudyLayoutProps {
  project: ProjectItem;
  nextProject?: ProjectItem;
  locale?: Locale;
}

export function CaseStudyLayout({
  project,
  nextProject,
  locale = "fr",
}: CaseStudyLayoutProps) {
  const isEn = locale === "en";
  const cs = project.caseStudy;

  const toc = [
    { id: "contexte", label: isEn ? "Context & goals" : "Contexte & enjeux" },
    { id: "methode", label: cs.architectureOrProtocol.title[locale] },
    { id: "resultats", label: cs.results.title[locale] },
    ...(project.demoId
      ? [{ id: "demo", label: isEn ? "Interactive demo" : "Démonstration interactive" }]
      : []),
    { id: "limites", label: cs.limitations.title[locale] },
    { id: "enseignements", label: cs.takeaways.title[locale] },
  ];

  return (
    <div className="wrap">
      <div className="case-layout">
        <aside className="case-sidebar">
          <Link href={localizePath("/projects", locale)} className="back-link">
            <ArrowLeft size={14} strokeWidth={1.6} aria-hidden="true" />
            <span>{isEn ? "All projects" : "Tous les projets"}</span>
          </Link>

          <dl className="case-meta-list">
            <div>
              <dt>{isEn ? "Role" : "Rôle"}</dt>
              <dd>{cs.role[locale]}</dd>
            </div>
            <div>
              <dt>{isEn ? "Period" : "Période"}</dt>
              <dd className="tabular">{project.year}</dd>
            </div>
            <div>
              <dt>{isEn ? "Status" : "Statut"}</dt>
              <dd>{cs.status[locale]}</dd>
            </div>
            <div>
              <dt>{isEn ? "Stack" : "Technologies"}</dt>
              <dd>{project.stack.join(" · ")}</dd>
            </div>
            {(project.repoUrl || project.liveUrl) && (
              <div>
                <dt>{isEn ? "Links" : "Liens"}</dt>
                <dd style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        color: "var(--accent)",
                      }}
                    >
                      {isEn ? "GitHub repository" : "Dépôt GitHub"}
                      <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        color: "var(--accent)",
                      }}
                    >
                      {isEn ? "Live preview" : "Voir en ligne"}
                      <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  )}
                </dd>
              </div>
            )}
          </dl>

          <p className="case-toc-label">{isEn ? "Contents" : "Sommaire"}</p>
          <nav
            className="case-toc"
            aria-label={isEn ? "Case study contents" : "Sommaire de l’étude de cas"}
          >
            {toc.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <article className="case-content">
          <section id="contexte">
            <h2>{isEn ? "Context & goals" : "Contexte & enjeux"}</h2>
            {cs.overview.map((p, idx) => (
              <p key={idx}>{p[locale]}</p>
            ))}
          </section>

          <section id="methode">
            <h2>{cs.architectureOrProtocol.title[locale]}</h2>
            {cs.architectureOrProtocol.paragraphs.map((p, idx) => (
              <p key={idx}>{p[locale]}</p>
            ))}
            <ul className="editorial-list">
              {cs.architectureOrProtocol.bullets.map((b, idx) => (
                <li key={idx}>{b[locale]}</li>
              ))}
            </ul>
          </section>

          <section id="resultats">
            <h2>{cs.results.title[locale]}</h2>
            <div className="metrics-strip">
              {cs.results.metrics.map((metric) => (
                <div key={metric.label.fr} className="metric-box">
                  <div className="metric-box__value tabular">
                    {typeof metric.value === "string"
                      ? metric.value
                      : metric.value[locale]}
                  </div>
                  <div className="metric-box__label">{metric.label[locale]}</div>
                  {metric.detail && (
                    <div className="metric-box__detail">{metric.detail[locale]}</div>
                  )}
                </div>
              ))}
            </div>
            {cs.results.analysis.map((p, idx) => (
              <p key={idx}>{p[locale]}</p>
            ))}
          </section>

          {project.demoId && (
            <section id="demo">
              <h2>{isEn ? "Interactive demo" : "Démonstration interactive"}</h2>
              {project.demoId === "forest-risk" && <ForestRiskDemo locale={locale} />}
              {project.demoId === "smart-parking" && <SmartParkingDemo locale={locale} />}
              {project.demoId === "iot-pipeline" && <IoTPipelineDemo locale={locale} />}
            </section>
          )}

          <section id="limites">
            <h2>{cs.limitations.title[locale]}</h2>
            <ul className="editorial-list">
              {cs.limitations.items.map((item, idx) => (
                <li key={idx}>{item[locale]}</li>
              ))}
            </ul>
          </section>

          <section id="enseignements">
            <h2>{cs.takeaways.title[locale]}</h2>
            <ul className="editorial-list">
              {cs.takeaways.items.map((item, idx) => (
                <li key={idx}>{item[locale]}</li>
              ))}
            </ul>

            {nextProject && (
              <div
                style={{
                  marginTop: "48px",
                  paddingTop: "24px",
                  borderTop: "1px solid var(--line)",
                }}
              >
                <p
                  style={{
                    margin: "0 0 8px",
                    fontSize: "13px",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "var(--faint)",
                  }}
                >
                  {isEn ? "Next project" : "Projet suivant"}
                </p>
                <Link
                  href={localizePath(`/projects/${nextProject.slug}`, locale)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "23px",
                    color: "var(--ink)",
                  }}
                >
                  <span>{nextProject.title[locale]}</span>
                  <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            )}
          </section>
        </article>
      </div>
    </div>
  );
}
