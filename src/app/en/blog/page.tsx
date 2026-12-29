import type { Metadata } from "next";
import { BlogPageView } from "@/components/views/BlogPageView";

export const metadata: Metadata = {
  title: "Engineering Notes",
  description:
    "Technical essays and lessons learned on statistical modeling, real-time AI systems, and time-series analysis.",
  alternates: { languages: { fr: "/blog", en: "/en/blog" } },
};

export default function EnglishBlogPage() {
  return <BlogPageView locale="en" />;
}
