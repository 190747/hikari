import { useState } from "react";
import { speakText } from "./speechUtils";

/**
 * Ejercicio Tipo 3: Completar una palabra o identificar el carácter correcto.
 */
export default function FillBlankExercise({
  exercise,
  lang,
  onAnswer,
  isAnswered,
}) {
  const [selectedOption, setSelectedOption] = useState(null);

  const handleSelect = (option) => {
    if (isAnswered) return;
    setSelectedOption(option.text);
    onAnswer(option.isCorrect, option.text);
  };

  const [isPlaying, setIsPlaying] = useState(false);

  const handleSpeak = () => {
    const fullWord = exercise.displayWord.replace("_", selectedOption || "");
    if (fullWord.trim()) {
      setIsPlaying(true);
      speakText(fullWord, lang).finally(() => {
        setIsPlaying(false);
      });
    }
  };

  return (
    <div className="ac-exercise-card">
      <div className="ac-exercise-header-row">
        <span className="ac-exercise-type-badge">Completar palabra</span>
        {isAnswered && (
          <button
            type="button"
            className={`ac-audio-btn ${isPlaying ? "is-playing" : ""}`}
            onClick={handleSpeak}
            title="Escuchar palabra completa"
            aria-label="Escuchar palabra completa"
          >
            🔊
          </button>
        )}
      </div>

      <h3 className="ac-exercise-prompt">{exercise.prompt}</h3>

      <div className="ac-fill-blank-card">
        <div className="ac-fill-word-display" role="region" aria-label="Palabra para completar">
          {exercise.displayWord.split(" ").map((token, idx) => {
            if (token === "_") {
              return (
                <span
                  key={idx}
                  className={`ac-slot-empty ${selectedOption ? "is-filled" : ""}`}
                  aria-label={selectedOption ? `Completado con ${selectedOption}` : "Espacio vacío por completar"}
                  lang={lang}
                >
                  {selectedOption || "?"}
                </span>
              );
            }
            return (
              <span key={idx} className="ac-slot-char" lang={lang}>
                {token}
              </span>
            );
          })}
        </div>

        {exercise.meaning && (
          <p className="ac-fill-meaning">
            Significado: <strong>{exercise.meaning}</strong>
            {exercise.romanHint && (
              <span style={{ marginLeft: "0.5rem", color: "#6c584c", fontWeight: 500 }}>
                ({exercise.romanHint})
              </span>
            )}
          </p>
        )}
      </div>

      <div className="ac-options-grid" role="group" aria-label="Opciones de caracteres para completar">
        {exercise.options.map((opt, idx) => {
          const isSelected = selectedOption === opt.text;
          return (
            <button
              key={idx}
              type="button"
              className={`ac-option-btn ${isSelected ? "is-selected" : ""}`}
              onClick={() => handleSelect(opt)}
              disabled={isAnswered}
              aria-pressed={isSelected}
            >
              <span className="ac-option-key-badge">{idx + 1}</span>
              <span style={{ flex: 1, textAlign: "center" }} lang={lang}>
                {opt.text}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
