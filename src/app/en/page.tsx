import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: SITE_CONFIG.copy.en.metaTitle },
  description: SITE_CONFIG.copy.en.metaDescription,
  alternates: {
    canonical: "/en/",
    languages: {
      fr: "/",
      en: "/en/",
    },
  },
};

export default function EnglishHomePage() {
  return <HomeView locale="en" />;
}
