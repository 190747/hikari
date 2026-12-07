import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ACADEMY_BASE } from "./academy/academyConfig";

gsap.registerPlugin(ScrollTrigger);

// =============================================================================
// ACADEMY CALLIGRAPHY SHOWCASE
// Animación de caligrafía japonesa y coreana sincronizada con GSAP ScrollTrigger
// Caracteres:
// 1. 光 (Hikari - Luz) - Orden tradicional: trazo central vertical, punto izq, trazo der, trazo horizontal/curva, curva izq, trazo curvo der.
// 2. 한 (Han - Corea/Grande) - Orden: ㅎ (horizontal sup, horiz inf, círculo), ㅏ (vertical, trazo der), ㄴ (vertical y base).
// =============================================================================

export default function AcademyCalligraphy() {
  const containerRef = useRef(null);
  const stickyRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth <= 768;

    const ctx = gsap.context(() => {
      const strokesHikari = gsap.utils.toArray(".lp-cal-stroke-hikari");
      const strokesHan = gsap.utils.toArray(".lp-cal-stroke-han");

      // Inicializar longitudes de stroke-dasharray para dibujo progresivo
      const initStrokes = (elements) => {
        elements.forEach((el) => {
          const len = typeof el.getTotalLength === "function" ? el.getTotalLength() : 400;
          el.style.strokeDasharray = `${len}`;
          el.style.strokeDashoffset = `${len}`;
        });
      };

      initStrokes(strokesHikari);
      initStrokes(strokesHan);

      if (prefersReducedMotion) {
        // Modo accesible: mostrar trazos completos y elementos sin animación compleja
        [...strokesHikari, ...strokesHan].forEach((el) => {
          el.style.strokeDashoffset = "0";
        });
        gsap.set(".lp-cal-char-wrap", { opacity: 1, scale: 1 });
        gsap.set(".lp-cal-final-content", { opacity: 1, y: 0 });
        return;
      }

      // Timeline vinculada a ScrollTrigger con scrub continuo
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: isMobile ? "+=110%" : "+=140%",
          pin: stickyRef.current,
          scrub: 0.8,
          anticipatePin: 1,
        },
      });

      // 1. Fade in inicial del título y ambientación
      tl.fromTo(
        ".lp-cal-header",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
      );

      // 2. Presentación del carácter 光 (Hikari - Luz / Japonés)
      tl.to(".lp-cal-char-hikari", { opacity: 1, duration: 0.3 }, "+=0.1");

      // Trazos secuenciales de 光 respetando el orden caligráfico
      strokesHikari.forEach((stroke, i) => {
        tl.to(
          stroke,
          {
            strokeDashoffset: 0,
            duration: 0.5,
            ease: "power1.inOut",
          },
          `hikari-stroke-${i}`
        );
      });

      // Pulso suave y resplandor al completar 光
      tl.to(".lp-cal-char-hikari", {
        scale: 1.03,
        duration: 0.4,
        ease: "power2.out",
      });
      tl.to(".lp-cal-tag-jp", {
        opacity: 1,
        y: 0,
        duration: 0.4,
      }, "-=0.2");

      // 3. Transición elegante hacia 한 (Han - Coreano)
      tl.to(
        ".lp-cal-char-hikari",
        {
          opacity: 0.25,
          scale: 0.95,
          filter: "blur(2px)",
          duration: 0.8,
          ease: "power2.inOut",
        },
        "+=0.2"
      );

      tl.to(
        ".lp-cal-char-han",
        {
          opacity: 1,
          duration: 0.3,
        },
        "-=0.6"
      );

      // Trazos secuenciales de 한
      strokesHan.forEach((stroke, i) => {
        tl.to(
          stroke,
          {
            strokeDashoffset: 0,
            duration: 0.55,
            ease: "power1.inOut",
          },
          `han-stroke-${i}`
        );
      });

      // Resplandor al completar 한
      tl.to(".lp-cal-char-han", {
        scale: 1.03,
        duration: 0.4,
        ease: "power2.out",
      });
      tl.to(".lp-cal-tag-kr", {
        opacity: 1,
        y: 0,
        duration: 0.4,
      }, "-=0.2");

      // 4. Armonía final: ambos caracteres brillan sutilmente
      tl.to(
        [".lp-cal-char-hikari", ".lp-cal-char-han"],
        {
          opacity: 0.85,
          filter: "blur(0px)",
          scale: 1,
          duration: 0.6,
          ease: "power2.out",
        },
        "+=0.1"
      );

      // 5. Revelación de la frase final y accesos a Coreano y Japonés
      tl.fromTo(
        ".lp-cal-final-content",
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.2"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="lp-cal-section" ref={containerRef} id="academia">
      <div className="lp-cal-sticky" ref={stickyRef}>
        {/* Fondo con textura sutil y aura de tinta */}
        <div className="lp-cal-aura lp-cal-aura-red" aria-hidden="true" />
        <div className="lp-cal-aura lp-cal-aura-white" aria-hidden="true" />

        {/* Encabezado editorial conservando título y subtítulo */}
        <div className="lp-cal-header">
          <span className="lp-cal-kicker">
            <span className="lp-cal-hanko">光</span>
            HIKARI ACADEMY · 書道と学び
          </span>
          <h2 className="lp-cal-title">Aprende japonés y coreano con lo que amas</h2>
          <p className="lp-cal-subtitle">
            Lecciones basadas en letras de K-pop, openings de anime y diálogos de K-dramas.
          </p>
        </div>

        {/* Lienzo caligráfico interactivo SVG */}
        <div className="lp-cal-canvas-wrap">
          {/* Carácter 1: 光 (Hikari - Luz / Japonés) */}
          <div className="lp-cal-char-wrap lp-cal-char-hikari">
            <svg
              className="lp-cal-svg"
              viewBox="0 0 300 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Carácter kanji 光 (Hikari) trazado con pincel"
            >
              {/* Trazos auténticos de 光:
                  1. Trazo vertical central superior (shu)
                  2. Punto / trazo oblicuo izquierdo (dian)
                  3. Trazo oblicuo derecho descendente (pie/na)
                  4. Trazo horizontal medio que equilibra (heng)
                  5. Trazo curvo descendente hacia la izquierda (pie)
                  6. Trazo curvado hacia la derecha con gancho ascendente (shuwangou) */}
              <path
                className="lp-cal-stroke lp-cal-stroke-hikari lp-cal-stroke-red"
                d="M 150 35 L 150 105"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                className="lp-cal-stroke lp-cal-stroke-hikari lp-cal-stroke-ivory"
                d="M 98 62 C 92 78, 86 96, 76 112"
                strokeWidth="13"
                strokeLinecap="round"
              />
              <path
                className="lp-cal-stroke lp-cal-stroke-hikari lp-cal-stroke-ivory"
                d="M 204 62 C 212 76, 222 92, 230 108"
                strokeWidth="13"
                strokeLinecap="round"
              />
              <path
                className="lp-cal-stroke lp-cal-stroke-hikari lp-cal-stroke-ivory"
                d="M 58 135 C 105 130, 195 128, 246 135"
                strokeWidth="15"
                strokeLinecap="round"
              />
              <path
                className="lp-cal-stroke lp-cal-stroke-hikari lp-cal-stroke-ivory"
                d="M 142 140 C 132 180, 105 230, 52 268"
                strokeWidth="15"
                strokeLinecap="round"
              />
              <path
                className="lp-cal-stroke lp-cal-stroke-hikari lp-cal-stroke-red"
                d="M 160 138 C 165 190, 175 250, 218 254 C 236 256, 248 245, 252 230"
                strokeWidth="16"
                strokeLinecap="round"
              />
            </svg>
            <div className="lp-cal-label lp-cal-tag-jp">
              <span className="lp-cal-label-char">光</span>
              <span className="lp-cal-label-desc">HIKARI · LUZ (日本語)</span>
            </div>
          </div>

          {/* Carácter 2: 한 (Han - Hangul / Coreano) */}
          <div className="lp-cal-char-wrap lp-cal-char-han">
            <svg
              className="lp-cal-svg"
              viewBox="0 0 300 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Carácter coreano 한 (Han) trazado con pincel"
            >
              {/* Trazos auténticos de 한 (ㅎ + ㅏ + ㄴ):
                  ㅎ (consonante hieut):
                  1. Trazo corto superior horizontal (o punto vertical)
                  2. Trazo largo horizontal
                  3. Círculo completo (ieung) trazado en sentido antihorario
                  ㅏ (vocal a):
                  4. Trazo vertical principal largo
                  5. Trazo corto horizontal hacia la derecha
                  ㄴ (consonante final nieun / batchim):
                  6. Trazo descendente en L (vertical y base horizontal) */}
              {/* ㅎ */}
              <path
                className="lp-cal-stroke lp-cal-stroke-han lp-cal-stroke-red"
                d="M 88 42 L 122 42"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                className="lp-cal-stroke lp-cal-stroke-han lp-cal-stroke-ivory"
                d="M 64 68 L 146 68"
                strokeWidth="13"
                strokeLinecap="round"
              />
              <path
                className="lp-cal-stroke lp-cal-stroke-han lp-cal-stroke-ivory"
                d="M 105 92 C 82 92, 68 108, 68 128 C 68 148, 84 164, 105 164 C 126 164, 142 148, 142 128 C 142 108, 128 92, 105 92 Z"
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* ㅏ */}
              <path
                className="lp-cal-stroke lp-cal-stroke-han lp-cal-stroke-ivory"
                d="M 205 38 L 205 182"
                strokeWidth="15"
                strokeLinecap="round"
              />
              <path
                className="lp-cal-stroke lp-cal-stroke-han lp-cal-stroke-red"
                d="M 205 105 L 246 105"
                strokeWidth="13"
                strokeLinecap="round"
              />
              {/* ㄴ (batchim inferior que sostiene el bloque silábico) */}
              <path
                className="lp-cal-stroke lp-cal-stroke-han lp-cal-stroke-ivory"
                d="M 92 198 L 92 248 C 92 254, 100 256, 114 256 L 235 256"
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="lp-cal-label lp-cal-tag-kr">
              <span className="lp-cal-label-char">한</span>
              <span className="lp-cal-label-desc">HANGUL · COREA (한국어)</span>
            </div>
          </div>
        </div>

        {/* Mensaje de cierre y accesos discretos a la Academia */}
        <div className="lp-cal-final-content">
          <p className="lp-cal-quote">
            Cada trazo cuenta una historia. Domina el idioma a través de la música, el arte y la cultura.
          </p>
          <div className="lp-cal-actions">
            <Link to={`${ACADEMY_BASE}/coreano`} className="lp-cal-btn lp-cal-btn-red">
              <span className="lp-cal-btn-lang">한국어</span> Aprender coreano &rarr;
            </Link>
            <Link to={`${ACADEMY_BASE}/japones`} className="lp-cal-btn lp-cal-btn-ghost">
              <span className="lp-cal-btn-lang">日本語</span> Aprender japonés &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

