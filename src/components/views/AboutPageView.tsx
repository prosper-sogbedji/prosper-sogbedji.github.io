import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CAREER_ENTRIES, DISTINCTIONS, SKILL_GROUPS } from "@/data/career";
import { RESEARCH_PERSPECTIVES } from "@/data/research";
import { SITE_CONFIG } from "@/data/site";
import type { Locale } from "@/data/types";
import { localizePath } from "@/lib/i18n";

interface AboutPageViewProps {
  locale: Locale;
}

export function AboutPageView({ locale }: AboutPageViewProps) {
  const isEn = locale === "en";

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main-content">
        <div className="wrap">
          <div className="page-intro">
            <p className="page-kicker">{isEn ? "About · Profile" : "À propos · Profil"}</p>
            <h1>
              {SITE_CONFIG.fullName}
              <span className="brand-dot">.</span>
            </h1>
            <p className="lead">
              {isEn
                ? "Final-year engineering student at ENSGMM / UNSTIM (Abomey, Benin), specializing in stochastic modeling, statistics, and software systems applied to data and AI. Seeking a 5–6 month final-year internship starting in early 2027."
                : "Élève-ingénieur en dernière année à l’ENSGMM / UNSTIM (Abomey, Bénin), spécialisé en modélisation aléatoire, statistique et systèmes logiciels appliqués à la data et à l’IA. À la recherche d’un stage de fin d’études de 5 à 6 mois début 2027."}
            </p>
            <div style={{ marginTop: "24px", display: "flex", flexWrap: "wrap", gap: "18px" }}>
              <Link href={localizePath("/cv", locale)} className="btn-primary-pill">
                <span>
                  {isEn ? "View printable resume" : "Consulter le CV imprimable"}
                </span>
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </Link>
              <Link href={localizePath("/contact", locale)} className="btn-text-link">
                <span>{isEn ? "Get in touch" : "Prendre contact"}</span>
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <section id="parcours" className="home-section">
            <div className="chapter-header">
              <h2>
                {isEn ? "Experience & education" : "Expériences & formation"}
              </h2>
              <span style={{ fontSize: "14px", color: "var(--faint)" }}>
                2022 — 2027
              </span>
            </div>
            <div className="career-list">
              {CAREER_ENTRIES.map((entry) => (
                <div
                  key={`${entry.organization}-${entry.period.fr}`}
                  className="career-row"
                >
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
                  <div>
                    <p className="career-role" style={{ color: "var(--ink)" }}>
                      {entry.role[locale]}
                    </p>
                    <p
                      className="career-role"
                      style={{ marginTop: "8px", fontSize: "14.5px", color: "var(--faint)" }}
                    >
                      {entry.description[locale]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="perspectives" className="home-section">
            <div className="chapter-header">
              <h2>
                {isEn
                  ? "Research & engineering directions"
                  : "Axes de recherche & d’ingénierie"}
              </h2>
            </div>
            <ol className="selected-list">
              {RESEARCH_PERSPECTIVES.map((axis) => (
                <li key={axis.index} className="axis-item">
                  <span className="selected-index tabular">{axis.index}</span>
                  <div className="selected-title-col">
                    <h3>{axis.title[locale]}</h3>
                    <p className="selected-meta">{axis.focus[locale]}</p>
                  </div>
                  <p className="selected-summary">{axis.description[locale]}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="distinctions" className="home-section">
            <div className="chapter-header">
              <h2>
                {isEn ? "Honors & certifications" : "Distinctions & certifications"}
              </h2>
            </div>
            <div className="career-list">
              {DISTINCTIONS.map((item) => (
                <div key={item.title.fr} className="career-row">
                  <span className="career-period tabular">{item.year}</span>
                  <div>
                    <h3 className="career-org">{item.title[locale]}</h3>
                    <p className="career-location">{item.issuer}</p>
                  </div>
                  <p className="career-role">{item.detail[locale]}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="competences" className="home-section">
            <div className="chapter-header">
              <h2>{isEn ? "Technical skills" : "Compétences techniques"}</h2>
            </div>
            <div className="skills-grid">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="skill-group">
                  <h3>{group.title[locale]}</h3>
                  <p>{group.description[locale]}</p>
                  <div className="stack-pills" style={{ marginTop: 0 }}>
                    {group.items.map((skill) => (
                      <span key={skill} className="stack-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
