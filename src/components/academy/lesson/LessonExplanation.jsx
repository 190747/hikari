import { useState } from "react";
import { speakText } from "./speechUtils";

/**
 * Sección B: Explicación educativa con caracteres, romanización, pronunciación y notas culturales.
 */
export default function LessonExplanation({ lesson, onContinue, onBack }) {
  const { explanation, lang } = lesson;
  const [activeSpeechKey, setActiveSpeechKey] = useState(null);

  const handleSpeak = (text, key) => {
    setActiveSpeechKey(key);
    speakText(text, lang).finally(() => {
      setActiveSpeechKey((prev) => (prev === key ? null : prev));
    });
  };

  return (
    <div className="ac-explain-wrap" aria-labelledby="lesson-explain-heading">
      <header className="ac-explain-header">
        <span className="ac-explain-kicker">📖 Guía de Estudio</span>
        <h2 id="lesson-explain-heading">{explanation.title}</h2>
        <p className="ac-explain-summary">{explanation.summary}</p>
      </header>

      {explanation.culturalNote && (
        <aside className="ac-cultural-banner" aria-label={explanation.culturalNote.title}>
          <div className="ac-cultural-icon-box" aria-hidden="true">🏯</div>
          <div className="ac-cultural-content">
            <h3>{explanation.culturalNote.title}</h3>
            <p>{explanation.culturalNote.text}</p>
          </div>
        </aside>
      )}

      <div className="ac-explain-grid">
        {explanation.items.map((item, idx) => (
          <article
            key={idx}
            className="ac-explain-card"
            aria-label={`Carácter ${item.char}, romanizado como ${item.roman}`}
          >
            <div className="ac-explain-card-top">
              <div className="ac-explain-glyph-wrap">
                <span className="ac-explain-glyph" lang={lang}>{item.char}</span>
                <span className="ac-explain-roman">{item.roman}</span>
              </div>
              <button
                type="button"
                className={`ac-audio-btn ${activeSpeechKey === `char-${idx}` ? "is-playing" : ""}`}
                onClick={() => handleSpeak(item.char, `char-${idx}`)}
                title={`Escuchar pronunciación de ${item.char}`}
                aria-label={`Escuchar pronunciación de ${item.char}`}
              >
                <span aria-hidden="true">🔊</span>
              </button>
            </div>

            <p className="ac-explain-sound">
              <strong>Sonido:</strong> {item.sound}
            </p>

            {item.mnemonic && (
              <div className="ac-explain-mnemonic">
                <span className="ac-mnemonic-icon" aria-hidden="true">💡</span>
                <span>{item.mnemonic}</span>
              </div>
            )}

            {item.example && (
              <div className="ac-explain-example">
                <div className="ac-explain-example-left">
                  <span className="ac-example-word" lang={lang}>{item.example.word}</span>
                  <span className="ac-example-roman">({item.example.roman})</span>
                </div>
                <div className="ac-explain-example-right">
                  <span className="ac-example-trans">{item.example.meaning}</span>
                  <button
                    type="button"
                    className={`ac-audio-btn ac-audio-btn--sm ${activeSpeechKey === `ex-${idx}` ? "is-playing" : ""}`}
                    onClick={() => handleSpeak(item.example.word, `ex-${idx}`)}
                    title={`Escuchar ${item.example.word}`}
                    aria-label={`Escuchar ${item.example.word}`}
                  >
                    <span aria-hidden="true">🔊</span>
                  </button>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>

      <footer className="ac-explain-footer">
        <button
          type="button"
          onClick={onBack}
          className="ac-explain-back-btn"
          aria-label="Volver a la introducción"
        >
          <span>←</span>
          <span>Introducción</span>
        </button>

        <button
          type="button"
          onClick={onContinue}
          className="ac-lesson-start-btn ac-explain-next-btn"
          id="btn-goto-flashcards"
          aria-label="Continuar a las tarjetas de práctica"
        >
          <span>Tarjetas interactivas</span>
          <span className="ac-btn-arrow" aria-hidden="true">→</span>
        </button>
      </footer>
    </div>
  );
}
