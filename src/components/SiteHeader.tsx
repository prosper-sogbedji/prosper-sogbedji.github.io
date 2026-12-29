"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import type { Locale } from "@/data/types";
import { localizePath, switchLocalePath } from "@/lib/i18n";

interface SiteHeaderProps {
  locale?: Locale;
  overlay?: boolean;
}

export function SiteHeader({ locale = "fr", overlay = false }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const cleanPath =
    pathname && pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;
  const copy = SITE_CONFIG.copy[locale].nav;
  const homePrefix = localizePath("/", locale);
  const projectsHref = localizePath("/projects", locale);
  const aboutHref = localizePath("/about", locale);
  const blogHref = localizePath("/blog", locale);
  const contactHref = localizePath("/contact", locale);
  const cvHref = localizePath(SITE_CONFIG.cvUrl, locale);
  const switchHref = switchLocalePath(cleanPath, locale);

  const navItems = [
    {
      href: projectsHref,
      label: copy.projects,
      active: cleanPath?.startsWith(projectsHref),
    },
    {
      href: `${homePrefix}#research`,
      label: copy.research,
      active: false,
    },
    {
      href: aboutHref,
      label: copy.about,
      active: cleanPath === aboutHref,
    },
    {
      href: blogHref,
      label: copy.notes,
      active: cleanPath?.startsWith(blogHref),
    },
    {
      href: contactHref,
      label: copy.contact,
      active: cleanPath === contactHref,
    },
  ];

  const [monogramBase, monogramDot] = SITE_CONFIG.monogram.endsWith(".")
    ? [SITE_CONFIG.monogram.slice(0, -1), "."]
    : [SITE_CONFIG.monogram, ""];

  return (
    <header
      className={`site-header ${overlay ? "site-header--overlay" : "site-header--solid"}`}
    >
      <div className="wrap site-header__inner">
        <Link href={homePrefix} className="brand-link" aria-label={SITE_CONFIG.fullName}>
          <span className="brand-monogram">
            {monogramBase}
            {monogramDot && <span className="brand-dot">{monogramDot}</span>}
          </span>
          <span className="brand-name">{SITE_CONFIG.shortName}</span>
        </Link>

        <nav
          className="site-nav"
          aria-label={locale === "en" ? "Main navigation" : "Navigation principale"}
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-tools">
          <Link
            href={switchHref}
            className="lang-switch"
            hrefLang={locale === "fr" ? "en" : "fr"}
          >
            {copy.switchLang}
          </Link>
          <Link href={cvHref} className="cv-pill">
            {copy.cv}
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? copy.menuClose : copy.menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={19} strokeWidth={1.6} /> : <Menu size={19} strokeWidth={1.6} />}
        </button>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? "mobile-drawer--open" : ""}`}
      >
        <div className="wrap">
          <nav
            className="mobile-drawer__nav"
            aria-label={locale === "en" ? "Mobile navigation" : "Navigation mobile"}
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={item.active ? "page" : undefined}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            ))}
          </nav>
          <div className="mobile-drawer__tools">
            <Link
              href={switchHref}
              className="lang-switch"
              hrefLang={locale === "fr" ? "en" : "fr"}
              onClick={() => setMenuOpen(false)}
            >
              {copy.switchLang === "EN" ? "English version" : "Version française"}
            </Link>
            <Link
              href={cvHref}
              className="cv-pill"
              onClick={() => setMenuOpen(false)}
            >
              {copy.cv}
              <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
