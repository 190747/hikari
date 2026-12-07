import { Link } from "react-router-dom";
import { ACADEMY_BASE } from "../academyConfig";

/**
 * Encabezado de la lección con navegación de salida, título y barra de progreso animada.
 */
export default function LessonHeader({
  lesson,
  progressPercent,
  stageLabel,
}) {
  const coursePath = `${ACADEMY_BASE}/${lesson.languageSlug}`;

  return (
    <header className="ac-lesson-header" role="banner">
      <Link
        to={coursePath}
        className="ac-lesson-exit-btn"
        aria-label={`Salir de la lección y volver al curso de ${lesson.courseTitle}`}
      >
        <span aria-hidden="true">✕</span>
        <span>Salir</span>
      </Link>

      <div className="ac-lesson-progress-wrap">
        <div className="ac-lesson-stage-label">
          <span>{lesson.title}</span>
          <span>{stageLabel}</span>
        </div>
        <div
          className="ac-lesson-progress-track"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progreso de la lección: ${progressPercent}%`}
        >
          <div
            className="ac-lesson-progress-bar"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="ac-lesson-badge-info">
        <span className="ac-badge" lang={lesson.lang}>
          {lesson.unitCode}
        </span>
      </div>
    </header>
  );
}
