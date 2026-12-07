import { useRef, useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import AcademyHeader from "./AcademyHeader";
import LanguageCard from "./LanguageCard";
import useAcademyMotion, { usePageTitle } from "./useAcademyMotion";
import { LANGUAGES, ACADEMY_BASE } from "./academyConfig";
import { speakText } from "./lesson/speechUtils";

// Banners e imágenes oficiales
import banImg from "../../assets/academia/ban.png";
import booImg from "../../assets/academia/boo.png";
import hikImg from "../../assets/hik.png";
import btsCover from "../../assets/bts ARIRANG.png";
import "./Academy.css";

export default function AcademyHome() {
  const rootRef = useRef(null);
  const { userProfile } = useAuth();
  const firstName = userProfile?.nombre?.split(" ")[0];

  usePageTitle("HIKARI Academy | Aprende coreano y japonés con K-pop y Anime");
  useAcademyMotion(rootRef);

  // Estado del carrusel de banners
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [slideProgress, setSlideProgress] = useState(0);

  // Estado del reproductor de pronunciación interactivo
  const [playingWord, setPlayingWord] = useState(null);

  // Estado del acordeón de FAQ
  const [openFaq, setOpenFaq] = useState(0);

  const banners = [
    {
      id: "hiku-welcome",
      image: banImg,
      alt: "Tu curiosidad te trajo hasta aquí y HIKU está feliz de acompañarte",
      badge: "Mascota HIKARI · スマートペット",
      badgeIcon: "🟢",
      title: "Tu curiosidad te trajo hasta aquí y HIKU está feliz de acompañarte",
      desc: "Descubre una metodología inmersiva inspirada en la cultura asiática. Aprende paso a paso con lecciones breves, desafíos interactivos y acompañamiento inteligente.",
      primaryCta: { label: "Explorar Idiomas ↓", href: "#seleccion-idiomas", isAnchor: true },
      secondaryCta: { label: "Mi Progreso 📊", to: `${ACADEMY_BASE}/progreso` }
    },
    {
      id: "k-culture-bogo",
      image: booImg,
      alt: "¿Sabías que en coreano se dice 보고 싶어 Bogo sipeo «Te extraño»?",
      badge: "Píldora Cultural · K-Drama & Expresiones",
      badgeIcon: "✨",
      title: "«보고 싶어» (Bogo sipeo) — El arte de expresar afecto",
      desc: "En Corea no se dice literalmente «me haces falta», se dice «quiero verte». Conoce la emoción y la lógica detrás de cada expresión cotidiana de tus doramas favoritos.",
      pronounceWord: "보고 싶어",
      pronounceLang: "ko",
      primaryCta: { label: "Escuchar «보고 싶어»", action: "speak" },
      secondaryCta: { label: "Music Learning 🎵", to: `${ACADEMY_BASE}/coreano/musica/bts-2-0` }
    }
  ];

  // Temporizador para rotación automática de banners
  useEffect(() => {
    if (isPaused) return;

    const intervalTime = 6500;
    const stepTime = 100;
    let elapsed = 0;

    const timer = setInterval(() => {
      elapsed += stepTime;
      setSlideProgress((elapsed / intervalTime) * 100);

      if (elapsed >= intervalTime) {
        elapsed = 0;
        setSlideProgress(0);
        setCurrentSlide((prev) => (prev + 1) % banners.length);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isPaused, banners.length]);

  const handleNextSlide = () => {
    setSlideProgress(0);
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const handlePrevSlide = () => {
    setSlideProgress(0);
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const handleSelectSlide = (idx) => {
    setSlideProgress(0);
    setCurrentSlide(idx);
  };

  // Pronunciación de palabras con feedback visual
  const handlePronounce = useCallback(async (word, lang = "ko") => {
    setPlayingWord(word);
    try {
      await speakText(word, lang);
    } catch (err) {
      console.warn("Audio playback notice:", err);
    } finally {
      setTimeout(() => setPlayingWord(null), 800);
    }
  }, []);

  // Vocabulario interactivo del laboratorio cultural
  const culturalVocab = [
    {
      native: "보고 싶어",
      roman: "Bogo sipeo",
      trans: "Te extraño / Quiero verte",
      note: "Literalmente 'quiero verte', la frase más emotiva de los K-Dramas.",
      lang: "ko",
      flag: "KR"
    },
    {
      native: "대박",
      roman: "Daebak",
      trans: "¡Increíble! / ¡Genial!",
      note: "Exclamación de asombro ante algo fantástico o inesperado.",
      lang: "ko",
      flag: "KR"
    },
    {
      native: "화이팅",
      roman: "Hwaiting / Fighting",
      trans: "¡Ánimo! / ¡Tú puedes!",
      note: "Grito de motivación infaltable en conciertos, deportes y exámenes.",
      lang: "ko",
      flag: "KR"
    },
    {
      native: "사랑해",
      roman: "Saranghae",
      trans: "Te amo",
      note: "Forma afectuosa de expresar amor a familiares, pareja o amigos íntimos.",
      lang: "ko",
      flag: "KR"
    },
    {
      native: "会いたい",
      roman: "Aitai",
      trans: "Quiero verte / Te extraño",
      note: "El equivalente japonés a '보고 싶어'; formado por el verbo 会う (encontrarse).",
      lang: "ja",
      flag: "JP"
    },
    {
      native: "お疲れ様",
      roman: "Otsukaresama",
      trans: "Gracias por tu esfuerzo",
      note: "Reconocimiento empático fundamental en la etiqueta social japonesa.",
      lang: "ja",
      flag: "JP"
    },
    {
      native: "すごい",
      roman: "Sugoi",
      trans: "¡Asombroso! / ¡Qué bien!",
      note: "Elogio universal en el anime para resaltar una habilidad sorprendente.",
      lang: "ja",
      flag: "JP"
    },
    {
      native: "よろしく",
      roman: "Yoroshiku",
      trans: "Encantado / Cuento contigo",
      note: "Cortesía mutua al iniciar una relación de trabajo, estudio o amistad.",
      lang: "ja",
      flag: "JP"
    }
  ];

  // Preguntas frecuentes
  const faqs = [
    {
      q: "¿Necesito conocimientos previos para comenzar a estudiar?",
      a: "No se requiere ninguna experiencia. En HIKARI empezamos desde cero absoluto: te enseñamos a identificar y trazar cada símbolo de los alfabetos Hangul (coreano) e Hiragana (japonés) con fonética nativa guiada."
    },
    {
      q: "¿Cómo funciona el sistema de HIKARI Music Learning?",
      a: "Es una experiencia inmersiva basada en videoclips oficiales en 16:9 con letras sincronizadas en tiempo real. La canción se pausa en puntos estratégicos para retarte a completar palabras clave en Hangul y ganar puntos XP."
    },
    {
      q: "¿Puedo aprender coreano y japonés de manera simultánea?",
      a: "¡Totalmente! Ambas rutas están organizadas de forma independiente con sus propios alfabetos, unidades de progreso y rachas de estudio, para que alternes a tu propio ritmo."
    },
    {
      q: "¿Cómo me ayuda HIKU durante mi aprendizaje?",
      a: "HIKU es la mascota y tutor de inteligencia artificial de la plataforma. Está diseñado para resolver dudas gramaticales, explicarte modismos de anime y K-dramas, y orientarte sobre los niveles de cortesía de ambos idiomas."
    }
  ];

  const currentBanner = banners[currentSlide];

  return (
    <div className="academy" ref={rootRef}>
      <AcademyHeader crumbs={[{ label: "Academia" }]} />

      <main className="ac-main" id="academy-main">
        {/* ===================================================================
            1. BIENVENIDA Y HERO EDITORIAL
           =================================================================== */}
        <section className="ac-welcome" aria-labelledby="academy-title">
          <p className="ac-eyebrow ac-reveal">
            <span className="ac-hanko" aria-hidden="true">光</span> HIKARI ACADEMY · 光アカデミー
          </p>
          <h1 id="academy-title" className="ac-reveal">
            {firstName ? `¡Hola, ${firstName}!` : "¡Bienvenido!"} Aprende el idioma de lo que <em>amas</em>.
          </h1>
          <p className="ac-lead ac-reveal">
            Aprende coreano y japonés a través del K-pop, openings de anime y K-dramas, con lecciones interactivas,
            desafíos musicales en tiempo real y seguimiento personalizado.
          </p>
          <div className="ac-reveal" style={{ marginTop: "1.6rem", display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
            <a href="#seleccion-idiomas" className="ac-btn" id="btn-home-to-languages">
              Explorar Rutas de Idiomas ↓
            </a>
            <Link to={`${ACADEMY_BASE}/progreso`} className="ac-btn ac-btn--light" id="btn-home-to-progress">
              📊 Mi Progreso &amp; Estadísticas
            </Link>
            <Link to={`${ACADEMY_BASE}/coreano/musica/bts-2-0`} className="ac-btn ac-btn--light">
              🎧 Music Learning (BTS · 2.0)
            </Link>
          </div>
        </section>

        {/* ===================================================================
            2. CARRUSEL PANORÁMICO DE BANNERS EDITORIALES (HIKU & CULTURA)
           =================================================================== */}
        <section
          className="ac-banner-showcase ac-reveal"
          aria-label="Banners destacados de la Academia"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Viewport del banner con relación 21:10 */}
          <div className="ac-banner-viewport">
            <div
              className="ac-banner-track"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {banners.map((b, idx) => (
                <div key={b.id} className="ac-banner-slide">
                  <img
                    src={b.image}
                    alt={b.alt}
                    className="ac-banner-media"
                    loading={idx === 0 ? "eager" : "lazy"}
                  />
                </div>
              ))}
            </div>

            {/* Flechas flotantes de navegación */}
            <button
              type="button"
              className="ac-banner-arrow ac-banner-arrow--prev"
              onClick={handlePrevSlide}
              aria-label="Banner anterior"
              title="Banner anterior"
            >
              ‹
            </button>
            <button
              type="button"
              className="ac-banner-arrow ac-banner-arrow--next"
              onClick={handleNextSlide}
              aria-label="Siguiente banner"
              title="Siguiente banner"
            >
              ›
            </button>

            {/* Píldoras selectoras de diapositiva */}
            <div className="ac-banner-tabs">
              {banners.map((b, idx) => (
                <button
                  key={b.id}
                  type="button"
                  className={`ac-banner-tab-btn ${currentSlide === idx ? "is-active" : ""}`}
                  onClick={() => handleSelectSlide(idx)}
                >
                  <span>{b.badgeIcon}</span> {idx === 0 ? "HIKU & Bienvenida" : "Cultura · 보고 싶어"}
                </button>
              ))}
            </div>

            {/* Barra de progreso de cambio automático */}
            {!isPaused && (
              <div
                className="ac-banner-progressbar"
                style={{ width: `${slideProgress}%` }}
                aria-hidden="true"
              />
            )}
          </div>

          {/* Barra editorial contextual bajo el banner */}
          <div className="ac-banner-footer">
            <div className="ac-banner-info-meta">
              <span className="ac-banner-badge">
                {currentBanner.badgeIcon} {currentBanner.badge}
              </span>
              <h3 className="ac-banner-footer-title">{currentBanner.title}</h3>
              <p className="ac-banner-footer-desc">{currentBanner.desc}</p>
            </div>

            <div className="ac-banner-actions">
              {currentBanner.primaryCta.action === "speak" ? (
                <button
                  type="button"
                  className="ac-btn"
                  onClick={() => handlePronounce(currentBanner.pronounceWord, currentBanner.pronounceLang)}
                >
                  {playingWord === currentBanner.pronounceWord ? "🔊 Reproduciendo..." : currentBanner.primaryCta.label}
                </button>
              ) : currentBanner.primaryCta.isAnchor ? (
                <a href={currentBanner.primaryCta.href} className="ac-btn">
                  {currentBanner.primaryCta.label}
                </a>
              ) : (
                <Link to={currentBanner.primaryCta.to} className="ac-btn">
                  {currentBanner.primaryCta.label}
                </Link>
              )}

              {currentBanner.secondaryCta && (
                <Link to={currentBanner.secondaryCta.to} className="ac-btn ac-btn--light">
                  {currentBanner.secondaryCta.label}
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* ===================================================================
            3. BARRA DE MÉTRICAS Y LOGROS DE LA ACADEMIA
           =================================================================== */}
        <section className="ac-stats-strip ac-reveal" aria-label="Estadísticas de la plataforma">
          <div className="ac-stat-box">
            <span className="ac-stat-num">2</span>
            <span className="ac-stat-label">Rutas de Especialización</span>
            <p className="ac-stat-desc">Coreano (Hangul / TOPIK) y Japonés (Kana &amp; Kanji / JLPT).</p>
          </div>

          <div className="ac-stat-box">
            <span className="ac-stat-num">+1,200</span>
            <span className="ac-stat-label">Términos &amp; Expresiones</span>
            <p className="ac-stat-desc">Vocabulario auténtico extraído de K-pop, anime y series contemporáneas.</p>
          </div>

          <div className="ac-stat-box">
            <span className="ac-stat-num">100%</span>
            <span className="ac-stat-label">Interactividad Práctica</span>
            <p className="ac-stat-desc">Reconocimiento auditivo, trazo de caracteres y karaoke sincronizado.</p>
          </div>

          <div className="ac-stat-box">
            <span className="ac-stat-num">24 / 7</span>
            <span className="ac-stat-label">Acompañamiento con HIKU</span>
            <p className="ac-stat-desc">Inteligencia artificial que resuelve dudas gramaticales y matices culturales.</p>
          </div>
        </section>

        {/* ===================================================================
            4. SELECCIÓN DE IDIOMAS (COREANO Y JAPONÉS)
           =================================================================== */}
        <section id="seleccion-idiomas" aria-label="Selecciona el idioma que quieres aprender">
          <h2 className="ac-section-label ac-reveal">Rutas de Idiomas Disponibles</h2>
          <div className="ac-lang-grid">
            {LANGUAGES.map((language) => (
              <LanguageCard key={language.slug} language={language} />
            ))}
          </div>
        </section>

        {/* ===================================================================
            5. LOS 4 PILARES DEL MÉTODO HIKARI
           =================================================================== */}
        <section className="ac-pillars-section" aria-labelledby="pillars-title" style={{ marginTop: "4.5rem" }}>
          <h2 id="pillars-title" className="ac-section-label ac-reveal">
            ¿Por qué aprender con HIKARI? · 光の学習法
          </h2>

          <div className="ac-pillars-grid ac-reveal">
            <article className="ac-pillar-card">
              <div className="ac-pillar-icon-box" aria-hidden="true">🎵</div>
              <h3 className="ac-pillar-title">Music Learning &amp; Karaoke</h3>
              <p className="ac-pillar-desc">
                Conecta tu oído al ritmo del idioma. Sigue las letras de tus grupos favoritos sincronizadas en Hangul,
                romanización y español con desafíos fonéticos interactivos.
              </p>
              <span className="ac-pillar-tag">Inmersión Auditiva</span>
            </article>

            <article className="ac-pillar-card">
              <div className="ac-pillar-icon-box" aria-hidden="true">✍️</div>
              <h3 className="ac-pillar-title">Lienzo de Caligrafía Digital</h3>
              <p className="ac-pillar-desc">
                Aprende el orden y sentido correcto de cada trazo. Domina las vocales y consonantes de Hangul,
                así como Hiragana y Katakana trazando directamente en pantalla.
              </p>
              <span className="ac-pillar-tag">Memoria Muscular</span>
            </article>

            <article className="ac-pillar-card">
              <div className="ac-pillar-icon-box" aria-hidden="true">🤖</div>
              <h3 className="ac-pillar-title">Tutor Inteligente HIKU</h3>
              <p className="ac-pillar-desc">
                Nunca te quedes con una duda. HIKU te explica al instante las diferencias entre niveles de formalidad
                (존댓말 / 반말, 敬語 / ため口) y modismos reales.
              </p>
              <span className="ac-pillar-tag">IA Adaptativa</span>
            </article>

            <article className="ac-pillar-card">
              <div className="ac-pillar-icon-box" aria-hidden="true">🎎</div>
              <h3 className="ac-pillar-title">Cultura Pop &amp; Contexto Real</h3>
              <p className="ac-pillar-desc">
                El idioma vive en las calles de Seúl y Tokio. Aprende cómo pedir en un restaurante, las expresiones de
                idols en transmisiones y las normas de respeto asiáticas.
              </p>
              <span className="ac-pillar-tag">Contexto Vivo</span>
            </article>
          </div>
        </section>

        {/* ===================================================================
            6. SPOTLIGHT DESTACADO: HIKARI MUSIC LEARNING STUDIO
           =================================================================== */}
        <section className="ac-music-spotlight ac-reveal" aria-labelledby="music-spotlight-title">
          <div className="ac-music-spotlight-content">
            <span className="ac-music-spotlight-tag">
              🎧 Experiencia Exclusiva · Lyrics Training
            </span>
            <h2 id="music-spotlight-title" className="ac-music-spotlight-title">
              Aprende coreano cantando con tus temas favoritos
            </h2>
            <p className="ac-music-spotlight-desc">
              HIKARI Music Learning combina el video musical oficial en 16:9 con letras sincronizadas línea por línea.
              A medida que avanza la canción, completa los desafíos de vocabulario fonético y gana puntos de experiencia (XP).
            </p>

            <ul className="ac-music-features-list">
              <li>✓ Letras en Hangul + Romanización + Español</li>
              <li>✓ Video musical oficial 16:9 sin cortes</li>
              <li>✓ Desafíos fonéticos y de vocabulario</li>
              <li>✓ Control de velocidad (0.75x, 1x, 1.25x)</li>
            </ul>

            <div style={{ marginTop: "1rem" }}>
              <Link to={`${ACADEMY_BASE}/musica`} className="ac-btn" style={{ background: "#b91c1c" }}>
                ▶ Ir a Music Learning
              </Link>
            </div>
          </div>

          <div className="ac-music-spotlight-card">
            <h4 style={{ margin: "0 0 0.5rem", fontSize: "0.95rem", color: "#e4e4e7", textTransform: "uppercase", letterSpacing: "1px" }}>
              Pistas Disponibles en el Studio
            </h4>

            <Link to={`${ACADEMY_BASE}/musica/bts-2-0`} className="ac-music-track-item">
              <img src={btsCover} alt="BTS 2.0" className="ac-music-track-thumb" />
              <div className="ac-music-track-info">
                <p className="ac-music-track-title">2.0</p>
                <p className="ac-music-track-artist">BTS · Nivel 1 (Superación y ritmo)</p>
              </div>
              <span className="ac-music-play-pill">▶ Practicar</span>
            </Link>

            <Link to={`${ACADEMY_BASE}/musica/jhope-more`} className="ac-music-track-item">
              <img src={btsCover} alt="j-hope MORE" className="ac-music-track-thumb" />
              <div className="ac-music-track-info">
                <p className="ac-music-track-title">MORE</p>
                <p className="ac-music-track-artist">j-hope · Nivel 4 (Hip-Hop y vocabulario)</p>
              </div>
              <span className="ac-music-play-pill">▶ Practicar</span>
            </Link>
          </div>
        </section>

        {/* ===================================================================
            7. LABORATORIO DE EXPRESIONES COTIDIANAS & CULTURA POP
           =================================================================== */}
        <section className="ac-culture-lab ac-reveal" aria-labelledby="culture-lab-title">
          <div className="ac-culture-header">
            <div>
              <span className="ac-eyebrow" style={{ marginBottom: "0.4rem" }}>
                🌸 Píldoras Culturales &amp; Expresiones
              </span>
              <h3 id="culture-lab-title">Expresiones que escucharás en cada K-Drama y Anime</h3>
              <p className="ac-culture-lead">
                Haz clic en el botón de audio para escuchar la pronunciación auténtica de cada expresión y entender
                cuándo usarla en situaciones reales.
              </p>
            </div>
          </div>

          <div className="ac-culture-chips-grid">
            {culturalVocab.map((item) => (
              <div key={item.native} className="ac-vocab-card">
                <div className="ac-vocab-top">
                  <span className="ac-vocab-lang-tag">
                    {item.flag === "KR" ? "🇰🇷 Coreano" : "🇯🇵 Japonés"}
                  </span>
                  <button
                    type="button"
                    className="ac-vocab-audio-btn"
                    onClick={() => handlePronounce(item.native, item.lang)}
                    title={`Escuchar pronunciación de ${item.native}`}
                    aria-label={`Escuchar pronunciación de ${item.native}`}
                  >
                    {playingWord === item.native ? "⏳" : "🔊"}
                  </button>
                </div>

                <p className="ac-vocab-native" lang={item.lang}>{item.native}</p>
                <p className="ac-vocab-roman">{item.roman}</p>
                <p className="ac-vocab-trans"><strong>{item.trans}</strong></p>
                <p className="ac-stat-desc" style={{ fontSize: "0.76rem", marginTop: "auto" }}>
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            8. RUTA EN 4 PASOS PARA APRENDER
           =================================================================== */}
        <section className="ac-steps-section ac-reveal" aria-labelledby="steps-title">
          <h2 id="steps-title" className="ac-section-label">
            Tu Camino al Aprendizaje en 4 Pasos
          </h2>

          <div className="ac-steps-grid">
            <div className="ac-step-card">
              <span className="ac-step-num">01</span>
              <h3 className="ac-step-title">Elige tu Idioma Meta</h3>
              <p className="ac-step-desc">
                Selecciona si deseas enfocarte en coreano o japonés. Ambas rutas tienen sus módulos estructurados desde nivel principiante.
              </p>
            </div>

            <div className="ac-step-card">
              <span className="ac-step-num">02</span>
              <h3 className="ac-step-title">Domina el Alfabeto</h3>
              <p className="ac-step-desc">
                Aprende Hangul o Hiragana en pocos días reconociendo vocales, consonantes y combinaciones silábicas con audio nativo.
              </p>
            </div>

            <div className="ac-step-card">
              <span className="ac-step-num">03</span>
              <h3 className="ac-step-title">Practica con Música y Diálogos</h3>
              <p className="ac-step-desc">
                Entrena tu oído completando retos de letras musicales y diálogos de situaciones reales sin memorización aburrida.
              </p>
            </div>

            <div className="ac-step-card">
              <span className="ac-step-num">04</span>
              <h3 className="ac-step-title">Gana XP y Monitorea tu Rango</h3>
              <p className="ac-step-desc">
                Mantén tu racha diaria de estudio, gana puntos de experiencia y observa cómo se eleva tu nivel en tu panel de progreso.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            9. PREGUNTAS FRECUENTES (FAQ INTERACTIVO)
           =================================================================== */}
        <section className="ac-faq-section ac-reveal" aria-labelledby="faq-title">
          <h2 id="faq-title" className="ac-section-label">
            Preguntas Frecuentes · よくある質問
          </h2>

          <div className="ac-faq-list">
            {faqs.map((f, idx) => (
              <div
                key={f.q}
                className={`ac-faq-item ${openFaq === idx ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  className="ac-faq-btn"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  aria-expanded={openFaq === idx}
                >
                  <span>{f.q}</span>
                  <span className="ac-faq-icon" aria-hidden="true">+</span>
                </button>
                {openFaq === idx && (
                  <p className="ac-faq-answer">{f.a}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            10. BANNER DE CIERRE CON HIKU
           =================================================================== */}
        <section className="ac-cta-banner ac-reveal" aria-label="Comienza hoy tu aprendizaje">
          <div className="ac-cta-content">
            <span className="ac-eyebrow" style={{ marginBottom: "0.5rem" }}>
              <span className="ac-hanko">光</span> Comienza hoy mismo
            </span>
            <h2 className="ac-cta-title">¿Listo para leer tu primer Hangul o Hiragana?</h2>
            <p className="ac-cta-desc">
              Tu aventura de aprendizaje comienza con una sola lección. Elige tu idioma y deja que HIKU te guíe en cada paso.
            </p>
            <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
              <a href="#seleccion-idiomas" className="ac-btn">
                Comenzar con una Lección →
              </a>
              <Link to={`${ACADEMY_BASE}/progreso`} className="ac-btn ac-btn--light">
                Ver Mi Perfil de Estudiante
              </Link>
            </div>
          </div>

          <img
            src={hikImg}
            alt="Mascota HIKU saludando alegremente"
            className="ac-cta-mascot-img"
            loading="lazy"
          />
        </section>
      </main>
    </div>
  );
}