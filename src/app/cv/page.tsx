import type { Metadata } from "next";
import { CvPageView } from "@/components/views/CvPageView";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description: "CV éditorial imprimable et téléchargeable de Prosper Sogbedji — Développeur logiciel · Data & IA.",
  alternates: { languages: { fr: "/cv", en: "/en/cv" } },
};

export default function CvPage() {
  return <CvPageView locale="fr" />;
}
