// =============================================================================
// HIKARI ACADEMY — Sistema Robusto de Pronunciación y Audio
// Combina Web Speech API (con fix para bugs de Chromium y selección de voces)
// con un fallback de audio streaming HTML5 para garantizar reproducción al 100%.
// =============================================================================

// Referencias persistentes para prevenir recolección de basura (Garbage Collection Bug en Chrome)
let activeUtterance = null;
let currentFallbackAudio = null;
let cachedVoices = [];

// Inicializar lista de voces disponibles en el navegador
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  const loadVoices = () => {
    try {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    } catch {
      cachedVoices = [];
    }
  };

  loadVoices();
  if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
}

/**
 * Busca una voz adecuada para el idioma indicado en las voces del sistema
 */
function findVoiceForLang(langCode) {
  if (!cachedVoices || cachedVoices.length === 0) {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        cachedVoices = window.speechSynthesis.getVoices() || [];
      } catch {
        cachedVoices = [];
      }
    }
  }

  const prefix = langCode === "ko" ? "ko" : "ja";
  const nameKeyword = langCode === "ko" ? "korean" : "japan";
  const nativeName = langCode === "ko" ? "한국어" : "日本語";

  // 1. Coincidencia exacta de idioma regional
  const targetTag = langCode === "ko" ? "ko-KR" : "ja-JP";
  let voice = cachedVoices.find(
    (v) => v.lang === targetTag || (v.lang && v.lang.replace("_", "-") === targetTag)
  );
  if (voice) return voice;

  // 2. Coincidencia por prefijo de idioma (ej: ja-JP, ja, ko-KR, ko)
  voice = cachedVoices.find(
    (v) => v.lang && v.lang.toLowerCase().startsWith(prefix)
  );
  if (voice) return voice;

  // 3. Coincidencia por nombre de la voz (ej: "Google 日本語", "Microsoft Ayumi", "Google 한국어")
  voice = cachedVoices.find((v) => {
    const n = (v.name || "").toLowerCase();
    return n.includes(nameKeyword) || n.includes(nativeName);
  });

  return voice || null;
}

/**
 * Reproducción de audio de respaldo (Audio Streaming)
 * Se usa cuando Web Speech API no tiene voces instaladas (frecuente en Windows en español) o falla.
 */
export function playAudioFallback(text, lang = "ja") {
  if (typeof window === "undefined") return Promise.resolve(false);

  return new Promise((resolve) => {
    try {
      if (currentFallbackAudio) {
        currentFallbackAudio.pause();
        currentFallbackAudio.currentTime = 0;
        currentFallbackAudio = null;
      }

      const langCode = lang === "ko" ? "ko" : "ja";
      const cleanText = text.trim();
      if (!cleanText) return resolve(false);

      const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${langCode}&q=${encodeURIComponent(cleanText)}`;
      const audio = new Audio(url);
      currentFallbackAudio = audio;
      audio.playbackRate = 0.9;

      audio.onended = () => {
        if (currentFallbackAudio === audio) {
          currentFallbackAudio = null;
        }
        resolve(true);
      };

      audio.onerror = (err) => {
        console.warn("[HIKARI Audio Fallback Error]:", err);
        if (currentFallbackAudio === audio) {
          currentFallbackAudio = null;
        }
        resolve(false);
      };

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => resolve(true))
          .catch((playErr) => {
            console.warn("[HIKARI Audio Play Catch]:", playErr);
            resolve(false);
          });
      }
    } catch (e) {
      console.warn("[HIKARI Audio Fallback Exception]:", e);
      resolve(false);
    }
  });
}

/**
 * Función principal para reproducir texto en voz alta.
 * @param {string} text - Texto o carácter a pronunciar (ej: "あ", "아이")
 * @param {string} lang - Código de idioma: "ja" (japonés) o "ko" (coreano)
 * @returns {Promise<boolean>}
 */
export function speakText(text, lang = "ja") {
  if (!text || typeof text !== "string") return Promise.resolve(false);
  const cleanText = text.trim();
  if (!cleanText) return Promise.resolve(false);

  // Si no hay soporte de Web Speech API, ir directo al fallback
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return playAudioFallback(cleanText, lang);
  }

  return new Promise((resolve) => {
    try {
      const voice = findVoiceForLang(lang);

      // Si no hay voz instalada para japonés/coreano en el sistema operativo (muy común en Windows),
      // recurrir inmediatamente al stream de audio nativo para garantizar que el usuario escuche el sonido.
      if (!voice) {
        console.info(
          `[HIKARI Audio] No se detectó paquete de voz nativa para "${lang}" en el sistema. Usando audio stream de alta fidelidad.`
        );
        return playAudioFallback(cleanText, lang).then(resolve);
      }

      // Detener cualquier audio previo
      if (currentFallbackAudio) {
        currentFallbackAudio.pause();
        currentFallbackAudio = null;
      }

      // Desbloquear posible estado 'paused' en Chromium
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }

      // Cancelar reproducción previa si la había
      window.speechSynthesis.cancel();

      // En Chromium, un micro retardo tras cancel() evita cancelar la nueva emisión
      setTimeout(() => {
        try {
          const utterance = new SpeechSynthesisUtterance(cleanText);
          utterance.lang = lang === "ko" ? "ko-KR" : "ja-JP";
          utterance.voice = voice;
          utterance.rate = 0.85; // Ritmo didáctico
          utterance.pitch = 1.0;

          // Guardar referencia en el ámbito del módulo para prevenir que el Garbage Collector de V8 lo destruya
          activeUtterance = utterance;

          utterance.onend = () => {
            activeUtterance = null;
            resolve(true);
          };

          utterance.onerror = (event) => {
            console.warn("[HIKARI SpeechSynthesis Error]:", event?.error || event);
            activeUtterance = null;
            // Si la síntesis nativa falla (ej: 'language-unavailable', 'synthesis-failed'), usar el stream
            playAudioFallback(cleanText, lang).then(resolve);
          };

          // Asegurar que el sintetizador no esté en pausa
          if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }

          window.speechSynthesis.speak(utterance);
        } catch (innerErr) {
          console.warn("[HIKARI Speech Inner Error]:", innerErr);
          playAudioFallback(cleanText, lang).then(resolve);
        }
      }, 50);
    } catch (err) {
      console.warn("[HIKARI Speech General Error]:", err);
      playAudioFallback(cleanText, lang).then(resolve);
    }
  });
}
