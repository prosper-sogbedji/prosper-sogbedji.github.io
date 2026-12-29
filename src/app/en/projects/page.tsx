import type { Metadata } from "next";
import { ProjectsPageView } from "@/components/views/ProjectsPageView";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full catalog of software engineering, data science, statistical modeling, and AI projects by Prosper Sogbedji.",
  alternates: { languages: { fr: "/projects", en: "/en/projects" } },
};

export default function EnglishProjectsPage() {
  return <ProjectsPageView locale="en" />;
}
