import { RESEARCH_HIGHLIGHT } from "@/data/research";
import type { Locale } from "@/data/types";

interface ResearchFigureProps {
  locale: Locale;
}

export function ResearchFigure({ locale }: ResearchFigureProps) {
  const { figure } = RESEARCH_HIGHLIGHT;

  return (
    <figure className="benchmark-figure">
      <div className="benchmark-figure__head">
        <span className="benchmark-figure__title">{figure.title[locale]}</span>
        <span className="benchmark-figure__unit">{figure.unit[locale]}</span>
      </div>

      <div className="benchmark-legend" aria-hidden="true">
        <span className="benchmark-legend__item">
          <span className="legend-dot legend-dot--a" />
          <span>{figure.seriesALabel[locale]}</span>
        </span>
        <span className="benchmark-legend__item">
          <span className="legend-dot legend-dot--b" />
          <span>{figure.seriesBLabel[locale]}</span>
        </span>
      </div>

      <table className="benchmark-table">
        <thead>
          <tr>
            <th scope="col">{locale === "en" ? "Metric" : "Indicateur"}</th>
            <th scope="col">{figure.seriesALabel[locale]}</th>
            <th scope="col">{figure.seriesBLabel[locale]}</th>
          </tr>
        </thead>
        <tbody>
          {figure.rows.map((row) => (
            <tr key={row.metric.fr}>
              <td>{row.metric[locale]}</td>
              <td>
                <div className="benchmark-cell">
                  <span className="benchmark-value tabular">{row.seriesAValue}</span>
                  <div className="bar-track" aria-hidden="true">
                    <div
                      className="bar-fill bar-fill--a"
                      style={{ width: `${row.seriesAPercent}%` }}
                    />
                  </div>
                </div>
              </td>
              <td>
                <div className="benchmark-cell">
                  <span className="benchmark-value benchmark-value--accent tabular">
                    {row.seriesBValue}
                  </span>
                  <div className="bar-track" aria-hidden="true">
                    <div
                      className="bar-fill bar-fill--b"
                      style={{ width: `${row.seriesBPercent}%` }}
                    />
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <figcaption className="benchmark-caption">{figure.caption[locale]}</figcaption>
    </figure>
  );
}
