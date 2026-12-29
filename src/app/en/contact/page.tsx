import type { Metadata } from "next";
import { ContactPageView } from "@/components/views/ContactPageView";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach out to Prosper Sogbedji for a final-year internship (2027), research collaboration, or software, data, and AI work.",
  alternates: { languages: { fr: "/contact", en: "/en/contact" } },
};

export default function EnglishContactPage() {
  return <ContactPageView locale="en" />;
}
