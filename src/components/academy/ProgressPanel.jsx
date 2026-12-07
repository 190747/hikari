import { Link } from "react-router-dom";
import { ACADEMY_BASE } from "./academyConfig";

/**
 * Panel de progreso del estudiante por idioma (Fase 4 conectado con Firestore).
 */
const EMPTY_PROGRESS = { percent: 0, lessons: 0, activities: 0, streak: 0 };

export default function ProgressPanel({ language, progress = EMPTY_PROGRESS }) {
  const stats = [
    { label: "Lecciones", value: progress.lessons },
    { label: "Actividades", value: progress.activities },
    { label: "Días de racha", value: progress.streak },
  ];

  return (
    <aside className="ac-panel ac-reveal" aria-labelledby={`progress-${language.slug}`} data-slot="progress">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
        <h2 id={`progress-${language.slug}`} style={{ margin: 0 }}>Tu progreso</h2>
        <span className="ac-badge ac-badge--ghost" style={{ fontSize: "0.7rem", padding: "0.2rem 0.6rem" }}>
          HIKARI Cloud
        </span>
      </div>

      <div
        className="ac-progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress.percent}
        aria-label={`Progreso en ${language.name}`}
      >
        <span style={{ width: `${progress.percent}%` }} />
      </div>
      <p className="ac-progress-text">{progress.percent}% completado</p>

      <dl className="ac-stats">
        {stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>

      <div style={{ marginTop: "1.25rem", textAlign: "center" }}>
        <Link
          to={`${ACADEMY_BASE}/progreso`}
          className="ac-link-progress"
          style={{ display: "flex", justifyContent: "center", width: "100%", boxSizing: "border-box" }}
          id={`link-my-progress-${language.slug}`}
        >
          📊 Ver detalle en Mi Progreso →
        </Link>
      </div>
    </aside>
  );
}
