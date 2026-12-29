import type { Metadata, Viewport } from "next";
import "@fontsource/gelasio/400.css";
import "@fontsource/gelasio/400-italic.css";
import "@fontsource/gelasio/500.css";
import "@fontsource/gelasio/600.css";
import "@fontsource/gelasio/700.css";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";

export const viewport: Viewport = {
  themeColor: "#090d0c",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: SITE_CONFIG.copy.fr.metaTitle,
    template: `%s · ${SITE_CONFIG.fullName}`,
  },
  description: SITE_CONFIG.copy.fr.metaDescription,
  openGraph: {
    title: SITE_CONFIG.copy.fr.metaTitle,
    description: SITE_CONFIG.copy.fr.metaDescription,
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    siteName: SITE_CONFIG.fullName,
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Prosper Sogbedji — Développeur logiciel · Data & IA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.copy.fr.metaTitle,
    description: SITE_CONFIG.copy.fr.metaDescription,
    images: ["/opengraph-image.png"],
  },
  alternates: {
    languages: {
      fr: "/",
      en: "/en",
    },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_CONFIG.fullName,
  jobTitle: SITE_CONFIG.role.fr,
  email: `mailto:${SITE_CONFIG.email}`,
  url: SITE_CONFIG.siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Abomey-Calavi / Cotonou",
    addressCountry: "BJ",
  },
  sameAs: [SITE_CONFIG.githubUrl, SITE_CONFIG.linkedinUrl],
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "ENSGMM / UNSTIM Abomey",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "INSPEI / UNSTIM Abomey",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body>
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
