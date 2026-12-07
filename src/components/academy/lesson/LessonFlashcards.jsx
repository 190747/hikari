import { useState } from "react";
import { speakText } from "./speechUtils";

/**
 * Sección C: Tarjetas interactivas (Flashcards 3D) con volteo suave y audio.
 */
export default function LessonFlashcards({ lesson, onContinue, onBack }) {
  const { flashcards, lang } = lesson;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = flashcards[currentIndex];
  const total = flashcards.length;

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleNext = () => {
    setIsFlipped(false);
    if (currentIndex < total - 1) {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      handleFlip();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      if (currentIndex < total - 1) handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (currentIndex > 0) handlePrev();
    }
  };

  const [isPlaying, setIsPlaying] = useState(false);

  const handleSpeak = (e, text) => {
    e.stopPropagation();
    setIsPlaying(true);
    speakText(text, lang).finally(() => {
      setIsPlaying(false);
    });
  };

  return (
    <div className="ac-flashcards-wrap" aria-labelledby="flashcards-title">
      <div className="ac-flashcards-controls-top">
        <h2 id="flashcards-title" style={{ font: "800 1.25rem var(--font-serif)" }}>
          Tarjetas de práctica
        </h2>
        <span className="ac-card-counter" aria-live="polite">
          Tarjeta {currentIndex + 1} de {total}
        </span>
      </div>

      {/* Tarjeta 3D */}
      <div
        className={`ac-card-container-3d ${isFlipped ? "is-flipped" : ""}`}
        onClick={handleFlip}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        aria-label={`Tarjeta ${currentIndex + 1}: ${currentCard.char}. Pulsa espacio o haz clic para voltear y ver la lectura.`}
      >
        <div className="ac-card-inner">
          {/* Frente de la tarjeta */}
          <div className="ac-card-face ac-card-face--front">
            <div className="ac-face-tag">
              <span className="ac-badge ac-badge--ghost">Carácter</span>
              <button
                type="button"
                className={`ac-audio-btn ${isPlaying ? "is-playing" : ""}`}
                onClick={(e) => handleSpeak(e, currentCard.char)}
                title={`Pronunciar ${currentCard.char}`}
                aria-label={`Pronunciar ${currentCard.char}`}
              >
                🔊
              </button>
            </div>

            <div className="ac-card-big-char" lang={lang}>
              {currentCard.char}
            </div>

            <p className="ac-card-hint">
              <span aria-hidden="true">🔄</span> Toca para voltear y revelar lectura
            </p>
          </div>

          {/* Reverso de la tarjeta */}
          <div className="ac-card-face ac-card-face--back">
            <div className="ac-face-tag">
              <span className="ac-badge">Lectura y sonido</span>
              <button
                type="button"
                className={`ac-audio-btn ${isPlaying ? "is-playing" : ""}`}
                onClick={(e) => handleSpeak(e, currentCard.char)}
                title={`Pronunciar ${currentCard.char}`}
                aria-label={`Pronunciar ${currentCard.char}`}
              >
                🔊
              </button>
            </div>

            <div className="ac-back-info">
              <div className="ac-back-roman">{currentCard.roman}</div>
              <div className="ac-back-sound">{currentCard.soundHint}</div>
              {currentCard.mnemonic && (
                <div style={{ fontSize: "0.85rem", opacity: 0.85 }}>
                  💡 {currentCard.mnemonic}
                </div>
              )}
            </div>

            {currentCard.exampleWord && (
              <div className="ac-back-example">
                <span className="ac-back-example-kr" lang={lang}>
                  {currentCard.exampleWord}
                </span>
                <span className="ac-back-example-meaning">
                  ({currentCard.exampleRoman}) — {currentCard.exampleMeaning}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Controles de navegación de tarjetas */}
      <div className="ac-flashcards-nav">
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="ac-nav-btn"
          aria-label="Tarjeta anterior"
        >
          ← Anterior
        </button>

        <button
          type="button"
          onClick={handleFlip}
          className="ac-nav-btn"
          style={{ background: "var(--ac-paper-2)" }}
          aria-label="Voltear tarjeta"
        >
          🔄 Voltear
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={currentIndex === total - 1}
          className="ac-nav-btn"
          aria-label="Tarjeta siguiente"
        >
          Siguiente →
        </button>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", maxWidth: "520px", marginTop: "1rem" }}>
        <button
          type="button"
          onClick={onBack}
          className="ac-nav-btn"
          aria-label="Volver a la explicación"
        >
          ← Explicación
        </button>

        <button
          type="button"
          onClick={onContinue}
          className="ac-btn"
          id="btn-goto-exercises"
          aria-label="Continuar a los ejercicios interactivos"
        >
          Resolver ejercicios <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
