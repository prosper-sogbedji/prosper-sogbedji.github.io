import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import type { EngineeringNote, Locale } from "@/data/types";
import { localizePath } from "@/lib/i18n";

interface NoteDetailPageViewProps {
  locale: Locale;
  note: EngineeringNote;
  nextNote: EngineeringNote;
}

export function NoteDetailPageView({
  locale,
  note,
  nextNote,
}: NoteDetailPageViewProps) {
  const isEn = locale === "en";

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main-content">
        <div className="wrap">
          <div className="page-intro">
            <Link
              href={localizePath("/blog", locale)}
              className="back-link"
              style={{ marginBottom: "20px" }}
            >
              <ArrowLeft size={14} strokeWidth={1.6} aria-hidden="true" />
              <span>{isEn ? "All notes" : "Toutes les notes"}</span>
            </Link>
            <p className="page-kicker">
              {note.category[locale]} ·{" "}
              <span className="tabular">{note.date[locale]}</span> ·{" "}
              <span className="tabular">{note.readingTime[locale]}</span>
            </p>
            <h1 style={{ maxWidth: "24ch" }}>{note.title[locale]}</h1>
            <p className="lead">{note.summary[locale]}</p>
          </div>

          <article
            className="case-content"
            style={{ paddingBlock: "52px 84px", maxWidth: "74ch" }}
          >
            {note.sections.map((section) => (
              <section key={section.heading.fr}>
                <h2>{section.heading[locale]}</h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i}>{p[locale]}</p>
                ))}
                {section.bullets && (
                  <ul className="editorial-list">
                    {section.bullets.map((b, i) => (
                      <li key={i}>{b[locale]}</li>
                    ))}
                  </ul>
                )}
                {section.code && (
                  <div>
                    <pre className="code-block">{section.code}</pre>
                    {section.codeCaption && (
                      <p className="code-caption">{section.codeCaption[locale]}</p>
                    )}
                  </div>
                )}
              </section>
            ))}

            <section>
              <p
                style={{
                  margin: "0 0 8px",
                  fontSize: "13px",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "var(--faint)",
                }}
              >
                {isEn ? "Next note" : "Note suivante"}
              </p>
              <Link
                href={localizePath(`/blog/${nextNote.slug}`, locale)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "23px",
                  color: "var(--ink)",
                }}
              >
                <span>{nextNote.title[locale]}</span>
                <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </section>
          </article>
        </div>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
