import { useState, useRef, useEffect, useCallback } from "react";
import { speakText } from "../lesson/speechUtils";
import { parseLrc, findCurrentLyricIndex } from "../../../utils/lrcParser";
import hikuImg from "../../../assets/hiku-removebg-preview.png";
import "./MusicLearning.css";

/**
 * =============================================================================
 * HIKARI ACADEMY — HIKARI Music Learning Studio (Video & Karaoke Interactivo)
 * =============================================================================
 * Diseño de 2 columnas inspirado en LyricsTraining con identidad editorial HIKARI:
 * - Columna Izquierda: Reproductor de video musical 16:9 con fallback a audio,
 *   barra de progreso con pines de desafíos, controles de reproducción y velocidad.
 * - Columna Derecha: HUD de XP/Rachas, visor de karaoke de 3 líneas sincronizadas
 *   (.lrc) y panel integrado de desafíos fonéticos/vocabulario en marcas de tiempo.
 */
export default function ListenLearnPlayer({
  song,
  onCompleteSession,
  onBackToCatalog,
  onAskHiku,
  prevProgress = null
}) {
  const mediaRef = useRef(null);
  const karaokeBoxRef = useRef(null);

  // 1. Estados de reproducción multimedia
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(song.duration || 210);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [useAudioOnly, setUseAudioOnly] = useState(false);
  const [mediaError, setMediaError] = useState(null);

  // 2. Estados de sincronización LRC
  const [lrcData, setLrcData] = useState({ metadata: {}, lines: [] });
  const [lrcLoading, setLrcLoading] = useState(true);
  const [manualOffsetMs, setManualOffsetMs] = useState(0);
  const [activeLyricIndex, setActiveLyricIndex] = useState(-1);
  const [showFullLyrics, setShowFullLyrics] = useState(false);
  const [showOffsetControls, setShowOffsetControls] = useState(false);

  // 3. Estados de gamificación y desafíos continuos
  const challenges = song.challenges || song.exercises || [];
  const [completedChallengeIds, setCompletedChallengeIds] = useState([]);
  const [activeChallenge, setActiveChallenge] = useState(null);
  const [challengeAttempt, setChallengeAttempt] = useState(1);
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [challengeFeedback, setChallengeFeedback] = useState(null); // 'correct' | 'try_again' | 'failed'

  // 4. Métricas de sesión en vivo
  const [sessionXP, setSessionXP] = useState(0);
  const [aciertosPrimerIntento, setAciertosPrimerIntento] = useState(0);
  const [aciertosSegundoIntento, setAciertosSegundoIntento] = useState(0);
  const [fallos, setFallos] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [lastBonusEarned, setLastBonusEarned] = useState(null);
  const [completionBonusSummary, setCompletionBonusSummary] = useState(null);
  const [isSessionFinished, setIsSessionFinished] = useState(false);

  // Formato mm:ss
  const formatTime = (seconds) => {
    if (isNaN(seconds) || seconds < 0) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Carga y procesamiento del archivo .lrc
  useEffect(() => {
    let isCancelled = false;
    setLrcLoading(true);

    async function loadLrcFile() {
      const lrcUrl = song.lrcPath || `/music/${encodeURIComponent(song.lrcFile || "")}`;
      try {
        const res = await fetch(lrcUrl);
        if (res.ok) {
          const text = await res.text();
          if (!isCancelled && text && text.includes("[")) {
            const parsed = parseLrc(text, 0);
            setLrcData(parsed);
            setLrcLoading(false);
            return;
          }
        }
      } catch (err) {
        console.warn("[HIKARI Music] Usando transcripción educativa de respaldo:", err);
      }

      if (!isCancelled) {
        const fallbackText = song.rawLrc || "";
        const parsed = parseLrc(fallbackText, 0);
        setLrcData(parsed);
        setLrcLoading(false);
      }
    }

    loadLrcFile();
    return () => {
      isCancelled = true;
    };
  }, [song.lrcPath, song.lrcFile, song.rawLrc]);

  // Recalcular índice de letra con desfase
  useEffect(() => {
    if (lrcData.lines.length > 0) {
      const idx = findCurrentLyricIndex(lrcData.lines, currentTime, manualOffsetMs);
      setActiveLyricIndex(idx);
    }
  }, [manualOffsetMs, currentTime, lrcData.lines]);

  // Manejo de metadatos del medio
  const handleLoadedMetadata = () => {
    if (mediaRef.current) {
      const realDur = mediaRef.current.duration;
      if (realDur && !isNaN(realDur)) {
        setDuration(realDur);
      }
      mediaRef.current.volume = volume;
      mediaRef.current.playbackRate = playbackSpeed;
    }
  };

  // Sincronización en tiempo real y detección precisa de desafíos
  const handleTimeUpdate = () => {
    if (!mediaRef.current) return;
    const time = mediaRef.current.currentTime;
    setCurrentTime(time);

    // Actualizar letra activa
    if (lrcData.lines.length > 0) {
      const newIdx = findCurrentLyricIndex(lrcData.lines, time, manualOffsetMs);
      if (newIdx !== activeLyricIndex) {
        setActiveLyricIndex(newIdx);
      }
    }

    // No evaluar desafíos si hay uno activo o la sesión terminó
    if (activeChallenge || isSessionFinished) return;

    // Detectar si toca activar un desafío pendiente
    const pendingChallenge = challenges.find((ch) => {
      const isPending = !completedChallengeIds.includes(ch.id);
      return isPending && time >= ch.activationTime && time < ch.activationTime + 0.8;
    });

    if (pendingChallenge) {
      mediaRef.current.pause();
      setIsPlaying(false);
      setActiveChallenge(pendingChallenge);
      setChallengeAttempt(1);
      setSelectedOptionId(null);
      setChallengeFeedback(null);
    }
  };

  const handleMediaEnded = () => {
    setIsPlaying(false);
    finalizarSesion();
  };

  const handleMediaError = () => {
    if (!useAudioOnly && song.audioPath) {
      console.warn("[HIKARI Music] Video no disponible. Cambiando a audio.");
      setUseAudioOnly(true);
      setMediaError("Reproduciendo en modo audio.");
    } else {
      setMediaError("No se pudo cargar la pista musical. Verifica la carpeta public/music/.");
      setIsPlaying(false);
    }
  };

  // Play / Pausa
  const togglePlay = useCallback(() => {
    if (!mediaRef.current) return;
    if (isPlaying) {
      mediaRef.current.pause();
      setIsPlaying(false);
    } else {
      mediaRef.current.play().then(() => {
        setIsPlaying(true);
        setMediaError(null);
      }).catch((err) => {
        console.warn("[HIKARI Music Playback]", err);
        setMediaError("Haz clic en reproducir para permitir el audio en tu navegador.");
      });
    }
  }, [isPlaying]);

  // Seek en barra de tiempo
  const handleSeek = (e) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (mediaRef.current) {
      mediaRef.current.currentTime = newTime;
    }
  };

  // Selector de velocidad
  const handleChangeSpeed = (speed) => {
    setPlaybackSpeed(speed);
    if (mediaRef.current) {
      mediaRef.current.playbackRate = speed;
    }
  };

  // Volumen y mute
  const handleVolumeChange = (e) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    setIsMuted(newVol === 0);
    if (mediaRef.current) {
      mediaRef.current.volume = newVol;
    }
  };

  const toggleMute = () => {
    if (!mediaRef.current) return;
    if (isMuted) {
      mediaRef.current.muted = false;
      setIsMuted(false);
    } else {
      mediaRef.current.muted = true;
      setIsMuted(true);
    }
  };

  const handleRewind10 = () => {
    if (!mediaRef.current) return;
    const targetTime = Math.max(0, mediaRef.current.currentTime - 10);
    mediaRef.current.currentTime = targetTime;
    setCurrentTime(targetTime);
  };

  const handleForward10 = () => {
    if (!mediaRef.current) return;
    const targetTime = Math.min(duration, mediaRef.current.currentTime + 10);
    mediaRef.current.currentTime = targetTime;
    setCurrentTime(targetTime);
  };

  // Reescuchar fragmento previo para el desafío
  const handleReplayChallengeFragment = () => {
    if (!mediaRef.current || !activeChallenge) return;
    const startTime = Math.max(0, activeChallenge.activationTime - 5);
    mediaRef.current.currentTime = startTime;
    setCurrentTime(startTime);
    mediaRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
  };

  // Desfase manual
  const adjustOffset = (deltaMs) => setManualOffsetMs((prev) => prev + deltaMs);
  const resetOffset = () => setManualOffsetMs(0);

  // Salto a una línea de la letra
  const handleSeekToLine = (lineTime) => {
    if (mediaRef.current) {
      mediaRef.current.currentTime = lineTime;
      setCurrentTime(lineTime);
      if (!isPlaying) {
        mediaRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  // Web Speech API
  const handleSpeak = (text) => speakText(text, song.lang || "ko");

  // Selección de opción en el desafío
  const handleSelectOption = (opt) => {
    if (challengeFeedback === "correct" || challengeFeedback === "failed") return;

    setSelectedOptionId(opt.id);

    if (opt.isCorrect) {
      if (challengeAttempt === 1) {
        const baseXP = activeChallenge.xpPoints || 10;
        const newStreak = currentStreak + 1;
        const streakBonus = newStreak >= 2 ? (newStreak - 1) * 5 : 0;
        const totalEarned = baseXP + streakBonus;

        setSessionXP((prev) => prev + totalEarned);
        setAciertosPrimerIntento((prev) => prev + 1);
        setCurrentStreak(newStreak);
        if (newStreak > maxStreak) setMaxStreak(newStreak);
        setLastBonusEarned({
          base: baseXP,
          streakBonus,
          total: totalEarned,
          streak: newStreak
        });
      } else {
        setSessionXP((prev) => prev + 5);
        setAciertosSegundoIntento((prev) => prev + 1);
        setLastBonusEarned({
          base: 5,
          streakBonus: 0,
          total: 5,
          streak: 0
        });
      }
      setChallengeFeedback("correct");
      handleSpeak(activeChallenge.targetWord);
    } else {
      setLastBonusEarned(null);
      if (challengeAttempt === 1) {
        setCurrentStreak(0);
        setChallengeAttempt(2);
        setChallengeFeedback("try_again");
      } else {
        setCurrentStreak(0);
        setFallos((prev) => prev + 1);
        setChallengeFeedback("failed");
      }
    }
  };

  // Reanudar la reproducción tras el desafío
  const handleResumePlayback = () => {
    if (!activeChallenge) return;

    const nextCompleted = [...completedChallengeIds, activeChallenge.id];
    setCompletedChallengeIds(nextCompleted);
    setActiveChallenge(null);
    setSelectedOptionId(null);
    setChallengeFeedback(null);
    setChallengeAttempt(1);
    setLastBonusEarned(null);

    if (mediaRef.current) {
      mediaRef.current.play().then(() => setIsPlaying(true)).catch((e) => console.warn(e));
    }
  };

  // Finalizar sesión y consolidar métricas con bonificación final
  const finalizarSesion = useCallback(() => {
    setIsSessionFinished(true);
    if (mediaRef.current) {
      mediaRef.current.pause();
      setIsPlaying(false);
    }

    const totalAciertos = aciertosPrimerIntento + aciertosSegundoIntento;
    const totalDesafios = challenges.length || 1;
    const scorePct = Math.round((totalAciertos / totalDesafios) * 100);

    const completionBonus = completedChallengeIds.length >= totalDesafios ? 30 : 0;
    const perfectBonus = totalAciertos === totalDesafios && fallos === 0 ? 20 : 0;
    const finalTotalXP = sessionXP + completionBonus + perfectBonus;

    setCompletionBonusSummary({
      answersXP: sessionXP,
      completionBonus,
      perfectBonus,
      finalTotalXP
    });
    setSessionXP(finalTotalXP);

    if (onCompleteSession) {
      onCompleteSession({
        songId: song.id,
        songTitle: song.title,
        ejerciciosCompletados: completedChallengeIds.length,
        totalEjercicios: totalDesafios,
        aciertosPrimerIntento,
        aciertosSegundoIntento,
        fallos,
        rachaMaxima: Math.max(maxStreak, currentStreak),
        xpGanados: finalTotalXP,
        scorePercentage: scorePct
      });
    }
  }, [aciertosPrimerIntento, aciertosSegundoIntento, challenges.length, completedChallengeIds.length, currentStreak, fallos, maxStreak, onCompleteSession, sessionXP, song.id, song.title]);

  const handleRestart = () => {
    if (mediaRef.current) {
      mediaRef.current.currentTime = 0;
      mediaRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
    setCompletedChallengeIds([]);
    setActiveChallenge(null);
    setChallengeAttempt(1);
    setSelectedOptionId(null);
    setChallengeFeedback(null);
    setLastBonusEarned(null);
    setCompletionBonusSummary(null);
    setSessionXP(0);
    setAciertosPrimerIntento(0);
    setAciertosSegundoIntento(0);
    setFallos(0);
    setCurrentStreak(0);
    setMaxStreak(0);
    setIsSessionFinished(false);
  };

  useEffect(() => {
    const media = mediaRef.current;
    return () => {
      if (media) media.pause();
    };
  }, [song.audioPath, song.videoPath]);

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
  const totalAciertos = aciertosPrimerIntento + aciertosSegundoIntento;
  const desafiosRestantes = challenges.length - completedChallengeIds.length;

  const prevLine = activeLyricIndex > 0 ? lrcData.lines[activeLyricIndex - 1] : null;
  const currentLine = activeLyricIndex >= 0 ? lrcData.lines[activeLyricIndex] : null;
  const nextLine = activeLyricIndex + 1 < lrcData.lines.length ? lrcData.lines[activeLyricIndex + 1] : null;

  return (
    <div className="hkm-studio-root" aria-label={`HIKARI Music Learning Studio: ${song.title}`}>
      {/* 1. Layout Principal de Dos Columnas */}
      <div className="hkm-studio-grid">
        
        {/* ===================================================================
            COLUMNA IZQUIERDA: Reproductor de Video 16:9 + Controles
           =================================================================== */}
        <section className="hkm-media-column" aria-label="Reproductor audiovisual">
          
          {/* Contenedor de Video 16:9 */}
          <div className={`hkm-video-wrapper ${activeChallenge ? "is-exercise-active" : ""}`}>
            {!useAudioOnly && song.videoPath ? (
              <video
                ref={mediaRef}
                src={song.videoPath}
                className="hkm-video-element"
                onLoadedMetadata={handleLoadedMetadata}
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleMediaEnded}
                onError={handleMediaError}
                playsInline
                preload="metadata"
                controlsList="nodownload noplaybackrate"
                onContextMenu={(e) => e.preventDefault()}
                onClick={togglePlay}
              />
            ) : (
              /* Fallback a visualizador de audio si no hay video o modo audio */
              <div className="hkm-audio-fallback-view" onClick={togglePlay}>
                <audio
                  ref={mediaRef}
                  src={song.audioPath}
                  onLoadedMetadata={handleLoadedMetadata}
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={handleMediaEnded}
                  onError={handleMediaError}
                  preload="metadata"
                />
                <div className={`hkm-audio-disk ${isPlaying ? "is-spinning" : ""}`}>
                  <div className="hkm-disk-grooves">
                    <span className="hkm-disk-badge">{song.artist}</span>
                  </div>
                </div>
                <div className="hkm-audio-text">
                  <h3>{song.songName}</h3>
                  <p>Modo de audio de alta fidelidad con karaoke sincronizado</p>
                </div>
              </div>
            )}

            {/* Overlay sutil durante pausa del desafío */}
            {activeChallenge && (
              <div className="hkm-video-pause-overlay" aria-hidden="true">
                <div className="hkm-pause-chip">
                  <span>⏸️ Música pausada para desafío de vocabulario</span>
                </div>
              </div>
            )}

            {/* Alerta de aviso / error */}
            {mediaError && (
              <div className="hkm-media-notice" role="alert">
                <span>⚠️ {mediaError}</span>
              </div>
            )}
          </div>

          {/* Información del Tema */}
          <div className="hkm-track-header">
            <div className="hkm-track-main-info">
              <span className="hkm-level-tag">{song.levelBadge || "K-POP LEVEL"}</span>
              <h2 className="hkm-song-title">{song.title}</h2>
              <p className="hkm-song-meta">
                <span>Artista:</span> <strong>{song.artist}</strong> · <span>Temática:</span> {song.theme}
              </p>
            </div>
            <div className="hkm-track-mode-tag">
              <span className="hkm-mode-dot" />
              <span>{activeChallenge ? "Desafío en curso" : isPlaying ? "Reproduciendo" : "Pausado"}</span>
            </div>
          </div>

          {/* Barra de Progreso con Pines de Desafíos */}
          <div className="hkm-timeline-container" aria-label="Progreso musical con marcas">
            <span className="hkm-time-label">{formatTime(currentTime)}</span>
            
            <div className="hkm-timeline-track">
              <input
                type="range"
                min="0"
                max={duration || 100}
                step="0.1"
                value={currentTime}
                onChange={handleSeek}
                className="hkm-timeline-range"
                aria-label="Posición de la canción"
                style={{
                  background: `linear-gradient(to right, #b91c1c 0%, #ff3b47 ${progressPercent}%, rgba(255, 255, 255, 0.12) ${progressPercent}%)`
                }}
              />

              {/* Marcadores de desafíos */}
              <div className="hkm-timeline-pins" aria-hidden="true">
                {challenges.map((ch, idx) => {
                  const pinPct = duration > 0 ? (ch.activationTime / duration) * 100 : 0;
                  const isDone = completedChallengeIds.includes(ch.id);
                  const isCurrent = activeChallenge?.id === ch.id;

                  return (
                    <div
                      key={ch.id}
                      className={`hkm-timeline-pin ${isDone ? "is-done" : isCurrent ? "is-current" : ""}`}
                      style={{ left: `${pinPct}%` }}
                      title={`Desafío ${idx + 1}: ${ch.targetWord} (${formatTime(ch.activationTime)})`}
                    >
                      <span className="hkm-pin-marker" />
                      <span className="hkm-pin-num">{idx + 1}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <span className="hkm-time-label">{formatTime(duration)}</span>
          </div>

          {/* Controles de Reproducción Musical */}
          <div className="hkm-controls-bar">
            {/* Izquierda: Retroceso y Avance */}
            <div className="hkm-ctrl-group">
              <button
                type="button"
                onClick={handleRewind10}
                className="hkm-ctrl-btn"
                title="Retroceder 10 segundos"
                aria-label="Retroceder 10 segundos"
              >
                ↺ 10s
              </button>
              <button
                type="button"
                onClick={handleForward10}
                className="hkm-ctrl-btn"
                title="Adelantar 10 segundos"
                aria-label="Adelantar 10 segundos"
              >
                10s ↻
              </button>
            </div>

            {/* Centro: Play / Pause */}
            <button
              type="button"
              onClick={togglePlay}
              className={`hkm-play-btn ${isPlaying ? "is-playing" : ""}`}
              aria-label={isPlaying ? "Pausar" : "Reproducir"}
            >
              {isPlaying ? "❚❚" : "▶"}
            </button>

            {/* Derecha: Velocidad y Volumen */}
            <div className="hkm-ctrl-group">
              {/* Selector de velocidad de aprendizaje */}
              <div className="hkm-speed-selector" title="Velocidad de reproducción">
                {[0.75, 1, 1.25].map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => handleChangeSpeed(spd)}
                    className={`hkm-speed-btn ${playbackSpeed === spd ? "is-active" : ""}`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>

              {/* Volumen */}
              <div className="hkm-volume-group">
                <button
                  type="button"
                  onClick={toggleMute}
                  className="hkm-vol-btn"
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
                  className="hkm-vol-slider"
                  aria-label="Volumen"
                />
              </div>

              {/* Botón sutil integrado para finalizar sesión */}
              <button
                type="button"
                onClick={finalizarSesion}
                className="hkm-ctrl-btn hkm-ctrl-btn--finish"
                title="Terminar sesión y ver progreso"
                aria-label="Terminar sesión"
              >
                🏁 Salir
              </button>
            </div>
          </div>
        </section>

        {/* ===================================================================
            COLUMNA DERECHA: Karaoke Sincronizado y Desafíos
           =================================================================== */}
        <section className="hkm-interactive-column" aria-label="Letras y ejercicios interactivos">
          {/* DESAFÍO ACTIVO (Si hay un reto en curso, toma protagonismo en la columna derecha) */}
          {activeChallenge ? (
            <div className="hkm-challenge-panel ac-reveal" role="dialog" aria-modal="true" aria-labelledby="challenge-title">
              <div className="hkm-challenge-top-meta">
                <span className="hkm-challenge-tag">
                  🎯 Desafío Fonético &amp; Vocabulario ({completedChallengeIds.length + 1} de {challenges.length})
                </span>
                <span className="hkm-challenge-reward">
                  {challengeAttempt === 1 ? "⚡ +10 XP al 1.er intento" : "⚡ +5 XP al 2.º intento"}
                </span>
              </div>

              <h3 id="challenge-title" className="hkm-challenge-instruction">
                {activeChallenge.instruction}
              </h3>

              {/* Oración con el espacio en blanco */}
              <div className="hkm-challenge-sentence-box" lang="ko">
                <span className="hkm-sent-pre">{activeChallenge.sentence.before}</span>
                <span className={`hkm-sent-blank ${
                  challengeFeedback === "correct"
                    ? "is-correct"
                    : selectedOptionId
                    ? "is-selected"
                    : "is-empty"
                }`}>
                  {selectedOptionId
                    ? activeChallenge.options.find((o) => o.id === selectedOptionId)?.text
                    : "______"}
                </span>
                <span className="hkm-sent-post">{activeChallenge.sentence.after}</span>
              </div>
              <p className="hkm-challenge-translation">
                <em>&ldquo;{activeChallenge.sentence.translation}&rdquo;</em>
              </p>

              {/* Opciones de respuesta */}
              <div className="hkm-options-grid" role="group" aria-label="Opciones de vocabulario">
                {activeChallenge.options.map((opt) => {
                  const isSelected = selectedOptionId === opt.id;
                  let optClass = "hkm-option-card";

                  if (challengeFeedback === "correct") {
                    if (opt.isCorrect) optClass += " is-correct-pick";
                    else optClass += " is-muted";
                  } else if (challengeFeedback === "try_again") {
                    if (isSelected && !opt.isCorrect) optClass += " is-wrong-attempt1";
                  } else if (challengeFeedback === "failed") {
                    if (opt.isCorrect) optClass += " is-correct-pick";
                    else if (isSelected) optClass += " is-failed-pick";
                    else optClass += " is-muted";
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(opt)}
                      disabled={challengeFeedback === "correct" || challengeFeedback === "failed"}
                      className={optClass}
                      aria-pressed={isSelected}
                    >
                      <span className="hkm-opt-hangul" lang="ko">{opt.text}</span>
                      <span className="hkm-opt-roman">[{opt.romanization}]</span>
                      <span className="hkm-opt-meaning">{opt.meaning}</span>
                    </button>
                  );
                })}
              </div>

              {/* Feedback pedagógico */}
              {challengeFeedback && (
                <div className={`hkm-feedback-card hkm-feedback-card--${challengeFeedback}`} role="alert">
                  {challengeFeedback === "correct" && (
                    <>
                      <div className="hkm-fb-header hkm-fb-header--bonus">
                        <span>🎉 ¡Excelente pronunciación y elección!</span>
                        {lastBonusEarned && (
                          <div className="hkm-live-bonus-pills">
                            <span className="hkm-bonus-pill-base">+{lastBonusEarned.base} XP</span>
                            {lastBonusEarned.streakBonus > 0 && (
                              <span className="hkm-bonus-pill-streak">
                                🔥 +{lastBonusEarned.streakBonus} XP Racha ×{lastBonusEarned.streak}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      <p className="hkm-fb-text">{activeChallenge.explanation}</p>
                    </>
                  )}
                  {challengeFeedback === "try_again" && (
                    <>
                      <div className="hkm-fb-header">
                        <span>💡 ¡Casi! Tienes un segundo intento por +5 XP</span>
                      </div>
                      <p className="hkm-fb-text">Pista: {activeChallenge.hint}</p>
                    </>
                  )}
                  {challengeFeedback === "failed" && (
                    <>
                      <div className="hkm-fb-header">
                        <span>⚠️ Intentos agotados. Observa la respuesta correcta destacada.</span>
                      </div>
                      <p className="hkm-fb-text">{activeChallenge.explanation}</p>
                    </>
                  )}
                </div>
              )}

              {/* Acciones del desafío */}
              <div className="hkm-challenge-actions">
                <button
                  type="button"
                  onClick={handleReplayChallengeFragment}
                  className="hkm-btn-secondary"
                  title="Rebobinar 5 segundos para volver a escuchar la línea musical"
                >
                  ↺ Reescuchar fragmento
                </button>

                <button
                  type="button"
                  onClick={() => onAskHiku && onAskHiku(`la palabra coreana "${activeChallenge.targetWord}" y su contexto en la frase de BTS: ${activeChallenge.sentence.before} [${activeChallenge.targetWord}] ${activeChallenge.sentence.after}`)}
                  className="hkm-btn-hiku"
                  title="Consultar explicación con HIKU Sensei"
                >
                  <img src={hikuImg} alt="" className="hkm-btn-hiku-img" /> Pregúntale a HIKU
                </button>

                {(challengeFeedback === "correct" || challengeFeedback === "failed") ? (
                  <button
                    type="button"
                    onClick={handleResumePlayback}
                    className="hkm-btn-primary"
                    id="btn-resume-music"
                  >
                    Continuar canción ▶
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResumePlayback}
                    className="hkm-btn-skip"
                  >
                    Continuar →
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* VISOR DE LETRAS KARAOKE (Activo cuando no hay pausa de desafío) */
            <div className="hkm-karaoke-panel" ref={karaokeBoxRef}>
              <div className="hkm-karaoke-panel-header">
                <div className="hkm-karaoke-title-box">
                  <span className="hkm-karaoke-hanko">가사</span>
                  <div>
                    <h3 className="hkm-karaoke-heading">Karaoke Sincronizado</h3>
                    <span className="hkm-karaoke-sub">
                      {lrcLoading ? "Sincronizando letra..." : `Línea ${activeLyricIndex >= 0 ? activeLyricIndex + 1 : 0} de ${lrcData.lines.length}`}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowFullLyrics(!showFullLyrics)}
                  className="hkm-toggle-lyrics-btn"
                  title="Alternar entre visor de 3 líneas y letra completa"
                >
                  {showFullLyrics ? "👁️ 3 Líneas" : "📜 Letra Completa"}
                </button>
              </div>

              {!showFullLyrics ? (
                /* Flujo de 3 Líneas Sincronizadas (Previa, Actual Destacada, Siguiente) */
                <div className="hkm-three-lines-flow">
                  {/* LÍNEA ANTERIOR */}
                  <div
                    className={`hkm-lyric-item hkm-lyric-item--prev ${prevLine ? "is-visible" : "is-empty"}`}
                    onClick={() => prevLine && handleSeekToLine(prevLine.time)}
                    title={prevLine ? "Clic para regresar a esta línea" : ""}
                  >
                    {prevLine ? (
                      <>
                        <span className="hkm-lyric-time">{formatTime(prevLine.time)}</span>
                        <div className="hkm-lyric-text">
                          <p className="hkm-lyric-hangul" lang="ko">{prevLine.hangul || prevLine.text}</p>
                          {prevLine.romanization && <p className="hkm-lyric-roman">[{prevLine.romanization}]</p>}
                          {prevLine.translation && <p className="hkm-lyric-trans">&ldquo;{prevLine.translation}&rdquo;</p>}
                        </div>
                      </>
                    ) : (
                      <span className="hkm-lyric-placeholder">⋯ Inicio de la canción ⋯</span>
                    )}
                  </div>

                  {/* LÍNEA ACTUAL (PROTAGONISTA ILUMINADA) */}
                  <div className="hkm-lyric-item hkm-lyric-item--active">
                    <div className="hkm-active-tag-row">
                      <span className="hkm-active-pulse-badge">
                        {song.introOffsetSeconds && currentTime < song.introOffsetSeconds ? "🎬 INTRO MV" : "▶ EN VIVO"}
                      </span>
                      {song.introOffsetSeconds && currentTime < song.introOffsetSeconds && (
                        <span className="hkm-intro-notice">
                          El canto inicia al {formatTime(song.introOffsetSeconds)}
                        </span>
                      )}
                      <span className="hkm-lyric-time is-active-time">
                        {currentLine ? formatTime(currentLine.time) : formatTime(currentTime)}
                      </span>
                    </div>

                    {currentLine ? (
                      <div className="hkm-active-body">
                        <p className="hkm-active-hangul" lang="ko">
                          {currentLine.hangul || currentLine.text}
                        </p>
                        {currentLine.romanization && (
                          <p className="hkm-active-roman">[{currentLine.romanization}]</p>
                        )}
                        {currentLine.translation && (
                          <p className="hkm-active-trans">&ldquo;{currentLine.translation}&rdquo;</p>
                        )}
                        <button
                          type="button"
                          onClick={() => handleSpeak(currentLine.hangul || currentLine.text)}
                          className="hkm-speak-line-btn"
                          title="Escuchar pronunciación nativa de esta frase"
                        >
                          🔊 Pronunciar frase
                        </button>
                      </div>
                    ) : (
                      <div className="hkm-waiting-intro">
                        <span className="hkm-music-note">🎵</span>
                        <p>Escuchando introducción musical de {song.artist}...</p>
                      </div>
                    )}
                  </div>

                  {/* LÍNEA SIGUIENTE */}
                  <div
                    className={`hkm-lyric-item hkm-lyric-item--next ${nextLine ? "is-visible" : "is-empty"}`}
                    onClick={() => nextLine && handleSeekToLine(nextLine.time)}
                    title={nextLine ? "Clic para adelantar a esta línea" : ""}
                  >
                    {nextLine ? (
                      <>
                        <span className="hkm-lyric-time">{formatTime(nextLine.time)}</span>
                        <div className="hkm-lyric-text">
                          <p className="hkm-lyric-hangul" lang="ko">{nextLine.hangul || nextLine.text}</p>
                          {nextLine.romanization && <p className="hkm-lyric-roman">[{nextLine.romanization}]</p>}
                          {nextLine.translation && <p className="hkm-lyric-trans">&ldquo;{nextLine.translation}&rdquo;</p>}
                        </div>
                      </>
                    ) : (
                      <span className="hkm-lyric-placeholder">⋯ Fin de la pista ⋯</span>
                    )}
                  </div>
                </div>
              ) : (
                /* Vista Expandida con todas las líneas */
                <div className="hkm-full-lyrics-scroll">
                  {lrcData.lines.map((line, idx) => {
                    const isActive = idx === activeLyricIndex;
                    return (
                      <div
                        key={line.id}
                        onClick={() => handleSeekToLine(line.time)}
                        className={`hkm-full-line ${isActive ? "is-active-line" : ""}`}
                      >
                        <span className="hkm-full-time">{formatTime(line.time)}</span>
                        <div className="hkm-full-texts">
                          <strong className="hkm-full-hgl" lang="ko">{line.hangul || line.text}</strong>
                          {line.romanization && <small className="hkm-full-rom">[{line.romanization}]</small>}
                          {line.translation && <small className="hkm-full-trn">&ldquo;{line.translation}&rdquo;</small>}
                        </div>
                        {isActive && <span className="hkm-full-now-indicator">▶</span>}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Mensaje de espera para el próximo desafío */}
              <div className="hkm-next-challenge-notice">
                <span>🎯</span>
                <p>
                  {desafiosRestantes > 0 ? (
                    <>Faltan <strong>{desafiosRestantes}</strong> desafío(s) en la pista. El video se pausará para completar la frase.</>
                  ) : (
                    <>¡Has completado todos los desafíos de vocabulario! Canta el final con el karaoke.</>
                  )}
                </p>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* 3. Pantalla de Resultados Finales */}
      {isSessionFinished && (
        <section className="hkm-results-modal ac-reveal" role="dialog" aria-modal="true" aria-label="Resultados de la sesión musical">
          <div className="hkm-results-card">
            <div className="hkm-results-icon" aria-hidden="true">🐶🎧✨</div>
            <span className="hkm-results-pill">¡Sesión Musical Completada!</span>
            <h3 className="hkm-results-title">¡Gran trabajo al ritmo de {song.artist}!</h3>
            <p className="hkm-results-desc">
              Has entrenado tu oído y vocabulario con <strong>{song.title}</strong> en HIKARI Music Learning.
            </p>

            {/* Mensaje de HIKU Sensei */}
            <div className="hkm-results-hiku-box">
              <img src={hikuImg} alt="HIKU" className="hkm-hiku-avatar-img" />
              <div>
                <strong>Mensaje de HIKU Sensei:</strong>
                <p>
                  &ldquo;¡Excelente oído! Seguir las letras mientras escuchas y completar los espacios fortalece la asociación fonética con el Hangul auténtico. ¡화이팅!&rdquo;
                </p>
              </div>
            </div>

            {/* Desglose de Bonificación Musical */}
            {completionBonusSummary && (
              <div className="hkm-bonus-summary-card">
                <div className="hkm-bonus-summary-head">
                  <span>🏆 Bonificación Musical Total</span>
                  <strong>+{completionBonusSummary.finalTotalXP} XP</strong>
                </div>
                <div className="hkm-bonus-summary-rows">
                  <div>
                    <span>🎵 Respuestas y rachas durante la canción</span>
                    <strong>+{completionBonusSummary.answersXP} XP</strong>
                  </div>
                  {completionBonusSummary.completionBonus > 0 && (
                    <div>
                      <span>✅ Bono por completar todos los desafíos</span>
                      <strong>+{completionBonusSummary.completionBonus} XP</strong>
                    </div>
                  )}
                  {completionBonusSummary.perfectBonus > 0 && (
                    <div className="is-perfect">
                      <span>🌟 Bono Oído Perfecto (100% precisión)</span>
                      <strong>+{completionBonusSummary.perfectBonus} XP</strong>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Cuadrícula de Métricas */}
            <div className="hkm-results-stats-grid">
              <div className="hkm-rstat">
                <span className="hkm-rstat-num">
                  {Math.round((totalAciertos / (challenges.length || 1)) * 100)}%
                </span>
                <span className="hkm-rstat-label">Precisión</span>
              </div>
              <div className="hkm-rstat hkm-rstat--gold">
                <span className="hkm-rstat-num">+{sessionXP} XP</span>
                <span className="hkm-rstat-label">Puntos Ganados</span>
              </div>
              <div className="hkm-rstat">
                <span className="hkm-rstat-num">{aciertosPrimerIntento}</span>
                <span className="hkm-rstat-label">1.er Intento (+10)</span>
              </div>
              <div className="hkm-rstat">
                <span className="hkm-rstat-num">{aciertosSegundoIntento}</span>
                <span className="hkm-rstat-label">2.º Intento (+5)</span>
              </div>
              <div className="hkm-rstat">
                <span className="hkm-rstat-num">🔥 {Math.max(maxStreak, currentStreak)}</span>
                <span className="hkm-rstat-label">Racha Máx</span>
              </div>
            </div>

            {prevProgress?.yaReclamado && (
              <p className="hkm-prev-notice">
                ℹ️ Ya habías obtenido los XP de esta canción anteriormente. Tu récord de práctica ha sido actualizado.
              </p>
            )}

            <div className="hkm-results-actions">
              <button
                type="button"
                onClick={handleRestart}
                className="hkm-btn-repeat"
              >
                ↺ Repetir sesión
              </button>
              <button
                type="button"
                onClick={() => onAskHiku && onAskHiku(`cómo seguir mejorando mi comprensión auditiva con canciones de ${song.artist}`)}
                className="hkm-btn-hiku-results"
              >
                <img src={hikuImg} alt="" className="hkm-btn-hiku-img" /> Pregúntale a HIKU
              </button>
              <button
                type="button"
                onClick={onBackToCatalog}
                className="hkm-btn-back-cat"
              >
                ← Volver al catálogo
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
