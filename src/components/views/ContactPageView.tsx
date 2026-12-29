import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ContactForm } from "@/components/ContactForm";
import type { Locale } from "@/data/types";

interface ContactPageViewProps {
  locale: Locale;
}

export function ContactPageView({ locale }: ContactPageViewProps) {
  const isEn = locale === "en";

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main-content">
        <div className="wrap">
          <div className="page-intro">
            <p className="page-kicker">
              {isEn ? "Inquiries & opportunities" : "Échanges & opportunités"}
            </p>
            <h1>
              {isEn ? "Professional contact" : "Contact professionnel"}
              <span className="brand-dot">.</span>
            </h1>
            <p className="lead">
              {isEn
                ? "Available for a final-year engineering internship (5–6 months, early 2027), applied research collaborations, or software, data science, and AI work."
                : "Disponible pour un stage de fin d’études (5–6 mois, début 2027), un projet de recherche appliquée ou une collaboration en ingénierie logicielle, data science et IA."}
            </p>
          </div>

          <ContactForm locale={locale} />
        </div>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
