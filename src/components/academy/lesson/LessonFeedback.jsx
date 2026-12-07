/**
 * Sección E: Retroalimentación inmediata al responder un ejercicio.
 */
export default function LessonFeedback({
  isCorrect,
  explanation,
  onRetry,
  onNext,
  isLastExercise,
}) {
  return (
    <aside
      className={`ac-feedback-banner ${isCorrect ? "ac-feedback-banner--correct" : "ac-feedback-banner--incorrect"}`}
      role="alert"
      aria-live="assertive"
    >
      <div className="ac-feedback-info">
        <div className="ac-feedback-icon" aria-hidden="true">
          {isCorrect ? "✓" : "✕"}
        </div>
        <div className="ac-feedback-text">
          <h4>{isCorrect ? "¡Excelente trabajo!" : "Casi lo tienes..."}</h4>
          <p>{explanation}</p>
        </div>
      </div>

      <div className="ac-feedback-actions">
        {!isCorrect && (
          <button
            type="button"
            onClick={onRetry}
            className="ac-nav-btn"
            style={{ background: "#fff" }}
            aria-label="Reintentar este ejercicio"
          >
            🔄 Intentar de nuevo
          </button>
        )}

        <button
          type="button"
          onClick={onNext}
          className="ac-btn"
          id="btn-feedback-next"
          aria-label={isLastExercise ? "Ver resultados finales" : "Continuar al siguiente ejercicio"}
        >
          {isLastExercise ? "Ver resultados" : "Continuar"} <span aria-hidden="true">→</span>
        </button>
      </div>
    </aside>
  );
}
