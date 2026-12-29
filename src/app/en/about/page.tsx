import type { Metadata } from "next";
import { AboutPageView } from "@/components/views/AboutPageView";

export const metadata: Metadata = {
  title: "About",
  description:
    "Academic and engineering background, research directions, honors, and technical skills of Prosper Sogbedji.",
  alternates: { languages: { fr: "/about", en: "/en/about" } },
};

export default function EnglishAboutPage() {
  return <AboutPageView locale="en" />;
}
