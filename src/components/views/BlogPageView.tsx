import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ENGINEERING_NOTES } from "@/data/notes";
import type { Locale } from "@/data/types";
import { localizePath } from "@/lib/i18n";

interface BlogPageViewProps {
  locale: Locale;
}

export function BlogPageView({ locale }: BlogPageViewProps) {
  const isEn = locale === "en";

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main-content">
        <div className="wrap">
          <div className="page-intro">
            <p className="page-kicker">
              {isEn ? "Engineering notes" : "Carnet d’ingénierie"}
            </p>
            <h1>
              {isEn ? "Notes & field lessons" : "Notes & retours"}
              <span className="brand-dot">.</span>
            </h1>
            <p className="lead">
              {isEn
                ? "Short editorial essays on architecture decisions, honest statistical diagnostics, and lessons drawn from real projects."
                : "Court format éditorial consacré aux choix d’architecture, aux diagnostics statistiques honnêtes et aux enseignements tirés de projets concrets."}
            </p>
          </div>

          <section style={{ paddingBlock: "52px 92px" }}>
            <div className="notes-grid">
              {ENGINEERING_NOTES.map((note) => (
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
                  <span className="note-readtime tabular">
                    {note.readingTime[locale]}
                  </span>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
