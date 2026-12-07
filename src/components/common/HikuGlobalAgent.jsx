import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { enviarMensajeHiku } from "../../services/hikuAgentService";
import { fmtPrice } from "../store/storeConfig";
import hikuImg from "../../assets/hiku-removebg-preview.png";
import "./HikuGlobalAgent.css";

const HIKU_HISTORY_KEY = "hikari_hiku_history_v1";

export default function HikuGlobalAgent() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, userProfile } = useAuth();
  const { addItem, count: cartCount, subtotal: cartSubtotal } = useCart();

  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState(null);
  const [addedProdId, setAddedProdId] = useState(null);

  const studentName = userProfile?.nombre?.split(" ")[0] || (currentUser?.email ? currentUser.email.split("@")[0] : "Amigo");
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);

  const buildWelcomeMsg = () => ({
    id: "welcome-1",
    sender: "hiku",
    time: "Ahora",
    products: [],
    text: `¡Hola ${studentName}! Soy **HIKU**, tu asistente inteligente en **HIKARI** 🐾✨

Puedo buscar productos reales del catálogo, revisar tus cupones (**HIKARI40**), consultar tus pedidos y ayudarte con Coreano o Japonés.

¿Qué te gustaría buscar o aprender hoy?`
  });

  // Mensaje de bienvenida inicial de HIKU con memoria persistente
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(HIKU_HISTORY_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return [buildWelcomeMsg()];
  });

  useEffect(() => {
    try {
      localStorage.setItem(HIKU_HISTORY_KEY, JSON.stringify(messages.slice(-20)));
    } catch {}
  }, [messages]);

  // Desplazamiento automático al final de los mensajes
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, loading]);

  // Enfocar input al abrir
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  // Tooltip contextual dinámico según la ruta
  const getContextualTooltip = () => {
    const path = location.pathname;
    if (path.includes("/tienda")) {
      return "¡Hola! Soy HIKU 🐾 ¿Buscas ropa o dulces? ¡Tengo tu 40% OFF!";
    }
    if (path.includes("/academia")) {
      return "¡Hola! Soy HIKU 🐾 ¿Tienes dudas con el Coreano o Japonés?";
    }
    if (path.includes("/noticias")) {
      return "¡Hola! Soy HIKU 🐾 ¿Quieres saber más de Jung Kook o Felix?";
    }
    if (path.includes("/perfil")) {
      return "¡Hola! Soy HIKU 🐾 Puedo ayudarte con tus pedidos y tickets.";
    }
    return "¡Hola! Soy HIKU 🐾 Asistente oficial HIKARI · ¡Haz clic aquí!";
  };

  // Sugerencias de chips según la sección
  const getQuickChips = () => {
    const path = location.pathname;
    if (path.includes("/tienda")) {
      return [
        { label: "🏷️ ¿Cómo uso el 40% OFF?", text: "¿Cómo uso mi código HIKARI40 para el 40% de descuento?" },
        { label: "📦 ¿Cuánto tardan los envíos?", text: "¿Cuánto tardan los envíos y cuánto cuestan?" },
        { label: "👕 Ropa K-Fashion", text: "¿Qué ropa y chamarras K-Fashion tienen disponibles?" },
        { label: "🍡 Dulces y Mochis", text: "¿Qué dulces y snacks asiáticos me recomiendas?" },
        { label: "💳 Tarjeta HIKARI", text: "¿Cómo funciona la tarjeta oficial HIKARI?" }
      ];
    }
    if (path.includes("/academia")) {
      return [
        { label: "🇰🇷 Aprender Coreano", text: "¿Cómo empiezo a aprender Hangul coreano desde cero?" },
        { label: "🇯🇵 Aprender Japonés", text: "¿Cuál es la diferencia entre Hiragana, Katakana y Kanji?" },
        { label: "🎧 K-Pop Music Learning", text: "¿Cómo funciona aprender coreano con canciones de BTS?" },
        { label: "🏷️ Cupón 40% OFF", text: "¿Cuál es el código de descuento para nuevos usuarios?" }
      ];
    }
    if (path.includes("/noticias")) {
      return [
        { label: "📸 Jung Kook x CK", text: "Cuéntame sobre la campaña de Jung Kook con Calvin Klein" },
        { label: "📱 j-hope x Samsung", text: "¿Qué teléfono y campaña modeló j-hope en Seúl?" },
        { label: "🌟 Felix x Dior & Adidas", text: "¿De qué tratan las sesiones de moda de Felix?" },
        { label: "🏷️ Cupón 40% OFF", text: "¿Cómo aplico mi 40% de descuento en la tienda?" }
      ];
    }
    return [
      { label: "🏷️ ¿Cómo obtengo mi 40% OFF?", text: "¿Cuál es el código de descuento del 40% para nuevos usuarios?" },
      { label: "📦 Tiempos de entrega", text: "¿Cuánto tardan los envíos en llegar a mi casa?" },
      { label: "🛍️ Ver catálogo de tienda", text: "¿Qué productos tienen en HIKARI Shop?" },
      { label: "⛩️ Conocer la Academia", text: "¿Qué cursos de idiomas tienen disponibles?" },
      { label: "🐾 ¿Quién eres HIKU?", text: "¿Quién eres y qué puedes hacer por mí?" }
    ];
  };

  // Reconocimiento de voz (micrófono en celular y PC)
  const SpeechRecognitionAPI = typeof window !== "undefined" ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;

  const toggleVoiceInput = () => {
    if (!SpeechRecognitionAPI) return;
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }
    const recognition = new SpeechRecognitionAPI();
    recognition.lang = "es-MX";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      if (transcript) {
        setInputMessage(transcript);
        handleSendMessage(transcript);
      }
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const pickBestSpanishVoice = () => {
    const voices = window.speechSynthesis.getVoices() || [];
    const spanishVoices = voices.filter((v) => /^es/i.test(v.lang));
    if (spanishVoices.length === 0) return null;

    // Priorizar voces neurales/naturales de Google, Microsoft Online o Apple (Paulina/Dalia/Jorge/Mónica/Siri)
    const scored = spanishVoices.map((v) => {
      let score = 0;
      const name = (v.name || "").toLowerCase();
      const lang = (v.lang || "").toLowerCase();
      if (/natural|neural|online|enhanced|premium|siri/.test(name)) score += 6;
      if (/google/.test(name)) score += 5;
      if (/paulina|dalia|sabina|raul|jorge|monica|mónica|elena/.test(name)) score += 4;
      if (lang === "es-mx") score += 3;
      else if (lang === "es-us" || lang === "es-419") score += 2;
      if (!v.localService) score += 2;
      return { v, score };
    });
    scored.sort((a, b) => b.score - a.score);
    return scored[0]?.v || spanishVoices[0];
  };

  const handleSpeakReply = (msgId, rawText) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speakingMsgId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = rawText
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*`#•]/g, " ")
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
      .replace(/\s+/g, " ")
      .trim();

    if (!cleanText) return;

    const voice = pickBestSpanishVoice();
    // Dividir en frases cortas para lograr una entonación más fluida y natural
    const sentences = cleanText.match(/[^.!?]+[.!?]*/g) || [cleanText];
    setSpeakingMsgId(msgId);

    sentences.forEach((sentence, idx) => {
      const part = sentence.trim();
      if (!part) return;
      const utter = new SpeechSynthesisUtterance(part);
      if (voice) {
        utter.voice = voice;
        utter.lang = voice.lang;
      } else {
        utter.lang = "es-MX";
      }
      utter.rate = 0.98;
      utter.pitch = 1.03;
      if (idx === sentences.length - 1) {
        utter.onend = () => setSpeakingMsgId(null);
        utter.onerror = () => setSpeakingMsgId(null);
      }
      window.speechSynthesis.speak(utter);
    });
  };

  const handleClearChat = () => {
    const fresh = [buildWelcomeMsg()];
    setMessages(fresh);
    try {
      localStorage.setItem(HIKU_HISTORY_KEY, JSON.stringify(fresh));
    } catch {}
  };

  // Enviar mensaje
  const handleSendMessage = async (textToSend) => {
    const query = (textToSend || inputMessage).trim();
    if (!query || loading) return;

    const userMsg = {
      id: "u-" + Date.now(),
      sender: "user",
      time: "Ahora",
      text: query
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setLoading(true);

    try {
      const result = await enviarMensajeHiku({
        message: query,
        currentPath: location.pathname,
        studentName,
        history: messages,
        extraContext: {
          uid: currentUser?.uid || null,
          cartCount,
          cartSubtotal
        }
      });

      const replyText = typeof result === "string" ? result : result.reply;
      const replyProducts = typeof result === "string" ? [] : (result.products || []);

      const hikuMsg = {
        id: "h-" + Date.now(),
        sender: "hiku",
        time: "Ahora",
        text: replyText,
        products: replyProducts
      };

      setMessages((prev) => [...prev, hikuMsg]);
    } catch (err) {
      console.error("[HIKU Error]:", err);
      setMessages((prev) => [
        ...prev,
        {
          id: "err-" + Date.now(),
          sender: "hiku",
          time: "Ahora",
          text: `¡Hola ${studentName}! Recuerda que puedes usar tu cupón **HIKARI40** (40% OFF) y que tus envíos llegan de **2 a 4 días hábiles** a todo México. ¿En qué más te puedo apoyar? 🐾`,
          products: []
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Convertir texto formateado básico (Markdown básico con links a rutas)
  const renderFormattedText = (rawText) => {
    // Reemplazar saltos de línea
    const paragraphs = rawText.split("\n\n");
    return paragraphs.map((par, pIdx) => {
      // Reemplazar negritas **texto**
      const parts = par.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\))/g);
      return (
        <p key={pIdx} style={{ margin: pIdx > 0 ? "0.45rem 0 0" : 0 }}>
          {parts.map((segment, sIdx) => {
            if (segment.startsWith("**") && segment.endsWith("**")) {
              return <strong key={sIdx}>{segment.slice(2, -2)}</strong>;
            }
            if (segment.startsWith("[") && segment.includes("](") && segment.endsWith(")")) {
              const textMatch = segment.match(/\[(.*?)\]/);
              const urlMatch = segment.match(/\((.*?)\)/);
              if (textMatch && urlMatch) {
                const label = textMatch[1];
                const url = urlMatch[1];
                return (
                  <Link
                    key={sIdx}
                    to={url}
                    onClick={() => {
                      if (window.innerWidth < 640) setIsOpen(false);
                    }}
                  >
                    {label}
                  </Link>
                );
              }
            }
            return segment;
          })}
        </p>
      );
    });
  };

  return createPortal(
    <aside className="hiku-portal-root" aria-label="Asistente Inteligente HIKU">
      {/* Botón Flotante de HIKU (Estado cerrado) */}
      {!isOpen && (
        <div className="hiku-trigger-wrapper">
          <div className="hiku-tooltip" role="tooltip">
            <span>🐾</span>
            <span>{getContextualTooltip()}</span>
          </div>

          <button
            type="button"
            className="hiku-floating-btn"
            onClick={() => setIsOpen(true)}
            aria-label="Abrir asistente HIKU"
            title="Hablar con HIKU"
          >
            <img src={hikuImg} alt="HIKU" className="hiku-avatar-img" />
            <span className="hiku-online-dot" />
          </button>
        </div>
      )}

      {/* Ventana de Chat Flotante (Estado abierto) */}
      {isOpen && (
        <div className="hiku-chat-window" role="dialog" aria-modal="false" aria-label="Chat con HIKU">
          {/* Header del Chat */}
          <div className="hiku-chat-header">
            <div className="hiku-header-left">
              <img src={hikuImg} alt="HIKU" className="hiku-header-avatar" />
              <div className="hiku-header-info">
                <div className="hiku-header-title-row">
                  <span className="hiku-header-title">HIKU</span>
                  <span className="hiku-role-tag">AGENTE INTEGRAL</span>
                </div>
                <span className="hiku-header-status">
                  <span className="hiku-status-indicator" />
                  En línea · Asistente Oficial HIKARI
                </span>
              </div>
            </div>

            <div className="hiku-header-actions">
              <button
                type="button"
                className="hiku-header-btn"
                onClick={handleClearChat}
                title="Nueva conversación"
                aria-label="Limpiar chat"
              >
                ↺
              </button>
              <button
                type="button"
                className="hiku-header-btn"
                onClick={() => setIsOpen(false)}
                title="Minimizar chat"
                aria-label="Minimizar"
              >
                —
              </button>
              <button
                type="button"
                className="hiku-header-btn"
                onClick={() => setIsOpen(false)}
                title="Cerrar chat"
                aria-label="Cerrar"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Banner de Cupón del 40% activo */}
          <div className="hiku-chat-promo-banner">
            <span>🎁 <strong>40% OFF</strong> en tu 1ª compra:</span>
            <span
              className="hiku-promo-code-badge"
              title="Haz clic para copiar"
              style={{ cursor: "pointer" }}
              onClick={() => {
                if (navigator.clipboard) {
                  navigator.clipboard.writeText("HIKARI40");
                  alert("¡Código HIKARI40 copiado al portapapeles!");
                }
              }}
            >
              HIKARI40 📋
            </span>
          </div>

          {/* Área de Mensajes con Scroll */}
          <div className="hiku-messages-area">
            {messages.map((msg) => (
              <div key={msg.id} className={`hiku-msg-row ${msg.sender}`}>
                {msg.sender === "hiku" && (
                  <img src={hikuImg} alt="HIKU" className="hiku-msg-mini-avatar" />
                )}

                <div className="hiku-msg-bubble">
                  {renderFormattedText(msg.text)}

                  {msg.products && msg.products.length > 0 && (
                    <div className="hiku-product-cards">
                      {msg.products.map((prod) => (
                        <div key={prod.id} className="hiku-mini-prod-card">
                          {prod.imagen && (
                            <img src={prod.imagen} alt={prod.nombre} className="hiku-mini-prod-img" />
                          )}
                          <div className="hiku-mini-prod-info">
                            <span className="hiku-mini-prod-name">{prod.nombre}</span>
                            <span className="hiku-mini-prod-price">{fmtPrice(prod.precio)}</span>
                            <div className="hiku-mini-prod-actions">
                              <Link
                                to={`/tienda/producto/${prod.id}`}
                                className="hiku-mini-prod-link"
                                onClick={() => setIsOpen(false)}
                              >
                                Ver
                              </Link>
                              <button
                                type="button"
                                className="hiku-mini-prod-add"
                                disabled={Number(prod.stock) <= 0}
                                onClick={() => {
                                  addItem(prod, 1);
                                  setAddedProdId(prod.id);
                                  setTimeout(() => setAddedProdId(null), 1500);
                                }}
                              >
                                {addedProdId === prod.id ? "Agregado ✓" : Number(prod.stock) <= 0 ? "Agotado" : "Agregar"}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {msg.sender === "hiku" && (
                    <div className="hiku-msg-footer">
                      <span>{msg.time}</span>
                      {typeof window !== "undefined" && "speechSynthesis" in window && (
                        <button
                          type="button"
                          className="hiku-speak-btn"
                          onClick={() => handleSpeakReply(msg.id, msg.text)}
                          title={speakingMsgId === msg.id ? "Detener voz" : "Escuchar respuesta de HIKU"}
                        >
                          {speakingMsgId === msg.id ? "⏹ Detener" : "🔊 Escuchar"}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="hiku-msg-row hiku">
                <img src={hikuImg} alt="HIKU" className="hiku-msg-mini-avatar" />
                <div className="hiku-typing-bubble">
                  <span className="hiku-typing-dot" />
                  <span className="hiku-typing-dot" />
                  <span className="hiku-typing-dot" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Carrusel de Chips de Sugerencia Rápida */}
          <div className="hiku-chips-scroll">
            {getQuickChips().map((chip, idx) => (
              <button
                key={idx}
                type="button"
                className="hiku-chip-btn"
                onClick={() => handleSendMessage(chip.text)}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Formulario de Entrada */}
          <form
            className="hiku-input-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
          >
            <input
              ref={inputRef}
              type="text"
              className="hiku-chat-input"
              placeholder={isListening ? "Escuchando tu voz..." : "Pregúntale a HIKU (productos, envíos, coreano)..."}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              disabled={loading}
            />

            {SpeechRecognitionAPI && (
              <button
                type="button"
                className={`hiku-mic-btn ${isListening ? "listening" : ""}`}
                onClick={toggleVoiceInput}
                disabled={loading}
                aria-label="Hablar con HIKU"
                title="Hablar por micrófono"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  <line x1="12" y1="19" x2="12" y2="23" />
                  <line x1="8" y1="23" x2="16" y2="23" />
                </svg>
              </button>
            )}

            <button
              type="submit"
              className="hiku-send-btn"
              disabled={!inputMessage.trim() || loading}
              aria-label="Enviar mensaje a HIKU"
              title="Enviar"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </aside>,
    document.body
  );
}
