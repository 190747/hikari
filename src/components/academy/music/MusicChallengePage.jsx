import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import AcademyHeader from "../AcademyHeader";
import ListenLearnPlayer from "./ListenLearnPlayer";
import MusicDisclaimerModal from "./MusicDisclaimerModal";
import TutorDrawer from "../tutor/TutorDrawer";
import { getSongById } from "./musicData";
import { guardarProgresoCancion, obtenerProgresoCancion } from "../../../services/musicProgressService";
import { ACADEMY_BASE } from "../academyConfig";
import { usePageTitle } from "../useAcademyMotion";
import "./MusicLearning.css";

const DISCLAIMER_SESSION_KEY = "hikari_music_disclaimer_accepted_v1";

/**
 * =============================================================================
 * HIKARI ACADEMY — Página Principal "Escucha y aprende" (K-pop BTS)
 * =============================================================================
 * Presenta la experiencia sincronizada de música y ejercicios interactivos
 * con pausas automáticas, marcas de tiempo, gamificación y tutor Gemini (HIKU).
 */
export default function MusicChallengePage() {
  const { songId } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const song = getSongById(songId);

  usePageTitle(
    song ? `${song.title} · Escucha y Aprende | HIKARI` : "Music Learning | HIKARI Academy"
  );

  const [completedInfo, setCompletedInfo] = useState(null);
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [tutorContextPrompt, setTutorContextPrompt] = useState(null);

  // Verificar si ya aceptó el aviso inicial en esta sesión
  useEffect(() => {
    const accepted = sessionStorage.getItem(DISCLAIMER_SESSION_KEY);
    if (!accepted) {
      setShowDisclaimer(true);
    }
  }, []);

  // Consultar progreso previo de la canción
  useEffect(() => {
    let isMounted = true;
    if (currentUser?.uid && song?.id) {
      obtenerProgresoCancion(currentUser.uid, song.id).then((prev) => {
        if (isMounted && prev) {
          setCompletedInfo(prev);
        }
      });
    }
    return () => { isMounted = false; };
  }, [currentUser?.uid, song?.id]);

  if (!song) {
    return (
      <div className="academy" style={{ minHeight: "100vh", padding: "3rem 1.5rem", textAlign: "center" }}>
        <h2>Canción no encontrada</h2>
        <p style={{ margin: "1.5rem 0" }}>No pudimos localizar la pista solicitada en el catálogo.</p>
        <Link to={`${ACADEMY_BASE}/musica`} className="ac-btn">
          ← Volver a Music Learning
        </Link>
      </div>
    );
  }

  // Aceptar el aviso legal obligatorio
  const handleAcceptDisclaimer = () => {
    sessionStorage.setItem(DISCLAIMER_SESSION_KEY, "true");
    setShowDisclaimer(false);
  };

  const handleCancelDisclaimer = () => {
    navigate(`${ACADEMY_BASE}/musica`);
  };

  // Al completar la sesión o concluir ejercicios
  const handleSessionComplete = async (results) => {
    if (!currentUser?.uid) return;

    try {
      const res = await guardarProgresoCancion(currentUser.uid, {
        songId: song.id,
        songTitle: song.title,
        ejerciciosCompletados: results.ejerciciosCompletados,
        totalEjercicios: results.totalEjercicios,
        aciertosPrimerIntento: results.aciertosPrimerIntento,
        aciertosSegundoIntento: results.aciertosSegundoIntento,
        fallos: results.fallos,
        rachaMaxima: results.rachaMaxima,
        xpGanados: results.xpGanados,
        scorePercentage: results.scorePercentage
      });
      setCompletedInfo(res);
    } catch (err) {
      console.error("[HIKARI Music Error]: Error al guardar progreso musical:", err);
    }
  };

  const handleBackToCatalog = () => {
    navigate(`${ACADEMY_BASE}/musica`);
  };

  // Abrir el tutor HIKU Sensei con contexto personalizado
  const handleAskHiku = (topic) => {
    setTutorContextPrompt(topic);
    const tutorCircleBtn = document.getElementById("btn-open-tutor-circle");
    if (tutorCircleBtn) {
      tutorCircleBtn.click();
    }
  };

  return (
    <div className="academy hk-music-page-root">
      {/* Aviso Inicial Obligatorio de Propiedad Intelectual */}
      <MusicDisclaimerModal
        isOpen={showDisclaimer}
        onAccept={handleAcceptDisclaimer}
        onCancel={handleCancelDisclaimer}
      />

      <AcademyHeader
        crumbs={[
          { label: "Academia", to: ACADEMY_BASE },
          { label: "Music Learning", to: `${ACADEMY_BASE}/musica` },
          { label: song.songName }
        ]}
      />

      <main className="ac-main hk-music-main-layout">
        {/* Componente Central: Reproductor Sincronizado "Escucha y aprende" */}
        <ListenLearnPlayer
          song={song}
          onCompleteSession={handleSessionComplete}
          onBackToCatalog={handleBackToCatalog}
          onAskHiku={handleAskHiku}
          prevProgress={completedInfo}
        />
      </main>

      {/* Tutor Flotante HIKU Sensei Conectado con Gemini */}
      <TutorDrawer
        lesson={{
          id: song.id,
          title: `${song.title} (${song.artist})`,
          languageSlug: "coreano",
          courseTitle: "HIKARI Music Learning · Escucha y aprende",
          initialPrompt: tutorContextPrompt
        }}
        currentStage="exercises"
        progress={completedInfo}
      />
    </div>
  );
}
