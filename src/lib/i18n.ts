import type { Locale } from "@/data/types";

/**
 * Localize an internal path for the given locale.
 * - `fr` strips any `/en` prefix (e.g. `/en/projects` -> `/projects`, `/en` -> `/`).
 * - `en` adds the `/en` prefix (e.g. `/` -> `/en`, `/projects` -> `/en/projects`, `/#research` -> `/en#research`).
 * External URLs, mailto:, tel:, and PDF assets are returned unchanged.
 */
export function localizePath(path: string, locale: Locale): string {
  if (
    !path ||
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("mailto:") ||
    path.startsWith("tel:") ||
    path.startsWith("#") ||
    path.endsWith(".pdf")
  ) {
    return path;
  }

  const hashIdx = path.indexOf("#");
  const rawPathname = hashIdx === -1 ? path : path.slice(0, hashIdx);
  const hash = hashIdx === -1 ? "" : path.slice(hashIdx);

  let normalized = rawPathname.startsWith("/") ? rawPathname : `/${rawPathname}`;

  // Strip any existing /en prefix first
  if (normalized === "/en") {
    normalized = "/";
  } else if (normalized.startsWith("/en/")) {
    normalized = normalized.slice(3);
  }

  if (locale === "fr") {
    return `${normalized}${hash}`;
  }

  if (normalized === "/") {
    return `/en${hash}`;
  }

  return `/en${normalized}${hash}`;
}

/**
 * Map the current pathname to the matching route in the opposite locale.
 * E.g. `/projects/risque-forestier-snb` <-> `/en/projects/risque-forestier-snb`.
 */
export function switchLocalePath(
  pathname: string | null,
  currentLocale: Locale
): string {
  const targetLocale: Locale = currentLocale === "fr" ? "en" : "fr";
  if (!pathname) {
    return targetLocale === "en" ? "/en" : "/";
  }
  return localizePath(pathname, targetLocale);
}
