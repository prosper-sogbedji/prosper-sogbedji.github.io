import type { Metadata } from "next";
import { ContactPageView } from "@/components/views/ContactPageView";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contacter Prosper Sogbedji pour un stage de fin d’études (2027), une collaboration de recherche ou une mission logiciel / data / IA.",
  alternates: { languages: { fr: "/contact", en: "/en/contact" } },
};

export default function ContactPage() {
  return <ContactPageView locale="fr" />;
}
