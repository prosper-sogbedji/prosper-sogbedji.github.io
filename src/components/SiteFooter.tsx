import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import type { Locale } from "@/data/types";
import { localizePath } from "@/lib/i18n";

interface SiteFooterProps {
  locale?: Locale;
}

export function SiteFooter({ locale = "fr" }: SiteFooterProps) {
  const copy = SITE_CONFIG.copy[locale].footer;

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <a href={`mailto:${SITE_CONFIG.email}`} className="footer-email">
              <span>{SITE_CONFIG.email}</span>
              <ArrowUpRight size={26} strokeWidth={1.4} aria-hidden="true" />
            </a>
            <p className="footer-availability">{copy.availability}</p>
          </div>

          <div className="footer-links">
            <Link href={localizePath("/contact", locale)}>{copy.contact}</Link>
            <a href={SITE_CONFIG.githubUrl} target="_blank" rel="noreferrer">
              GitHub
              <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a href={SITE_CONFIG.linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn
              <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </a>
            <Link href={localizePath(SITE_CONFIG.cvUrl, locale)}>
              CV
              <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {SITE_CONFIG.copyrightYear} {copy.rights}
          </span>
          <a
            href="#main-content"
            style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}
          >
            {copy.backToTop}
            <ArrowUp size={14} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
