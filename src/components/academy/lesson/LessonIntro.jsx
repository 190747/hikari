/**
 * Sección A: Introducción de la lección educativa.
 */
export default function LessonIntro({ lesson, onStart, prevProgress, loadingProgress }) {
  const { title, courseTitle, unitCode, unitTitle, objective, duration, badge, intro } = lesson;

  return (
    <article className="ac-intro-card" aria-labelledby="lesson-intro-title">
      <div className="ac-intro-meta">
        <span className="ac-intro-pill ac-intro-pill--primary">{courseTitle}</span>
        <span className="ac-intro-pill ac-intro-pill--neutral">
          Unidad {unitCode} · {unitTitle}
        </span>
        <span className="ac-intro-pill ac-intro-pill--time">⏱ {duration}</span>
        {badge && <span className="ac-intro-pill ac-intro-pill--accent">{badge}</span>}
      </div>

      {loadingProgress && (
        <div className="ac-intro-loading">
          <span className="ac-spinner-mini" />
          <span>Consultando tu progreso en HIKARI...</span>
        </div>
      )}

      {prevProgress && !loadingProgress && (
        <div
          className={`ac-prev-progress-banner ${
            prevProgress.estado === "completado" ? "is-completed" : "is-active"
          }`}
        >
          <div className="ac-prev-progress-left">
            <span className="ac-prev-progress-icon">
              {prevProgress.estado === "completado" ? "🏆" : "📖"}
            </span>
            <span>
              <strong>Avance anterior:</strong>{" "}
              {prevProgress.estado === "completado"
                ? `Ya completaste esta lección con ${prevProgress.puntuacion}% de aciertos.`
                : "Tienes una sesión previa en curso."}
            </span>
          </div>
          <span className="ac-prev-attempt-badge">
            Intento #{prevProgress.intentos || 1}
          </span>
        </div>
      )}

      <header className="ac-intro-heading-block">
        <h1 id="lesson-intro-title" className="ac-intro-title">
          {title}
        </h1>
      </header>

      <div className="ac-intro-objective" role="region" aria-label="Objetivo de aprendizaje">
        <div className="ac-intro-objective-label">
          <span className="ac-intro-obj-icon" aria-hidden="true">🎯</span>
          <span>Objetivo pedagógico</span>
        </div>
        <p className="ac-intro-objective-text">{objective}</p>
      </div>

      <div className="ac-intro-body">
        <h2 className="ac-intro-headline">{intro.headline}</h2>
        <p className="ac-intro-lead">{intro.lead}</p>

        <ul className="ac-intro-keypoints" aria-label="Puntos clave">
          {intro.keyPoints.map((point, idx) => (
            <li key={idx}>
              <span className="ac-keypoint-num" aria-hidden="true">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="ac-keypoint-text">{point}</span>
            </li>
          ))}
        </ul>

        {intro.culturalTip && (
          <aside className="ac-intro-tip" aria-label="Nota cultural">
            <div className="ac-intro-tip-head">
              <span aria-hidden="true">💡</span>
              <span>Dato cultural</span>
            </div>
            <p className="ac-intro-tip-text">{intro.culturalTip}</p>
          </aside>
        )}
      </div>

      <div className="ac-intro-footer">
        <button
          type="button"
          onClick={onStart}
          className="ac-lesson-start-btn"
          id="btn-start-lesson"
          aria-label="Comenzar explicación de la lección"
        >
          <span>Comenzar lección</span>
          <span className="ac-btn-arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}
