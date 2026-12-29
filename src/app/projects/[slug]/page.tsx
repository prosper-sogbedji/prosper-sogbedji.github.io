import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailPageView } from "@/components/views/ProjectDetailPageView";
import { getProjectBySlug, PROJECTS } from "@/data/projects";

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Projet introuvable" };
  return {
    title: project.title.fr,
    description: project.summary.fr,
    alternates: {
      languages: { fr: `/projects/${slug}`, en: `/en/projects/${slug}` },
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  if (projectIndex === -1) notFound();

  return (
    <ProjectDetailPageView
      locale="fr"
      project={PROJECTS[projectIndex]}
      nextProject={PROJECTS[(projectIndex + 1) % PROJECTS.length]}
    />
  );
}
