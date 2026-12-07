import { useState, useMemo } from "react";
import { speakText } from "./speechUtils";

/**
 * Ejercicio Tipo 2: Relacionar caracteres con lecturas / significados (Parejas).
 */
export default function MatchingExercise({
  exercise,
  lang,
  onAnswer,
  isAnswered,
}) {
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [selectedRight, setSelectedRight] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [errorPair, setErrorPair] = useState(null);
  const [hasMistake, setHasMistake] = useState(false);

  // Mezclar columna derecha para que no estén alineadas en el mismo orden
  const shuffledRight = useMemo(() => {
    return [...exercise.pairs].sort((a, b) => b.right.localeCompare(a.right));
  }, [exercise.pairs]);

  const verifyMatch = (leftId, rightId) => {
    const isMatch = exercise.pairs.some((p) => p.id === leftId && p.id === rightId);

    if (isMatch) {
      const newMatched = [...matchedPairs, leftId];
      setMatchedPairs(newMatched);
      setSelectedLeft(null);
      setSelectedRight(null);

      const matchedItem = exercise.pairs.find((p) => p.id === leftId);
      if (matchedItem) speakText(matchedItem.left, lang);

      if (newMatched.length === exercise.pairs.length) {
        onAnswer(!hasMistake, "Todas las parejas completadas");
      }
    } else {
      setHasMistake(true);
      setErrorPair({ left: leftId, right: rightId });
      setTimeout(() => {
        setErrorPair(null);
        setSelectedLeft(null);
        setSelectedRight(null);
      }, 700);
    }
  };

  const handleLeftClick = (id, char) => {
    if (isAnswered || matchedPairs.includes(id) || errorPair) return;
    speakText(char, lang);

    if (selectedRight) {
      setSelectedLeft(id);
      verifyMatch(id, selectedRight);
    } else {
      setSelectedLeft(id);
    }
  };

  const handleRightClick = (id) => {
    if (isAnswered || matchedPairs.includes(id) || errorPair) return;

    if (selectedLeft) {
      setSelectedRight(id);
      verifyMatch(selectedLeft, id);
    } else {
      setSelectedRight(id);
    }
  };

  return (
    <div className="ac-exercise-card">
      <div className="ac-exercise-header-row">
        <span className="ac-exercise-type-badge">Relacionar parejas</span>
        <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#5a4b43" }}>
          {matchedPairs.length} de {exercise.pairs.length} parejas
        </span>
      </div>

      <h3 className="ac-exercise-prompt">{exercise.prompt}</h3>
      {exercise.instruction && (
        <p style={{ fontSize: "0.92rem", color: "#6c584c", marginTop: "-0.5rem" }}>
          {exercise.instruction}
        </p>
      )}

      <div className="ac-matching-columns" role="region" aria-label="Cuadrícula para relacionar caracteres">
        {/* Columna Izquierda: Caracteres */}
        <div className="ac-match-col">
          {exercise.pairs.map((item) => {
            const isMatched = matchedPairs.includes(item.id);
            const isSelected = selectedLeft === item.id;
            const isError = errorPair?.left === item.id;

            return (
              <button
                key={`left-${item.id}`}
                type="button"
                className={`ac-match-btn ${isMatched ? "is-matched" : ""} ${isSelected ? "is-selected" : ""} ${isError ? "is-error" : ""}`}
                onClick={() => handleLeftClick(item.id, item.left)}
                disabled={isMatched || isAnswered}
                aria-pressed={isSelected}
                lang={lang}
              >
                {item.left}
              </button>
            );
          })}
        </div>

        {/* Columna Derecha: Lectura / Romaji */}
        <div className="ac-match-col">
          {shuffledRight.map((item) => {
            const isMatched = matchedPairs.includes(item.id);
            const isSelected = selectedRight === item.id;
            const isError = errorPair?.right === item.id;

            return (
              <button
                key={`right-${item.id}`}
                type="button"
                className={`ac-match-btn ${isMatched ? "is-matched" : ""} ${isSelected ? "is-selected" : ""} ${isError ? "is-error" : ""}`}
                onClick={() => handleRightClick(item.id)}
                disabled={isMatched || isAnswered}
                aria-pressed={isSelected}
              >
                {item.right}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
