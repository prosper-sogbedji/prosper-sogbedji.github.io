import type { Metadata } from "next";
import { AboutPageView } from "@/components/views/AboutPageView";

export const metadata: Metadata = {
  title: "Parcours",
  description:
    "Parcours académique et professionnel, axes de recherche, distinctions et compétences techniques de Prosper Sogbedji.",
  alternates: { languages: { fr: "/about", en: "/en/about" } },
};

export default function AboutPage() {
  return <AboutPageView locale="fr" />;
}
