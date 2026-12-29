import type { Metadata } from "next";
import { CvPageView } from "@/components/views/CvPageView";

export const metadata: Metadata = {
  title: "Resume / CV",
  description: "Printable and downloadable resume of Prosper Sogbedji — Software · Data & AI Engineer.",
  alternates: { languages: { fr: "/cv", en: "/en/cv" } },
};

export default function EnglishCvPage() {
  return <CvPageView locale="en" />;
}
