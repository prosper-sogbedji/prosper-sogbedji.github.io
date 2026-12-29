"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import type { Locale } from "@/data/types";

interface ContactFormProps {
  locale?: Locale;
}

export function ContactForm({ locale = "fr" }: ContactFormProps) {
  const isEn = locale === "en";
  const [name, setName] = useState("");
  const [subject, setSubject] = useState(
    isEn
      ? "Final-year internship / Technical collaboration"
      : "Stage de fin d’études / Collaboration technique"
  );
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const composedBody = isEn
    ? `Hello Prosper,\n\n${message || "I would like to discuss an opportunity or collaboration."}\n\n— ${name || "Your contact"}`
    : `Bonjour Prosper,\n\n${message || "Je souhaiterais échanger avec vous à propos d’une opportunité."}\n\n— ${name || "Votre interlocuteur"}`;
  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(composedBody)}`;
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    composedBody
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="contact-grid">
      <div>
        <h2
          style={{
            margin: "0 0 20px",
            fontSize: "24px",
            fontWeight: 400,
            color: "var(--accent)",
          }}
        >
          {isEn ? "Direct contact" : "Coordonnées directes"}
        </h2>
        <dl className="contact-list">
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
              <button
                type="button"
                className="copy-btn"
                onClick={handleCopyEmail}
                aria-label={isEn ? "Copy email address" : "Copier l’adresse email"}
              >
                {copied ? (
                  <>
                    <Check size={13} strokeWidth={1.8} />
                    <span>{isEn ? "Copied" : "Copié"}</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} strokeWidth={1.6} />
                    <span>{isEn ? "Copy" : "Copier"}</span>
                  </>
                )}
              </button>
            </dd>
          </div>
          <div>
            <dt>{isEn ? "Phone / WhatsApp" : "Téléphone / WhatsApp"}</dt>
            <dd className="tabular">
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
              >
                {SITE_CONFIG.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt>{isEn ? "Location" : "Localisation"}</dt>
            <dd>{SITE_CONFIG.location[locale]}</dd>
          </div>
          <div>
            <dt>{isEn ? "Profiles" : "Réseaux"}</dt>
            <dd style={{ gap: "20px", fontSize: "16px" }}>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}
              >
                GitHub
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}
              >
                LinkedIn
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <div>
        <h2
          style={{
            margin: "0 0 20px",
            fontSize: "24px",
            fontWeight: 400,
            color: "var(--accent)",
          }}
        >
          {isEn ? "Draft a message" : "Préparer un message"}
        </h2>
        <p style={{ margin: "0 0 24px", color: "var(--quiet)", fontSize: "15px" }}>
          {isEn
            ? "Write your note below: it opens directly in your email client or WhatsApp with no third-party form backend."
            : "Rédigez votre message ci-dessous : il s’ouvre directement dans votre client email ou sur WhatsApp sans passer par un serveur tiers."}
        </p>

        <form className="form-stack" onSubmit={(e) => e.preventDefault()}>
          <div className="form-field">
            <label htmlFor="contact-name">{isEn ? "Your name" : "Votre nom"}</label>
            <input
              id="contact-name"
              type="text"
              className="field-input"
              placeholder={isEn ? "e.g. Jane Doe" : "Ex. Marie Dupont"}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-subject">{isEn ? "Subject" : "Sujet"}</label>
            <input
              id="contact-subject"
              type="text"
              className="field-input"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">{isEn ? "Your message" : "Votre message"}</label>
            <textarea
              id="contact-message"
              rows={5}
              className="field-textarea"
              placeholder={
                isEn
                  ? "Briefly describe the role, project, or question…"
                  : "Décrivez brièvement le contexte, la mission ou la question…"
              }
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", paddingTop: "6px" }}>
            <a href={mailtoHref} className="btn-primary-pill">
              <span>
                {isEn ? "Open in email client" : "Ouvrir dans mon client email"}
              </span>
              <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn-text-link"
            >
              <span>{isEn ? "Continue on WhatsApp" : "Continuer dans WhatsApp"}</span>
              <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
