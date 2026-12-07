import { useState } from "react";
import MultipleChoiceExercise from "./MultipleChoiceExercise";
import MatchingExercise from "./MatchingExercise";
import FillBlankExercise from "./FillBlankExercise";
import LessonFeedback from "./LessonFeedback";

/**
 * Sección D: Orquestador de ejercicios interactivos.
 * Maneja el ciclo de respuesta, retroalimentación y reintentos sin duplicar puntuación.
 */
export default function LessonExercises({
  lesson,
  onComplete,
  onBackToFlashcards,
}) {
  const { exercises, lang } = lesson;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [exerciseKey, setExerciseKey] = useState(0); // Para forzar reinicio limpio en reintento
  const [feedbackState, setFeedbackState] = useState(null); // { isCorrect: boolean, explanation: string }

  // Registro de puntuación: { [exId]: { firstTryCorrect: boolean, resolved: boolean } }
  const [performanceMap, setPerformanceMap] = useState({});

  const currentExercise = exercises[currentIndex];
  const isLast = currentIndex === exercises.length - 1;

  const handleAnswer = (isCorrect, _answerValue) => {
    // Si este ejercicio no se ha registrado aún, anotamos si fue acertado al primer intento
    setPerformanceMap((prev) => {
      const existing = prev[currentExercise.id];
      if (existing) {
        return {
          ...prev,
          [currentExercise.id]: {
            ...existing,
            resolved: isCorrect,
          },
        };
      }
      return {
        ...prev,
        [currentExercise.id]: {
          firstTryCorrect: isCorrect,
          resolved: isCorrect,
        },
      };
    });

    setFeedbackState({
      isCorrect,
      explanation: currentExercise.explanation,
    });
  };

  const handleRetry = () => {
    setFeedbackState(null);
    setExerciseKey((k) => k + 1); // Remonta el componente del ejercicio para reiniciar su estado interno
  };

  const handleNext = () => {
    setFeedbackState(null);
    if (isLast) {
      // Calcular puntuación final
      // Contar cuántos ejercicios se completaron con éxito
      const totalExercises = exercises.length;
      let correctFirstTryCount = 0;
      exercises.forEach((ex) => {
        if (performanceMap[ex.id]?.firstTryCorrect) {
          correctFirstTryCount++;
        }
      });
      // Si el último se resolvió correctamente pero aún no estaba en el estado sincronizado
      if (feedbackState?.isCorrect && !performanceMap[currentExercise.id]) {
        correctFirstTryCount++;
      }

      onComplete({
        correctCount: correctFirstTryCount,
        total: totalExercises,
        percentage: Math.round((correctFirstTryCount / totalExercises) * 100),
      });
    } else {
      setCurrentIndex((i) => i + 1);
      setExerciseKey((k) => k + 1);
    }
  };

  return (
    <div className="ac-exercise-container" aria-labelledby="exercises-flow-heading">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
        <h2 id="exercises-flow-heading" style={{ font: "800 1.25rem var(--font-serif)" }}>
          Práctica interactiva
        </h2>
        <span style={{ font: "800 0.85rem var(--font-main)", letterSpacing: "1px", textTransform: "uppercase", color: "#5a4b43" }}>
          Pregunta {currentIndex + 1} de {exercises.length}
        </span>
      </div>

      {currentExercise.type === "multiple_choice" && (
        <MultipleChoiceExercise
          key={`${currentExercise.id}-${exerciseKey}`}
          exercise={currentExercise}
          lang={lang}
          onAnswer={handleAnswer}
          isAnswered={feedbackState !== null}
        />
      )}

      {currentExercise.type === "matching" && (
        <MatchingExercise
          key={`${currentExercise.id}-${exerciseKey}`}
          exercise={currentExercise}
          lang={lang}
          onAnswer={handleAnswer}
          isAnswered={feedbackState !== null}
        />
      )}

      {currentExercise.type === "fill_blank" && (
        <FillBlankExercise
          key={`${currentExercise.id}-${exerciseKey}`}
          exercise={currentExercise}
          lang={lang}
          onAnswer={handleAnswer}
          isAnswered={feedbackState !== null}
        />
      )}

      {feedbackState && (
        <LessonFeedback
          isCorrect={feedbackState.isCorrect}
          explanation={feedbackState.explanation}
          onRetry={handleRetry}
          onNext={handleNext}
          isLastExercise={isLast}
        />
      )}

      {!feedbackState && currentIndex === 0 && (
        <div style={{ marginTop: "0.5rem" }}>
          <button
            type="button"
            onClick={onBackToFlashcards}
            className="ac-nav-btn"
            aria-label="Repasar tarjetas de vocabulario"
          >
            ← Repasar tarjetas
          </button>
        </div>
      )}
    </div>
  );
}
