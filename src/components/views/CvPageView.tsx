import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PrintCvButton } from "@/components/PrintCvButton";
import { SITE_CONFIG } from "@/data/site";
import { CAREER_ENTRIES, DISTINCTIONS, SKILL_GROUPS } from "@/data/career";
import { FEATURED_PROJECTS } from "@/data/projects";
import type { Locale } from "@/data/types";
import { localizePath } from "@/lib/i18n";

interface CvPageViewProps {
  locale: Locale;
}

export function CvPageView({ locale }: CvPageViewProps) {
  const isEn = locale === "en";
  const experiences = CAREER_ENTRIES.filter((e) => !e.isEducation);
  const education = CAREER_ENTRIES.filter((e) => e.isEducation);

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main-content">
        <div className="wrap">
          <div
            className="no-print"
            style={{
              paddingTop: "40px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
            }}
          >
            <Link
              href={localizePath("/", locale)}
              className="back-link"
              style={{ marginBottom: 0 }}
            >
              <ArrowLeft size={14} strokeWidth={1.6} aria-hidden="true" />
              <span>{isEn ? "Back to home" : "Retour à l’accueil"}</span>
            </Link>
            <PrintCvButton locale={locale} pdfHref={SITE_CONFIG.cvPdf[locale]} />
          </div>

          <article className="cv-sheet">
            <header className="cv-header">
              <div>
                <h1
                  style={{
                    margin: 0,
                    fontSize: "clamp(32px, 4vw, 44px)",
                    fontWeight: 400,
                    color: "var(--ink)",
                  }}
                >
                  {SITE_CONFIG.fullName}
                </h1>
                <p
                  style={{
                    margin: "6px 0 0",
                    fontSize: "19px",
                    fontStyle: "italic",
                    color: "var(--accent)",
                  }}
                >
                  {SITE_CONFIG.role[locale]}
                </p>
                <p
                  style={{
                    margin: "10px 0 0",
                    fontSize: "14.5px",
                    color: "var(--quiet)",
                    maxWidth: "58ch",
                  }}
                >
                  {isEn
                    ? "Final-year engineering student at ENSGMM / UNSTIM (Stochastic Modeling, Statistics & Finance). Seeking a 5–6 month final-year internship starting in early 2027."
                    : "Élève-ingénieur en dernière année à l’ENSGMM / UNSTIM (spécialité Modélisation aléatoire, statistique et finance). Stage de fin d’études (5–6 mois) recherché début 2027."}
                </p>
              </div>
              <div style={{ fontSize: "14px", color: "var(--quiet)", lineHeight: 1.8 }}>
                <div>{SITE_CONFIG.location[locale]}</div>
                <div className="tabular">{SITE_CONFIG.phone}</div>
                <div>
                  <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                </div>
                <div>github.com/prosper-sogbedji</div>
                <div>linkedin.com/in/prosper-sogbedji</div>
              </div>
            </header>

            <section className="cv-section">
              <h2>
                {isEn
                  ? "Experience & research"
                  : "Expériences professionnelles & recherche"}
              </h2>
              {experiences.map((exp) => (
                <div key={exp.organization} style={{ marginBottom: "18px" }}>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      gap: "8px",
                    }}
                  >
                    <strong style={{ fontWeight: 600, color: "var(--ink)" }}>
                      {exp.organization} — {exp.location[locale]}
                    </strong>
                    <span
                      className="tabular"
                      style={{ fontSize: "13.5px", color: "var(--faint)" }}
                    >
                      {exp.period[locale]}
                    </span>
                  </div>
                  <p
                    style={{
                      margin: "4px 0 0",
                      fontSize: "14.5px",
                      color: "var(--quiet)",
                    }}
                  >
                    {exp.role[locale]}
                  </p>
                </div>
              ))}
            </section>

            <section className="cv-section">
              <h2>{isEn ? "Education" : "Formation académique"}</h2>
              {education.map((edu) => (
                <div key={edu.organization} style={{ marginBottom: "18px" }}>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      gap: "8px",
                    }}
                  >
                    <strong style={{ fontWeight: 600, color: "var(--ink)" }}>
                      {edu.organization}
                    </strong>
                    <span
                      className="tabular"
                      style={{ fontSize: "13.5px", color: "var(--faint)" }}
                    >
                      {edu.period[locale]}
                    </span>
                  </div>
                  <p
                    style={{
                      margin: "4px 0 0",
                      fontSize: "14.5px",
                      color: "var(--quiet)",
                    }}
                  >
                    {edu.role[locale]}
                  </p>
                </div>
              ))}
            </section>

            <section className="cv-section">
              <h2>{isEn ? "Selected projects" : "Projets sélectionnés"}</h2>
              <ul className="editorial-list" style={{ maxWidth: "none" }}>
                {FEATURED_PROJECTS.slice(0, 6).map((p) => (
                  <li key={p.slug}>
                    <strong style={{ fontWeight: 600, color: "var(--ink)" }}>
                      {p.title[locale]}
                    </strong>{" "}
                    (<span className="tabular">{p.year}</span>) — {p.summary[locale]}
                  </li>
                ))}
              </ul>
            </section>

            <section className="cv-section">
              <h2>
                {isEn ? "Honors & certifications" : "Distinctions & certifications"}
              </h2>
              <ul className="editorial-list" style={{ maxWidth: "none" }}>
                {DISTINCTIONS.map((d) => (
                  <li key={d.title.fr}>
                    <strong style={{ fontWeight: 600, color: "var(--ink)" }}>
                      {d.title[locale]}
                    </strong>{" "}
                    — {d.issuer} (<span className="tabular">{d.year}</span>)
                    {isEn ? ": " : " : "}
                    {d.detail[locale]}
                  </li>
                ))}
              </ul>
            </section>

            <section className="cv-section">
              <h2>{isEn ? "Technical skills & languages" : "Compétences & langues"}</h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "18px",
                }}
              >
                {SKILL_GROUPS.map((g) => (
                  <div key={g.id}>
                    <strong
                      style={{
                        display: "block",
                        fontWeight: 600,
                        color: "var(--ink)",
                        marginBottom: "4px",
                      }}
                    >
                      {g.title[locale]}
                    </strong>
                    <p style={{ margin: 0, fontSize: "14px", color: "var(--quiet)" }}>
                      {g.items.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
              <p
                style={{
                  margin: "18px 0 0",
                  fontSize: "14px",
                  color: "var(--quiet)",
                }}
              >
                <strong style={{ fontWeight: 600, color: "var(--ink)" }}>
                  {isEn ? "Languages:" : "Langues :"}
                </strong>{" "}
                {isEn
                  ? "French (C2 / native) · English (B2 technical & written) · Fon, Mina (native)."
                  : "Français (C2 / maternel) · Anglais (B2 technique & rédactionnel) · Fon, Mina (maternelles)."}
              </p>
            </section>
          </article>
        </div>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
