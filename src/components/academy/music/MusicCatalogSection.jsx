import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { BTS_SONGS } from "./musicData";
import { obtenerTotalXPUsuario } from "../../../services/musicProgressService";
import { ACADEMY_BASE } from "../academyConfig";
import "./MusicLearning.css";

/**
 * =============================================================================
 * HIKARI ACADEMY — Catálogo Principal de HIKARI Music Learning
 * =============================================================================
 * Sección para aprender coreano mediante música de BTS.
 * Muestra las dos tarjetas de canciones con sus niveles sugeridos,
 * el aviso escolar inicial y acceso a los desafíos interactivos.
 */
export default function MusicCatalogSection({ onSelectSong = null }) {
  const { currentUser } = useAuth();
  const [totalXP, setTotalXP] = useState(0);

  useEffect(() => {
    let isMounted = true;
    if (currentUser?.uid) {
      obtenerTotalXPUsuario(currentUser.uid).then((xp) => {
        if (isMounted) setTotalXP(xp);
      });
    }
    return () => { isMounted = false; };
  }, [currentUser?.uid]);

  return (
    <section className="hk-music-section ac-reveal" aria-labelledby="music-learning-title" id="hikari-music-learning">
      {/* Encabezado de la Sección */}
      <div className="hk-music-header">
        <div className="hk-music-header-copy">
          <div className="hk-music-tag-row">
            <span className="hk-music-hanko" aria-hidden="true">音</span>
            <span className="hk-music-tag">HIKARI Music Learning · 케이팝 학습</span>
          </div>
          <h2 id="music-learning-title" className="hk-music-title">
            HIKARI Music Learning
          </h2>
          <p className="hk-music-subtitle">
            Aprende coreano y japonés al ritmo de tu música favorita.
          </p>
        </div>

        {/* Insignia de XP Acumulados */}
        <div className="hk-music-xp-counter" title="Total de puntos XP acumulados en música">
          <span className="hk-xp-icon" aria-hidden="true">🏆</span>
          <div className="hk-xp-info">
            <span className="hk-xp-num">{totalXP} XP</span>
            <span className="hk-xp-sub">Puntos de Música</span>
          </div>
        </div>
      </div>

      {/* Aviso Inicial Didáctico (Exposición Escolar / Cumplimiento Legal) */}
      <div className="hk-music-disclaimer-banner" role="note" aria-label="Aviso legal educativo">
        <div className="hk-disclaimer-icon" aria-hidden="true">
          ℹ️
        </div>
        <div className="hk-disclaimer-content">
          <strong>Aviso de Prototipo Educativo (Exposición Escolar):</strong>
          <p>
            Esta sección es una prueba de concepto didáctica desarrollada para una presentación académica.
            Los archivos locales de audio de BTS se utilizan exclusivamente para análisis fonético y práctica
            de comprensión auditiva escolar sin fines de lucro. No se reproducen letras comerciales completas.
          </p>
        </div>
      </div>

      {/* Cuadrícula de Canciones */}
      <div className="hk-music-cards-grid" role="list" aria-label="Canciones disponibles para aprender idiomas">
        {BTS_SONGS.map((song, idx) => (
          <article
            key={song.id}
            className={`hk-song-card hk-song-card--${idx === 0 ? "bts1" : idx === 1 ? "bts2" : "ateez"}`}
            role="listitem"
          >
            {/* Portada Estilo Vinilo K-pop Neobrutalista HIKARI */}
            <div className="hk-song-art" aria-hidden="true">
              <div className="hk-song-vinyl-disc">
                <div className="hk-song-vinyl-ring">
                  <span className="hk-song-art-label">{song.artist}</span>
                  <span className="hk-song-art-core" />
                </div>
              </div>
              <span className="hk-song-number-badge">{song.catalogNumber}</span>
            </div>

            {/* Información Pedagógica */}
            <div className="hk-song-details">
              <div className="hk-song-meta-row">
                <span className="hk-song-artist">Artista: <strong>{song.artist}</strong></span>
                <span className="hk-song-level-tag">{song.levelBadge}</span>
              </div>

              <h3 className="hk-song-name">{song.title}</h3>

              <p className="hk-song-level-desc">
                <span>Nivel sugerido:</span> {song.level}
              </p>

              <p className="hk-song-theme">
                <span>Temática:</span> {song.theme}
              </p>

              <div className="hk-song-perks">
                <span>🎤 Letras sincronizadas (.lrc)</span>
                <span>⚡ Desafíos continuos (+XP)</span>
              </div>

              {/* Botón Comenzar Desafío */}
              <div className="hk-song-actions">
                {onSelectSong ? (
                  <button
                    type="button"
                    onClick={() => onSelectSong(song)}
                    className="hk-song-start-btn"
                    id={`btn-start-${song.id}`}
                  >
                    Comenzar desafío 🎵 →
                  </button>
                ) : (
                  <Link
                    to={`${ACADEMY_BASE}/musica/${song.id}`}
                    className="hk-song-start-btn"
                    id={`btn-start-${song.id}`}
                  >
                    Comenzar desafío 🎵 →
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
