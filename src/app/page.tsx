import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      fr: "/",
      en: "/en/",
    },
  },
};

export default function HomePage() {
  return <HomeView locale="fr" />;
}
