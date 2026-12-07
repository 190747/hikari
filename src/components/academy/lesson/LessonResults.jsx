import { Link } from "react-router-dom";
import { ACADEMY_BASE } from "../academyConfig";

/**
 * Sección F: Pantalla de Resultados, Bonificación XP y Finalización de la lección.
 */
export default function LessonResults({
  lesson,
  stats,
  onRepeat,
  savingProgress = false,
  savedSuccess = false,
  saveError = null,
  onRetrySave = null,
}) {
  const { correctCount, total, percentage } = stats;
  const coursePath = `${ACADEMY_BASE}/${lesson.languageSlug}`;

  // Cálculo transparente de bonificación XP al completar la lección
  const baseXP = 50;
  const aciertosXP = correctCount * 15;
  const precisionBonusXP = percentage === 100 ? 35 : percentage >= 75 ? 15 : 0;
  const totalXP = baseXP + aciertosXP + precisionBonusXP;

  // Insignia y mensaje motivador según desempeño
  let motivationalMessage = "";
  let hankoEmoji = "光";
  let medalLabel = "🎖️ Insignia de Práctica";

  if (percentage === 100) {
    motivationalMessage =
      lesson.lang === "ko"
        ? "¡Excelente! ¡완벽해요 (Perfección)! Has dominado esta unidad al primer intento. ¡Tu camino en el coreano avanza con fuerza!"
        : "¡Extraordinario! ¡完璧 (Kanpeki)! Has acertado todos los caracteres al primer intento. ¡Tu base en japonés es sólida!";
    hankoEmoji = "極";
    medalLabel = "🏆 Medalla de Oro · Perfección 100%";
  } else if (percentage >= 75) {
    motivationalMessage =
      "¡Muy bien hecho! Has demostrado una gran comprensión de los caracteres. Con un poco más de práctica, los reconocerás al instante.";
    hankoEmoji = "光";
    medalLabel = "🥈 Medalla de Plata · Gran Desempeño";
  } else if (percentage >= 50) {
    motivationalMessage =
      "¡Buen esfuerzo! El aprendizaje de una nueva escritura toma tiempo y repetición. Te recomendamos repasar las tarjetas y volver a intentarlo.";
    hankoEmoji = "学";
    medalLabel = "📘 Insignia en Progreso";
  } else {
    motivationalMessage =
      "¡El primer paso siempre es el más retador! Vuelve a repasar la explicación y las tarjetas para fijar cada sonido.";
    hankoEmoji = "道";
    medalLabel = "🌱 Primer Paso Completado";
  }

  return (
    <div className="ac-results-card" aria-labelledby="results-title">
      <div className="ac-hanko-seal" aria-hidden="true">
        {hankoEmoji}
      </div>

      <div className="ac-badge-info">
        <span className="ac-badge">{lesson.courseTitle}</span>
        <span className="ac-badge ac-badge--ghost">Unidad {lesson.unitCode}</span>
      </div>

      <h2 id="results-title" className="ac-results-title">
        ¡Lección Completada!
      </h2>

      {/* Métricas de precisión y aciertos */}
      <div className="ac-results-score-box">
        <div className="ac-score-metric">
          <span className="ac-score-val">{percentage}%</span>
          <span className="ac-score-lbl">Precisión</span>
        </div>
        <div className="ac-score-divider" />
        <div className="ac-score-metric">
          <span className="ac-score-val" style={{ color: "var(--ac-ink)" }}>
            {correctCount}/{total}
          </span>
          <span className="ac-score-lbl">Aciertos directos</span>
        </div>
      </div>

      {/* Tarjeta de Bonificación y Recompensa XP */}
      <div className="ac-bonus-card" role="region" aria-label="Bonificación obtenida">
        <div className="ac-bonus-top">
          <div className="ac-bonus-medal">{medalLabel}</div>
          <div className="ac-bonus-total-xp">+{totalXP} XP</div>
        </div>

        <div className="ac-bonus-breakdown">
          <div className="ac-bonus-row">
            <span>📖 Lección completada</span>
            <strong>+{baseXP} XP</strong>
          </div>
          <div className="ac-bonus-row">
            <span>✅ Aciertos ({correctCount} × 15 XP)</span>
            <strong>+{aciertosXP} XP</strong>
          </div>
          {precisionBonusXP > 0 && (
            <div className="ac-bonus-row is-highlight">
              <span>{percentage === 100 ? "🌟 Bono de Perfección (100%)" : "✨ Bono de Excelencia (≥75%)"}</span>
              <strong>+{precisionBonusXP} XP</strong>
            </div>
          )}
        </div>

        <div className="ac-bonus-reward-pill">
          🎁 <span><strong>¡+{totalXP} XP sumados a tu cuenta!</strong> Acumula <strong>150 XP</strong> (10% OFF), <strong>300 XP</strong> (15% OFF) o <strong>500 XP</strong> (25% OFF) para descuentos en la tienda.</span>
        </div>
      </div>

      <p className="ac-results-message">{motivationalMessage}</p>

      {/* Indicador de persistencia en Firestore */}
      <div className="ac-sync-status-box" style={{ margin: "0.5rem 0" }}>
        {savingProgress && (
          <div className="ac-sync-pill is-saving">
            <span className="ac-spinner-mini" />
            <span>Guardando tu progreso y bonificación en HIKARI Cloud...</span>
          </div>
        )}

        {savedSuccess && !savingProgress && (
          <div className="ac-sync-pill is-saved">
            <span aria-hidden="true">✓</span>
            <span>Progreso y +{totalXP} XP guardados en tu cuenta</span>
          </div>
        )}

        {saveError && !savingProgress && (
          <div className="ac-sync-pill is-error">
            <span>⚠️ {saveError}</span>
            {onRetrySave && (
              <button
                type="button"
                onClick={onRetrySave}
                className="ac-retry-btn"
              >
                Reintentar
              </button>
            )}
          </div>
        )}
      </div>

      <div className="ac-results-actions">
        <button
          type="button"
          onClick={onRepeat}
          className="ac-explain-back-btn"
          id="btn-repeat-lesson"
          aria-label="Repetir lección y reiniciar respuestas"
        >
          🔄 Repetir lección
        </button>

        <Link
          to={`${ACADEMY_BASE}/progreso`}
          className="ac-explain-back-btn"
          id="btn-view-my-progress"
          aria-label="Ver mi progreso general en HIKARI Academy"
        >
          📊 Mi Progreso
        </Link>

        <Link
          to={coursePath}
          className="ac-lesson-start-btn"
          id="btn-back-to-course"
          aria-label={`Volver al curso de ${lesson.courseTitle}`}
        >
          Volver al curso <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
