import { useState } from "react";
import { speakText } from "./speechUtils";

/**
 * Ejercicio Tipo 1: Pregunta de Opción Múltiple.
 */
export default function MultipleChoiceExercise({
  exercise,
  lang,
  onAnswer,
  isAnswered,
}) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleSelect = (idx) => {
    if (isAnswered) return;
    setSelectedIndex(idx);
    const selectedOption = exercise.options[idx];
    onAnswer(selectedOption.isCorrect, selectedOption.text);
  };

  const [isPlaying, setIsPlaying] = useState(false);

  const handleSpeak = () => {
    if (exercise.char && !exercise.charIsRoman) {
      setIsPlaying(true);
      speakText(exercise.char, lang).finally(() => {
        setIsPlaying(false);
      });
    }
  };

  return (
    <div className="ac-exercise-card">
      <div className="ac-exercise-header-row">
        <span className="ac-exercise-type-badge">Opción múltiple</span>
        {exercise.char && !exercise.charIsRoman && (
          <button
            type="button"
            className={`ac-audio-btn ${isPlaying ? "is-playing" : ""}`}
            onClick={handleSpeak}
            title="Escuchar sonido"
            aria-label="Escuchar sonido del carácter"
          >
            🔊
          </button>
        )}
      </div>

      <h3 className="ac-exercise-prompt">{exercise.prompt}</h3>

      {exercise.char && (
        <div className="ac-exercise-target-box">
          <span
            className={exercise.charIsRoman ? "ac-exercise-target-roman" : "ac-exercise-target-char"}
            lang={exercise.charIsRoman ? "es" : lang}
          >
            {exercise.char}
          </span>
        </div>
      )}

      <div className="ac-options-grid" role="group" aria-label="Opciones de respuesta">
        {exercise.options.map((opt, idx) => {
          const isSelected = selectedIndex === idx;
          return (
            <button
              key={idx}
              type="button"
              className={`ac-option-btn ${isSelected ? "is-selected" : ""}`}
              onClick={() => handleSelect(idx)}
              disabled={isAnswered}
              aria-pressed={isSelected}
            >
              <span className="ac-option-key-badge">{idx + 1}</span>
              <span style={{ flex: 1, textAlign: "center" }} lang={exercise.charIsRoman ? lang : "es"}>
                {opt.text}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
