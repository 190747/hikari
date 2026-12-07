import { useState } from "react";
import { speakText } from "../lesson/speechUtils";
import hikuImg from "../../../assets/hiku-removebg-preview.png";
import "./MusicLearning.css";

/**
 * =============================================================================
 * HIKARI ACADEMY — Desafío Gamificado de Música K-pop (BTS)
 * =============================================================================
 * - 3 Actividades: Reconocimiento de vocabulario, Lectura de Hangul y Comprensión auditiva.
 * - Sistema de puntos: +10 XP por respuesta correcta, +30 XP por completar el desafío.
 * - Prevención de duplicación al repetir.
 * - Botón "Pregúntale a HIKU" conectado al tutor inteligente.
 */
export default function MusicChallengeView({
  song,
  onCompleteChallenge,
  onAskHiku,
  completedInfo = null
}) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [sessionXP, setSessionXP] = useState(0);
  const [isSpeakingAudio, setIsSpeakingAudio] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const challenges = song.challenges || [];
  const currentChallenge = challenges[currentIdx] || null;
  const totalQuestions = challenges.length;

  // Reproducir audio nativo para ejercicios de comprensión auditiva
  const handlePlayListeningAudio = (word) => {
    setIsSpeakingAudio(true);
    speakText(word, "ko").finally(() => {
      setIsSpeakingAudio(false);
    });
  };

  // Seleccionar una opción
  const handleSelectOption = (opt) => {
    if (isAnswered) return;
    setSelectedOptionId(opt.id);
    setIsAnswered(true);

    if (opt.isCorrect) {
      setCorrectAnswersCount((prev) => prev + 1);
      setSessionXP((prev) => prev + 10);
    }
  };

  // Avanzar a la siguiente pregunta o finalizar
  const handleNextQuestion = () => {
    if (currentIdx + 1 < totalQuestions) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsAnswered(false);
    } else {
      // Completado el desafío: se otorgan +30 XP de bonificación por terminar
      const finalXP = sessionXP + 30;
      setSessionXP(finalXP);
      setIsFinished(true);

      if (onCompleteChallenge) {
        onCompleteChallenge({
          aciertos: correctAnswersCount,
          totalPreguntas: totalQuestions,
          scorePercentage: Math.round((correctAnswersCount / totalQuestions) * 100)
        });
      }
    }
  };

  // Reiniciar desafío
  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOptionId(null);
    setIsAnswered(false);
    setCorrectAnswersCount(0);
    setSessionXP(0);
    setIsFinished(false);
  };

  // Botón para preguntar a HIKU
  const triggerHikuHelp = (customTopic = null) => {
    if (onAskHiku && currentChallenge) {
      const topic = customTopic || `la palabra coreana "${currentChallenge.koreanWord || currentChallenge.listenWord || 'esta lección musical'}"`;
      onAskHiku(topic);
    }
  };

  if (!currentChallenge) {
    return (
      <div className="hk-challenge-card" style={{ textAlign: "center", padding: "2rem" }}>
        <p>No hay preguntas configuradas para esta pista.</p>
      </div>
    );
  }

  // 1. Pantalla de Felicitaciones y Resumen al Finalizar
  if (isFinished) {
    const accuracy = Math.round((correctAnswersCount / totalQuestions) * 100);

    return (
      <div className="hk-challenge-card hk-challenge-results-card" role="region" aria-label="Resultados del desafío">
        <div className="hk-results-header">
          <div className="hk-results-mascot-badge" aria-hidden="true">
            🐶✨
          </div>
          <span className="hk-results-tag">¡Desafío Musical Superado!</span>
          <h3 className="hk-results-title">¡Excelente esfuerzo, ARMY!</h3>
          <p className="hk-results-subtitle">
            Has completado las actividades de aprendizaje de <strong>{song.title}</strong>.
          </p>
        </div>

        {/* Tarjetas de puntuación y XP */}
        <div className="hk-results-stats-grid">
          <div className="hk-results-stat-box">
            <span className="hk-stat-icon">🎯</span>
            <span className="hk-stat-value">{accuracy}%</span>
            <span className="hk-stat-label">Precisión ({correctAnswersCount}/{totalQuestions})</span>
          </div>

          <div className="hk-results-stat-box hk-stat-box--gold">
            <span className="hk-stat-icon">⚡</span>
            <span className="hk-stat-value">+{sessionXP} XP</span>
            <span className="hk-stat-label">Puntos ganados (+30 Bono)</span>
          </div>
        </div>

        {completedInfo?.yaReclamado && (
          <div className="hk-results-duplicate-note">
            <span>ℹ️ Nota: Ya habías obtenido los XP de este desafío anteriormente. Tu mejor puntuación está guardada.</span>
          </div>
        )}

        <div className="hk-results-actions">
          <button
            type="button"
            onClick={handleRestart}
            className="hk-challenge-btn hk-challenge-btn--outline"
          >
            ↺ Repasar desafío
          </button>

          <button
            type="button"
            onClick={() => triggerHikuHelp(`cómo seguir mejorando mi coreano con canciones de BTS como ${song.songName}`)}
            className="hk-challenge-btn hk-challenge-btn--hiku"
          >
            <img src={hikuImg} alt="HIKU" className="hk-hiku-btn-thumb" /> Pregúntale a HIKU sobre esta canción
          </button>
        </div>
      </div>
    );
  }

  // 2. Pantalla de Actividad Activa
  const selectedOpt = currentChallenge.options.find((o) => o.id === selectedOptionId);
  const isCorrect = selectedOpt?.isCorrect === true;

  return (
    <div className="hk-challenge-card" role="region" aria-label={`Desafío de aprendizaje: ${currentChallenge.title}`}>
      {/* Barra Superior del Desafío: Progreso y XP */}
      <div className="hk-challenge-topbar">
        <div className="hk-challenge-step-info">
          <span className="hk-challenge-step-badge">
            Pregunta {currentIdx + 1} de {totalQuestions}
          </span>
          <span className="hk-challenge-type-label">
            {currentChallenge.title}
          </span>
        </div>

        {/* Indicador de XP Acumulados */}
        <div className="hk-challenge-xp-badge" title="Puntos XP acumulados en esta sesión">
          <span className="hk-xp-sparkle">✨</span>
          <span>+{sessionXP} XP</span>
        </div>
      </div>

      {/* Barra de Progreso Visual */}
      <div className="hk-challenge-progress-bar-wrap" aria-hidden="true">
        <div
          className="hk-challenge-progress-fill"
          style={{ width: `${((currentIdx + 1) / totalQuestions) * 100}%` }}
        />
      </div>

      {/* Instrucción del Desafío */}
      <p className="hk-challenge-instruction">
        {currentChallenge.instruction}
      </p>

      {/* Tarjeta Central de la Palabra o Sonido */}
      <div className="hk-challenge-target-box">
        {currentChallenge.type === "listening" ? (
          <div className="hk-listening-control-box">
            <button
              type="button"
              onClick={() => handlePlayListeningAudio(currentChallenge.listenWord)}
              className={`hk-listening-play-btn ${isSpeakingAudio ? "is-speaking" : ""}`}
              aria-label="Escuchar pronunciación coreana"
            >
              <span className="hk-listening-icon" aria-hidden="true">
                {isSpeakingAudio ? "🔊" : "▶"}
              </span>
              <span>{isSpeakingAudio ? "Reproduciendo audio..." : "Escuchar audio nativo 🔊"}</span>
            </button>
            <small className="hk-listening-caption">
              Usa el botón para escuchar la palabra cuantas veces necesites
            </small>
          </div>
        ) : (
          <div className="hk-word-display">
            <span className="hk-word-hangul" lang="ko">
              {currentChallenge.koreanWord}
            </span>
            {currentChallenge.romanization && (
              <span className="hk-word-roman">
                [{currentChallenge.romanization}]
              </span>
            )}
          </div>
        )}
      </div>

      {/* Cuadrícula de Opciones */}
      <div className="hk-options-grid" role="group" aria-label="Opciones de respuesta">
        {currentChallenge.options.map((opt) => {
          const isSelected = selectedOptionId === opt.id;
          let btnClass = "hk-option-btn";

          if (isAnswered) {
            if (opt.isCorrect) {
              btnClass += " is-correct";
            } else if (isSelected && !opt.isCorrect) {
              btnClass += " is-incorrect";
            } else {
              btnClass += " is-disabled";
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelectOption(opt)}
              disabled={isAnswered}
              className={btnClass}
              aria-pressed={isSelected}
            >
              <span className="hk-option-check">
                {isAnswered && opt.isCorrect ? "✓" : isSelected && !opt.isCorrect ? "✕" : "○"}
              </span>
              <span className="hk-option-text">{opt.text}</span>
            </button>
          );
        })}
      </div>

      {/* Banner de Retroalimentación Inmediata */}
      {isAnswered && (
        <div className={`hk-feedback-banner ${isCorrect ? "is-correct" : "is-incorrect"}`} role="alert">
          <div className="hk-feedback-header">
            <span className="hk-feedback-icon" aria-hidden="true">
              {isCorrect ? "🎉 ¡Excelente! +10 XP" : "💡 Casi lo tienes"}
            </span>
            <button
              type="button"
              onClick={() => triggerHikuHelp(`la diferencia o significado de ${currentChallenge.koreanWord || currentChallenge.listenWord}`)}
              className="hk-hiku-inline-btn"
              title="Pedirle una explicación a HIKU"
            >
              <img src={hikuImg} alt="HIKU" className="hk-hiku-btn-thumb" /> Pregúntale a HIKU
            </button>
          </div>
          <p className="hk-feedback-explanation">
            {currentChallenge.explanation}
          </p>
        </div>
      )}

      {/* Pie de Acciones */}
      <div className="hk-challenge-footer">
        <button
          type="button"
          onClick={() => triggerHikuHelp()}
          className="hk-ask-hiku-trigger-btn"
          title="Abrir tutor de ayuda HIKU Sensei"
        >
          <img src={hikuImg} alt="HIKU" className="hk-hiku-btn-thumb" />
          <span>Pregúntale a HIKU</span>
        </button>

        {isAnswered && (
          <button
            type="button"
            onClick={handleNextQuestion}
            className="hk-challenge-next-btn"
            id="btn-next-music-question"
          >
            {currentIdx + 1 < totalQuestions ? "Siguiente pregunta →" : "Ver resultados y reclamar XP 🎉"}
          </button>
        )}
      </div>
    </div>
  );
}
