import type { Metadata } from "next";
import { BlogPageView } from "@/components/views/BlogPageView";

export const metadata: Metadata = {
  title: "Carnet d’ingénierie",
  description:
    "Notes techniques et retours d’expérience sur la modélisation statistique, les systèmes IA temps réel et les séries temporelles.",
  alternates: { languages: { fr: "/blog", en: "/en/blog" } },
};

export default function BlogPage() {
  return <BlogPageView locale="fr" />;
}
