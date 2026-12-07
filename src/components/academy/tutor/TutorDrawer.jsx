import { useState, useEffect, useRef, useId } from "react";
import { createPortal } from "react-dom";
import { useAuth } from "../../../context/AuthContext";
import { enviarConsultaTutor, construirContextoLeccion } from "../../../services/tutorService";
import { speakText } from "../lesson/speechUtils";
import hikuImg from "../../../assets/hiku-removebg-preview.png";
import "./Tutor.css";

/**
 * HIKU Sensei — Círculo Flotante y Ventana de Tutoría Inteligente (Gemini IA)
 * - Estado cerrado: Círculo flotante con la imagen de HIKU en la esquina inferior derecha.
 * - Estado abierto: Ventana flotante no bloqueante sobre la lección.
 * - Renderizado en Portal (document.body) para evitar cortes o problemas de posicionamiento.
 */
export default function TutorDrawer({
  lesson,
  currentStage = "intro",
  progress = null
}) {
  const { currentUser, userProfile } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [speakingMsgId, setSpeakingMsgId] = useState(null);

  const studentName = userProfile?.nombre?.split(" ")[0] || "Estudiante";
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const windowId = useId();

  const isKorean = lesson?.languageSlug === "coreano";
  const langCode = isKorean ? "ko" : "ja";
  const langLabel = isKorean ? "Coreano (한국어)" : "Japonés (日本語)";
  const senseiNative = isKorean ? "히쿠 선생님" : "HIKU先生";

  const initialWelcome = isKorean
    ? `¡Hola, ${studentName}! Soy HIKU Sensei (히쿠 선생님). Estoy aquí para acompañarte en tu estudio de Hangul. ¿Tienes alguna duda sobre la forma de las letras, su sonido o el orden de trazos?`
    : `¡Hola, ${studentName}! Soy HIKU Sensei (HIKU先生). Estoy aquí para ayudarte a dominar el Hiragana. ¿Quieres escuchar una pronunciación o aprender una palabra con estos caracteres?`;

  const [messages, setMessages] = useState(() => [
    {
      id: "init-welcome",
      sender: "tutor",
      text: initialWelcome
    }
  ]);

  const lastLessonIdRef = useRef(lesson?.id);

  // Actualizar bienvenida únicamente si cambia la lección activa
  useEffect(() => {
    if (lastLessonIdRef.current !== lesson?.id) {
      lastLessonIdRef.current = lesson?.id;
      const welcome = isKorean
        ? `¡Hola, ${studentName}! Soy HIKU Sensei (히쿠 선생님). Estoy aquí para acompañarte en tu lección "${lesson?.title || 'actual'}". ¿Tienes alguna duda?`
        : `¡Hola, ${studentName}! Soy HIKU Sensei (HIKU先生). Estoy aquí para ayudarte con "${lesson?.title || 'esta lección'}". ¿Quieres repasar algún carácter?`;

      setMessages([
        {
          id: `welcome-${lesson?.id || "default"}`,
          sender: "tutor",
          text: welcome
        }
      ]);
      setErrorMsg("");
    }
  }, [lesson?.id, lesson?.title, isKorean, studentName]);

  // Auto-scroll al final cuando llega un mensaje nuevo
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, loading]);

  // Enfocar el input al abrir
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  // Chips contextuales de preguntas rápidas
  const quickPrompts = [
    {
      label: "🔊 ¿Cómo se pronuncia?",
      query: "¿Cómo se pronuncian exactamente las letras que estamos viendo en esta lección? Dame una guía fonética clara en español."
    },
    {
      label: "💡 Dame un ejemplo real",
      query: "Dame 1 o 2 ejemplos de palabras reales y cotidianas que usen estas letras, con su significado y conexión cultural."
    },
    {
      label: "🎯 ¿Qué debería repasar?",
      query: "¿En qué detalles o diferencias sutiles debería poner especial atención antes de hacer los ejercicios?"
    }
  ];

  if (currentStage === "exercises") {
    quickPrompts.unshift({
      label: "🧩 Dame una pista socrática",
      query: "Estoy en los ejercicios prácticos. Dame una pista inteligente para recordar la regla, pero sin decirme la opción directa."
    });
  } else if (currentStage === "flashcards") {
    quickPrompts.unshift({
      label: "🧠 Mnemotecnia visual",
      query: "¿Qué regla mnemotécnica o truco visual puedo usar para recordar rápidamente la forma de estos caracteres?"
    });
  }

  // Enviar mensaje a Gemini
  const handleSendMessage = async (customText = null) => {
    const textToSend = typeof customText === "string" ? customText : inputMessage;
    if (!textToSend.trim() || loading) return;

    const currentLen = messages.length;
    const userMessage = {
      id: `u-${currentLen + 1}`,
      sender: "user",
      text: textToSend.trim()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setErrorMsg("");
    setLoading(true);

    try {
      const context = construirContextoLeccion({
        lesson,
        currentStage,
        studentName,
        history: messages,
        progress
      });

      const replyText = await enviarConsultaTutor({
        message: textToSend,
        context,
        userId: currentUser?.uid || "anonimo"
      });

      const tutorMessage = {
        id: `t-${currentLen + 2}`,
        sender: "tutor",
        text: replyText
      };

      setMessages((prev) => [...prev, tutorMessage]);
    } catch (err) {
      console.error("[Tutor Window Error]:", err);
      setErrorMsg(err.message || "No se pudo conectar con HIKARI Sensei.");
    } finally {
      setLoading(false);
    }
  };

  // Observar consultas contextuales disparadas desde ejercicios o música
  const lastInitialPromptRef = useRef(null);
  useEffect(() => {
    if (lesson?.initialPrompt && lesson.initialPrompt !== lastInitialPromptRef.current) {
      lastInitialPromptRef.current = lesson.initialPrompt;
      setIsOpen(true);
      handleSendMessage(`Sensei, ¿podrías explicarme sobre ${lesson.initialPrompt}?`);
    }
  }, [lesson?.initialPrompt]);

  const handleKeyDownInput = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Reproducir caracteres nativos encontrados en el mensaje
  const handleSpeakTutorText = (msgId, text) => {
    const regex = isKorean ? /[\uac00-\ud7af\u1100-\u11ff]+/g : /[\u3040-\u30ff\u4e00-\u9faf]+/g;
    const matches = text.match(regex);
    const textToSpeak = matches ? matches.slice(0, 3).join(" ") : text;

    setSpeakingMsgId(msgId);
    speakText(textToSpeak, langCode).finally(() => {
      setSpeakingMsgId(null);
    });
  };

  // No renderizar en entornos sin DOM (SSR)
  if (typeof document === "undefined") return null;

  // Renderizar a través de Portal en document.body para evitar cualquier recorte o herencia de posición
  return createPortal(
    <div className="hk-tutor-portal-root">
      {/* 1. CÍRCULO FLOTANTE (ESTADO CERRADO) */}
      {!isOpen && (
        <div className="hk-circle-container">
          {/* Tooltip flotante al hacer hover */}
          <div className="hk-circle-tooltip">
            <span className="hk-circle-tooltip-title">HIKU Sensei</span>
            <span className="hk-circle-tooltip-sub">Tutor IA • Pregúntame dudas</span>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="hk-tutor-circle-btn"
            id="btn-open-tutor-circle"
            aria-label="Abrir tutor inteligente HIKU Sensei"
            title="Preguntar a HIKU Sensei"
          >
            {/* Anillo de pulso sutil */}
            <span className="hk-circle-pulse-ring" aria-hidden="true" />

            {/* Imagen oficial de HIKU */}
            <img
              src={hikuImg}
              alt="HIKU Sensei"
              className="hk-circle-mascot-img"
            />

            {/* Punto indicador de estado en línea */}
            <span className="hk-circle-online-dot" title="HIKU en línea" aria-label="En línea" />
          </button>
        </div>
      )}

      {/* 2. VENTANA FLOTANTE (ESTADO ABIERTO) */}
      {isOpen && (
        <aside
          className="hk-tutor-window"
          id="tutor-floating-window"
          role="complementary"
          aria-label="Ventana flotante de tutor HIKU Sensei"
          aria-labelledby={`tutor-title-${windowId}`}
        >
          {/* Barra de Título de la Ventana Flotante */}
          <div className="hk-tutor-window-header">
            <div className="hk-tutor-window-branding">
              <div className="hk-tutor-avatar" aria-hidden="true">
                <img src={hikuImg} alt="HIKU Sensei" className="hk-tutor-avatar-img" />
              </div>
              <div className="hk-tutor-header-info">
                <div className="hk-tutor-title-row">
                  <h3 id={`tutor-title-${windowId}`} className="hk-tutor-title">
                    HIKU Sensei
                  </h3>
                  <span className="hk-tutor-native-badge">{senseiNative}</span>
                </div>
                <p className="hk-tutor-status">
                  <span className="hk-tutor-live-dot" />
                  <span>Tutor Inteligente • {langLabel.split(" ")[0]}</span>
                </p>
              </div>
            </div>

            {/* Controles de la ventana flotante */}
            <div className="hk-tutor-window-controls">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="hk-tutor-ctrl-btn"
                title="Minimizar a círculo flotante"
                aria-label="Minimizar ventana al círculo flotante"
              >
                −
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="hk-tutor-ctrl-btn hk-tutor-ctrl-close"
                title="Cerrar ventana"
                aria-label="Cerrar ventana del tutor"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Banner de Contexto de Lección */}
          <div className="hk-tutor-lesson-context">
            <span className="hk-tutor-context-icon">📖</span>
            <span className="hk-tutor-context-text">
              {lesson?.title || "Lección de idiomas"}
            </span>
            <span className="hk-tutor-stage-tag">
              {currentStage === "exercises" ? "🧩 Ejercicios" : currentStage === "flashcards" ? "📇 Práctica" : "📚 Guía"}
            </span>
          </div>

          {/* Barra de Preguntas Rápidas (Chips) */}
          <div className="hk-tutor-quick-bar" role="toolbar" aria-label="Preguntas sugeridas">
            <div className="hk-tutor-quick-scroll">
              {quickPrompts.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSendMessage(p.query)}
                  className="hk-tutor-chip"
                  disabled={loading}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Área de Conversación */}
          <div className="hk-tutor-messages" role="log" aria-live="polite">
            {messages.map((m) => {
              const isTutor = m.sender === "tutor";
              return (
                <div
                  key={m.id}
                  className={`hk-msg ${isTutor ? "hk-msg--tutor" : "hk-msg--user"}`}
                >
                  <div className="hk-msg-header">
                    <span className="hk-msg-sender">
                      {isTutor && (
                        <img
                          src={hikuImg}
                          alt="HIKU"
                          className="hk-msg-sender-avatar"
                        />
                      )}
                      {isTutor ? "HIKU Sensei" : studentName}
                    </span>
                    {isTutor && (
                      <button
                        type="button"
                        onClick={() => handleSpeakTutorText(m.id, m.text)}
                        className={`hk-msg-speech-btn ${speakingMsgId === m.id ? "is-speaking" : ""}`}
                        title="Escuchar pronunciación nativa"
                        aria-label="Escuchar pronunciación en voz alta"
                      >
                        {speakingMsgId === m.id ? "🔊 Reproduciendo..." : "🔊 Escuchar"}
                      </button>
                    )}
                  </div>
                  <div className="hk-msg-bubble">
                    {m.text}
                  </div>
                </div>
              );
            })}

            {/* Indicador de Escritura */}
            {loading && (
              <div className="hk-msg hk-msg--tutor">
                <div className="hk-msg-header">
                  <span className="hk-msg-sender">
                    <img
                      src={hikuImg}
                      alt="HIKU"
                      className="hk-msg-sender-avatar"
                    />
                    HIKU Sensei
                  </span>
                </div>
                <div className="hk-msg-bubble hk-msg-bubble--typing">
                  <div className="hk-typing-indicator" aria-label="HIKU está redactando su explicación...">
                    <span className="hk-typing-dot" />
                    <span className="hk-typing-dot" />
                    <span className="hk-typing-dot" />
                  </div>
                  <span className="hk-typing-label">HIKU Sensei está pensando...</span>
                </div>
              </div>
            )}

            {/* Mensaje de Error */}
            {errorMsg && (
              <div className="hk-tutor-error-banner" role="alert">
                <span>⚠️ {errorMsg}</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Pie de Entrada de Texto */}
          <footer className="hk-tutor-footer">
            <form
              className="hk-tutor-input-form"
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
            >
              <input
                ref={inputRef}
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value.slice(0, 400))}
                onKeyDown={handleKeyDownInput}
                placeholder={`Pregunta a HIKU sobre ${lesson?.title || 'la lección'}...`}
                className="hk-tutor-input"
                disabled={loading}
                maxLength={400}
                aria-label="Escribe tu consulta para HIKU Sensei"
              />

              <button
                type="submit"
                disabled={!inputMessage.trim() || loading}
                className="hk-tutor-send-btn"
                id="btn-send-tutor-msg"
                aria-label="Enviar pregunta a HIKU Sensei"
              >
                <span aria-hidden="true">➤</span>
              </button>
            </form>

            <div className="hk-tutor-footer-meta">
              <span className="hk-tutor-char-count">{inputMessage.length}/400</span>
              <span className="hk-tutor-security-note">🔒 Gemini IA Pedagógica</span>
            </div>
          </footer>
        </aside>
      )}
    </div>,
    document.body
  );
}
