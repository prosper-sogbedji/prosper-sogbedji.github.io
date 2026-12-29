"use client";

import { Download, Printer } from "lucide-react";
import type { Locale } from "@/data/types";

interface PrintCvButtonProps {
  locale?: Locale;
  pdfHref: string;
}

export function PrintCvButton({ locale = "fr", pdfHref }: PrintCvButtonProps) {
  const isEn = locale === "en";

  return (
    <div
      className="no-print"
      style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}
    >
      <a href={pdfHref} download className="btn-primary-pill">
        <Download size={16} strokeWidth={1.7} aria-hidden="true" />
        <span>{isEn ? "Download Resume (PDF)" : "Télécharger le CV (PDF)"}</span>
      </a>
      <button
        type="button"
        className="cv-pill"
        style={{ background: "transparent", cursor: "pointer", minHeight: "46px", padding: "0 20px" }}
        onClick={() => window.print()}
      >
        <Printer size={15} strokeWidth={1.6} aria-hidden="true" />
        <span>{isEn ? "Print" : "Imprimer"}</span>
      </button>
    </div>
  );
}
