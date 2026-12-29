import type { Metadata } from "next";
import { ProjectsPageView } from "@/components/views/ProjectsPageView";

export const metadata: Metadata = {
  title: "Projets",
  description:
    "Catalogue complet des projets logiciels, data science, modélisation statistique et IA de Prosper Sogbedji.",
  alternates: { languages: { fr: "/projects", en: "/en/projects" } },
};

export default function ProjectsPage() {
  return <ProjectsPageView locale="fr" />;
}
