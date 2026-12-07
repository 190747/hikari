import { useState, useRef, useEffect, useCallback } from "react";
import "./MusicLearning.css";

/**
 * =============================================================================
 * HIKARI ACADEMY — Reproductor Musical HTML5 (K-pop Player)
 * =============================================================================
 * - Reproduce archivos de audio locales desde public/music/
 * - Control de reproducción, barra de tiempo interactiva, duración y volumen.
 * - Deshabilita descargas directas mediante controlsList="nodownload".
 */
export default function MusicPlayer({ song, onBackToCatalog }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [audioError, setAudioError] = useState(null);

  // Formato mm:ss
  const formatTime = (seconds) => {
    if (isNaN(seconds) || seconds < 0) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Cargar metadata de audio
  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration || 0);
      audioRef.current.volume = volume;
    }
  };

  // Actualizar progreso
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  // Al finalizar la pista
  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  // Error al reproducir archivo
  const handleError = () => {
    setAudioError("No se pudo reproducir el archivo de audio. Verifica que exista en public/music/.");
    setIsPlaying(false);
  };

  // Play / Pause
  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        setAudioError(null);
      }).catch((err) => {
        console.warn("[HIKARI Player Audio Catch]:", err);
        setAudioError("Haz clic para interactuar y habilitar el audio.");
      });
    }
  }, [isPlaying]);

  // Cambiar posición de reproducción en la barra
  const handleSeek = (e) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  // Control de volumen
  const handleVolumeChange = (e) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    setIsMuted(newVol === 0);
    if (audioRef.current) {
      audioRef.current.volume = newVol;
    }
  };

  // Mute toggle
  const toggleMute = () => {
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.muted = false;
      setIsMuted(false);
    } else {
      audioRef.current.muted = true;
      setIsMuted(true);
    }
  };

  // Saltar 10 segundos atrás
  const handleRewind10 = () => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 10);
  };

  // Limpieza al desmontar
  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, [song.audioPath]);

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="hk-music-player-card" aria-label={`Reproductor de música: ${song.title}`}>
      {/* Elemento de Audio Nativo HTML5 Oculto con Restricción de Descargas */}
      <audio
        ref={audioRef}
        src={song.audioPath}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onError={handleError}
        controlsList="nodownload noplaybackrate"
        onContextMenu={(e) => e.preventDefault()}
        preload="metadata"
      />

      {/* Cabecera del reproductor */}
      <div className="hk-player-top">
        <button
          type="button"
          onClick={onBackToCatalog}
          className="hk-player-back-btn"
          aria-label="Regresar al catálogo de canciones"
        >
          ← Catálogo HIKARI Music
        </button>

        <span className="hk-player-level-badge">
          {song.levelBadge} · {song.artist}
        </span>
      </div>

      {/* Contenido Principal: Disco Vinilo y Títulos */}
      <div className="hk-player-body">
        <div className={`hk-player-vinyl ${isPlaying ? "is-spinning" : ""}`} aria-hidden="true">
          <div className="hk-vinyl-grooves">
            <div className="hk-vinyl-center">
              <span className="hk-vinyl-label">BTS</span>
              <span className="hk-vinyl-dot" />
            </div>
          </div>
        </div>

        <div className="hk-player-info">
          <span className="hk-player-artist-tag">🎵 K-pop Learning Session</span>
          <h2 className="hk-player-song-title">{song.title}</h2>
          <p className="hk-player-theme">
            <span>Enfoque:</span> {song.theme}
          </p>

          <div className="hk-player-notice">
            <span>🔒 Reproducción protegida en línea · No descargable</span>
          </div>
        </div>
      </div>

      {/* Alerta de Error si el archivo no responde */}
      {audioError && (
        <div className="hk-player-error-alert" role="alert">
          <span>⚠️ {audioError}</span>
        </div>
      )}

      {/* Barra de Progreso y Duración */}
      <div className="hk-player-timeline-box">
        <span className="hk-player-time" aria-label="Tiempo actual">
          {formatTime(currentTime)}
        </span>

        <div className="hk-player-slider-wrapper">
          <input
            type="range"
            min="0"
            max={duration || 100}
            step="0.1"
            value={currentTime}
            onChange={handleSeek}
            className="hk-player-range"
            aria-label="Barra de progreso de la canción"
            style={{
              background: `linear-gradient(to right, #7b2cbf 0%, #b3141b ${progressPercent}%, rgba(23, 17, 15, 0.15) ${progressPercent}%)`
            }}
          />
        </div>

        <span className="hk-player-time" aria-label="Duración total">
          {formatTime(duration)}
        </span>
      </div>

      {/* Controles de Reproducción y Volumen */}
      <div className="hk-player-controls-row">
        <div className="hk-player-left-actions">
          <button
            type="button"
            onClick={handleRewind10}
            className="hk-player-secondary-btn"
            title="Retroceder 10 segundos"
            aria-label="Retroceder 10 segundos"
          >
            ↺ 10s
          </button>
        </div>

        {/* Botón Principal Play / Pause */}
        <button
          type="button"
          onClick={togglePlay}
          className={`hk-player-play-btn ${isPlaying ? "is-playing" : ""}`}
          aria-label={isPlaying ? "Pausar canción" : "Reproducir canción"}
          id="btn-player-toggle"
        >
          {isPlaying ? (
            <span aria-hidden="true" style={{ fontSize: "1.4rem" }}>❚❚</span>
          ) : (
            <span aria-hidden="true" style={{ fontSize: "1.5rem", marginLeft: "3px" }}>▶</span>
          )}
        </button>

        {/* Control de Volumen */}
        <div className="hk-player-volume-group" aria-label="Control de volumen">
          <button
            type="button"
            onClick={toggleMute}
            className="hk-player-vol-icon-btn"
            title={isMuted ? "Activar sonido" : "Silenciar"}
            aria-label={isMuted ? "Activar sonido" : "Silenciar"}
          >
            {isMuted || volume === 0 ? "🔇" : volume < 0.5 ? "🔉" : "🔊"}
          </button>

          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="hk-player-vol-slider"
            aria-label="Ajustar volumen"
          />
        </div>
      </div>
    </div>
  );
}
