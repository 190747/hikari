import { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import {
  iniciarProgresoLeccion,
  completarProgresoLeccion,
  obtenerProgresoLeccion
} from "../../../services/progressService";
import { getLessonById, getPilotLessonForLanguage } from "../data/lessonsData";
import { ACADEMY_BASE } from "../academyConfig";
import LessonHeader from "./LessonHeader";
import LessonIntro from "./LessonIntro";
import LessonExplanation from "./LessonExplanation";
import LessonFlashcards from "./LessonFlashcards";
import LessonExercises from "./LessonExercises";
import LessonResults from "./LessonResults";
import TutorDrawer from "../tutor/TutorDrawer";
import { usePageTitle } from "../useAcademyMotion";
import "./Lesson.css";

const STAGES = {
  INTRO: "intro",
  EXPLANATION: "explanation",
  FLASHCARDS: "flashcards",
  EXERCISES: "exercises",
  RESULTS: "results",
};

/**
 * Contenedor Maestro de Lección Interactiva (Reutilizable para cualquier idioma y lección).
 * Fase 4: Persistencia y seguimiento del progreso del estudiante en Firestore.
 */
export default function LessonPage() {
  const { langSlug, lessonId } = useParams();
  const { currentUser } = useAuth();

  // Buscar por ID específico o buscar lección piloto según el slug
  const lesson = getLessonById(lessonId) || getPilotLessonForLanguage(langSlug);

  usePageTitle(
    lesson
      ? `${lesson.title} | ${lesson.courseTitle} - HIKARI Academy`
      : "Lección | HIKARI Academy"
  );

  const [currentStage, setCurrentStage] = useState(STAGES.INTRO);
  const [stats, setStats] = useState({ correctCount: 0, total: 0, percentage: 0 });
  const [sessionKey, setSessionKey] = useState(0);

  // Estados de persistencia Firestore
  const [prevProgress, setPrevProgress] = useState(null);
  const [loadingProgress, setLoadingProgress] = useState(true);
  const [savingProgress, setSavingProgress] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [saveError, setSaveError] = useState(null);

  const cursoId = lesson?.courseId || (lesson?.languageSlug === "coreano" ? "crs-kr-01" : "crs-jp-01");
  const totalLecciones = lesson?.totalUnits || 3;
  const unidadId = lesson?.unitId || lesson?.unitCode || "01";

  // Desplazar suavemente a la parte superior cuando cambia de etapa
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentStage]);

  // Al montar la lección: verificar autenticación, consultar avance previo y registrar inicio
  useEffect(() => {
    let isMounted = true;

    async function initProgress() {
      if (!currentUser?.uid || !lesson) {
        setLoadingProgress(false);
        return;
      }

      try {
        setLoadingProgress(true);
        // 1. Consultar si existe progreso previo
        const previo = await obtenerProgresoLeccion(currentUser.uid, cursoId, lesson.id);
        if (isMounted && previo) {
          setPrevProgress(previo);
        }

        // 2. Registrar inicio o nuevo intento en Firestore
        await iniciarProgresoLeccion(currentUser.uid, {
          cursoId,
          idioma: lesson.languageSlug,
          tituloCurso: lesson.courseTitle,
          totalLecciones,
          leccionId: lesson.id,
          unidadId,
          leccionTitulo: lesson.title,
          totalPreguntas: lesson.exercises?.length || 0,
        });
      } catch (err) {
        console.error("Error al sincronizar inicio de lección con Firestore:", err);
      } finally {
        if (isMounted) setLoadingProgress(false);
      }
    }

    initProgress();
    return () => { isMounted = false; };
  }, [currentUser?.uid, lesson, cursoId, totalLecciones, unidadId, sessionKey]);

  // Función para guardar el progreso completado
  const saveProgress = useCallback(async (resultsData) => {
    if (!currentUser?.uid || !lesson) return;

    setSavingProgress(true);
    setSaveError(null);

    try {
      await completarProgresoLeccion(currentUser.uid, {
        cursoId,
        idioma: lesson.languageSlug,
        tituloCurso: lesson.courseTitle,
        totalLecciones,
        leccionId: lesson.id,
        unidadId,
        leccionTitulo: lesson.title,
        puntuacion: resultsData.percentage,
        totalPreguntas: resultsData.total,
        aciertos: resultsData.correctCount,
      });
      setSavedSuccess(true);
    } catch (err) {
      console.error("Error al guardar progreso en Firestore:", err);
      setSaveError("No se pudo guardar automáticamente en Firestore. Verifica tu conexión.");
    } finally {
      setSavingProgress(false);
    }
  }, [currentUser, lesson, cursoId, totalLecciones, unidadId]);

  if (!lesson) {
    return (
      <div className="ac-lesson-root" style={{ padding: "3rem 1.5rem", textAlign: "center" }}>
        <h2 style={{ font: "900 2rem var(--font-serif)", marginBottom: "1rem" }}>
          Lección no encontrada
        </h2>
        <p style={{ marginBottom: "1.5rem" }}>
          No pudimos localizar el contenido solicitado.
        </p>
        <Link to={ACADEMY_BASE} className="ac-btn">
          ← Volver a la Academia
        </Link>
      </div>
    );
  }

  // Progreso en porcentaje según la etapa
  const progressPercent = {
    [STAGES.INTRO]: 10,
    [STAGES.EXPLANATION]: 35,
    [STAGES.FLASHCARDS]: 65,
    [STAGES.EXERCISES]: 85,
    [STAGES.RESULTS]: 100,
  }[currentStage] || 10;

  const stageLabel = {
    [STAGES.INTRO]: "Introducción",
    [STAGES.EXPLANATION]: "Explicación",
    [STAGES.FLASHCARDS]: "Tarjetas de práctica",
    [STAGES.EXERCISES]: "Ejercicios",
    [STAGES.RESULTS]: "Completado",
  }[currentStage];

  // Reiniciar la lección limpiando completamente las calificaciones y respuestas
  const handleRepeat = () => {
    setStats({ correctCount: 0, total: 0, percentage: 0 });
    setSavedSuccess(false);
    setSaveError(null);
    setSessionKey((prev) => prev + 1);
    setCurrentStage(STAGES.INTRO);
  };

  const handleExercisesComplete = (results) => {
    setStats(results);
    setCurrentStage(STAGES.RESULTS);
    saveProgress(results);
  };

  return (
    <div
      className={`academy ac-lesson-root ac-lesson-root--${lesson.accent || "kr"}`}
      key={`lesson-session-${sessionKey}`}
    >
      <LessonHeader
        lesson={lesson}
        currentStage={currentStage}
        progressPercent={progressPercent}
        stageLabel={stageLabel}
      />

      <main className="ac-lesson-main" id="lesson-main-content">
        {currentStage === STAGES.INTRO && (
          <LessonIntro
            lesson={lesson}
            onStart={() => setCurrentStage(STAGES.EXPLANATION)}
            prevProgress={prevProgress}
            loadingProgress={loadingProgress}
          />
        )}

        {currentStage === STAGES.EXPLANATION && (
          <LessonExplanation
            lesson={lesson}
            onContinue={() => setCurrentStage(STAGES.FLASHCARDS)}
            onBack={() => setCurrentStage(STAGES.INTRO)}
          />
        )}

        {currentStage === STAGES.FLASHCARDS && (
          <LessonFlashcards
            lesson={lesson}
            onContinue={() => setCurrentStage(STAGES.EXERCISES)}
            onBack={() => setCurrentStage(STAGES.EXPLANATION)}
          />
        )}

        {currentStage === STAGES.EXERCISES && (
          <LessonExercises
            lesson={lesson}
            onComplete={handleExercisesComplete}
            onBackToFlashcards={() => setCurrentStage(STAGES.FLASHCARDS)}
          />
        )}

        {currentStage === STAGES.RESULTS && (
          <LessonResults
            lesson={lesson}
            stats={stats}
            onRepeat={handleRepeat}
            savingProgress={savingProgress}
            savedSuccess={savedSuccess}
            saveError={saveError}
            onRetrySave={() => saveProgress(stats)}
          />
        )}
      </main>

      {/* Ventana Flotante del Tutor Gemini HIKARI Sensei */}
      <TutorDrawer
        lesson={lesson}
        currentStage={currentStage}
        progress={prevProgress}
      />
    </div>
  );
}
