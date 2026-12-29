"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/projects";
import type { Locale, ProjectCategoryId } from "@/data/types";
import { localizePath } from "@/lib/i18n";

interface ProjectsCatalogProps {
  locale?: Locale;
}

export function ProjectsCatalog({ locale = "fr" }: ProjectsCatalogProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | ProjectCategoryId>("all");
  const [demoOnly, setDemoOnly] = useState(false);

  const isEn = locale === "en";
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return PROJECTS.filter((project) => {
      if (category !== "all" && project.category !== category) return false;
      if (demoOnly && !project.demoId) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        project.title[locale],
        project.context[locale],
        project.summary[locale],
        project.categoryLabel[locale],
        ...project.stack,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [category, demoOnly, locale, normalizedQuery]);

  const isFiltered = query.trim() !== "" || category !== "all" || demoOnly;

  const grouped = useMemo(() => {
    return PROJECT_CATEGORIES.map((meta) => ({
      meta,
      items: filtered.filter((p) => p.category === meta.id),
    })).filter((g) => g.items.length > 0);
  }, [filtered]);

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setDemoOnly(false);
  };

  return (
    <div>
      <div className="catalog-toolbar">
        <div style={{ position: "relative" }}>
          <Search
            size={16}
            strokeWidth={1.6}
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "14px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--faint)",
              pointerEvents: "none",
            }}
          />
          <input
            type="search"
            className="field-input"
            style={{ paddingLeft: "40px" }}
            placeholder={
              isEn ? "Search a project or tool…" : "Rechercher un projet ou un outil…"
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={isEn ? "Search projects" : "Rechercher dans les projets"}
          />
        </div>

        <select
          className="field-select"
          value={category}
          onChange={(e) => setCategory(e.target.value as "all" | ProjectCategoryId)}
          aria-label={isEn ? "Filter by category" : "Filtrer par catégorie"}
        >
          <option value="all">
            {isEn
              ? `All categories (${PROJECTS.length})`
              : `Toutes les catégories (${PROJECTS.length})`}
          </option>
          {PROJECT_CATEGORIES.map((cat) => {
            const count = PROJECTS.filter((p) => p.category === cat.id).length;
            return (
              <option key={cat.id} value={cat.id}>
                {cat.title[locale]} ({count})
              </option>
            );
          })}
        </select>

        <button
          type="button"
          className="toggle-chip"
          aria-pressed={demoOnly}
          onClick={() => setDemoOnly((prev) => !prev)}
        >
          <SlidersHorizontal size={14} strokeWidth={1.6} aria-hidden="true" />
          <span>{isEn ? "Interactive demo" : "Démo interactive"}</span>
        </button>
      </div>

      <div className="catalog-status">
        <span className="tabular">
          {isEn
            ? `Showing ${filtered.length} of ${PROJECTS.length} projects`
            : `${filtered.length} ${
                filtered.length > 1 ? "projets affichés" : "projet affiché"
              } sur ${PROJECTS.length}`}
        </span>
        {isFiltered && (
          <button type="button" className="reset-btn" onClick={resetFilters}>
            {isEn ? "Reset filters" : "Réinitialiser les filtres"}
          </button>
        )}
      </div>

      {grouped.length === 0 ? (
        <div
          style={{
            marginTop: "52px",
            padding: "40px 0",
            borderTop: "1px solid var(--line)",
            borderBottom: "1px solid var(--line)",
            textAlign: "center",
            color: "var(--quiet)",
          }}
        >
          <p style={{ margin: "0 0 14px" }}>
            {isEn
              ? "No projects match your current filter."
              : "Aucun projet ne correspond à votre recherche actuelle."}
          </p>
          <button type="button" className="reset-btn" onClick={resetFilters}>
            {isEn ? "Show all projects" : "Afficher tous les projets"}
          </button>
        </div>
      ) : (
        grouped.map(({ meta, items }) => (
          <section key={meta.id} className="catalog-group">
            <div className="catalog-group__head">
              <h2>{meta.title[locale]}</h2>
              <p>
                {meta.description[locale]} ·{" "}
                <span className="tabular">
                  {items.length}{" "}
                  {isEn
                    ? items.length > 1
                      ? "entries"
                      : "entry"
                    : items.length > 1
                      ? "entrées"
                      : "entrée"}
                </span>
              </p>
            </div>

            <ol className="selected-list">
              {items.map((project, idx) => (
                <li key={project.slug} className="selected-item">
                  <span className="selected-index tabular">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="selected-title-col">
                    <h3>
                      <Link
                        href={localizePath(`/projects/${project.slug}`, locale)}
                        className="selected-link"
                      >
                        {project.title[locale]}
                      </Link>
                    </h3>
                    <p className="selected-meta">
                      <span>{project.context[locale]}</span>
                      <span className="tabular">{project.year}</span>
                      {project.demoId && (
                        <span className="demo-tag">
                          {isEn ? "Interactive demo" : "Démo interactive"}
                        </span>
                      )}
                    </p>
                    <div className="stack-pills" style={{ marginTop: "10px" }}>
                      {project.stack.slice(0, 4).map((tech) => (
                        <span key={tech} className="stack-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="selected-summary">{project.summary[locale]}</p>
                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.5}
                    className="selected-arrow"
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ol>
          </section>
        ))
      )}
    </div>
  );
}
