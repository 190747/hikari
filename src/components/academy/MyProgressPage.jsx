import { useState, useEffect, useMemo, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { obtenerTodosLosProgresos, suscribirProgresoCursos } from "../../services/progressService";
import { obtenerTotalXPUsuario } from "../../services/musicProgressService";
import { ACADEMY_BASE } from "./academyConfig";
import AcademyHeader from "./AcademyHeader";
import useAcademyMotion, { usePageTitle } from "./useAcademyMotion";
import "./Academy.css";
import "./MyProgress.css";

/**
 * Pantalla "Mi Progreso" (Fase 4 de HIKARI Academy)
 * Permite visualizar el avance global, cursos iniciados, lecciones completadas vs pendientes,
 * última lección estudiada con fecha y acceso directo para continuar aprendiendo.
 */
const REWARD_TIERS = [
  {
    id: "tier-150",
    xpRequired: 150,
    discountPercent: 10,
    code: "HIKARI10",
    levelLabel: "Nivel I",
    title: "Bronce Académico",
    desc: "10% de descuento en toda la tienda oficial HIKARI"
  },
  {
    id: "tier-300",
    xpRequired: 300,
    discountPercent: 15,
    code: "HIKARI15",
    levelLabel: "Nivel II",
    title: "Plata Académica",
    desc: "15% de descuento en ropa, K-Pop, anime y dulces"
  },
  {
    id: "tier-500",
    xpRequired: 500,
    discountPercent: 25,
    code: "HIKARI25",
    levelLabel: "Nivel III",
    title: "Oro Maestro",
    desc: "25% de descuento máximo por dominio del idioma"
  }
];

export default function MyProgressPage() {
  const rootRef = useRef(null);
  const navigate = useNavigate();
  const { currentUser, userProfile } = useAuth();
  const { applyCoupon } = useCart();
  const [coursesProgress, setCoursesProgress] = useState([]);
  const [musicXP, setMusicXP] = useState(0);
  const [loading, setLoading] = useState(() => Boolean(currentUser?.uid));
  const [selectedLanguage, setSelectedLanguage] = useState("todos"); // "todos" | "coreano" | "japones"
  const [couponNotice, setCouponNotice] = useState(null);

  usePageTitle("Mi Progreso de Aprendizaje | HIKARI Academy");
  useAcademyMotion(rootRef);

  const studentName = userProfile?.nombre?.split(" ")[0] || "Estudiante";

  // Carga inicial y suscripción en tiempo real a Firestore
  useEffect(() => {
    let isMounted = true;
    if (!currentUser?.uid) {
      return;
    }

    // Carga inicial completa (con subcolección de actividades) + XP musical
    Promise.all([
      obtenerTodosLosProgresos(currentUser.uid),
      obtenerTotalXPUsuario(currentUser.uid).catch(() => 0)
    ])
      .then(([data, mXP]) => {
        if (isMounted) {
          setCoursesProgress(data);
          setMusicXP(Number(mXP) || 0);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Error al cargar progreso del estudiante:", err);
        if (isMounted) setLoading(false);
      });

    // Suscripción reactiva para reflejar cambios instantáneos
    const unsubscribe = suscribirProgresoCursos(
      currentUser.uid,
      (cursosActualizados) => {
        if (!isMounted) return;
        setCoursesProgress((prev) => {
          return cursosActualizados.map((c) => {
            const anterior = prev.find((p) => p.id === c.id || p.cursoId === c.cursoId);
            return {
              ...c,
              actividades: c.actividades?.length ? c.actividades : (anterior?.actividades || [])
            };
          });
        });
      },
      (err) => {
        // Warning no bloqueante si Firestore rechaza por permisos en la nube
        console.warn("[HIKARI Realtime Subscription]: Conectado a modo local resiliente mientras se configuran las reglas de Firestore en consola.", err?.message || err);
      }
    );

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [currentUser?.uid]);

  // Cursos estructurados del sistema combinados con la persistencia en Firestore
  const allCoursesData = useMemo(() => {
    const list = [
      {
        cursoId: "crs-kr-01",
        idioma: "coreano",
        nombreIdioma: "Coreano",
        accent: "kr",
        nativeScript: "한국어",
        titulo: "Coreano desde cero: Hangul y Vocales Básicas",
        descripcion: "Domina el alfabeto coreano y reconoce sonidos esenciales con nemotecnias.",
        totalLecciones: 3,
        leccionPilotoId: "primeros-pasos-hangul",
        leccionPilotoTitulo: "Primeros pasos con el Hangul",
        rutaIdioma: `${ACADEMY_BASE}/coreano`,
        rutaLeccion: `${ACADEMY_BASE}/coreano/leccion/primeros-pasos-hangul`,
      },
      {
        cursoId: "crs-jp-01",
        idioma: "japones",
        nombreIdioma: "Japonés",
        accent: "jp",
        nativeScript: "日本語",
        titulo: "Japonés desde cero: Hiragana y Vocales Básicas",
        descripcion: "Aprende los trazos curvos del primer silabario japonés y sus cinco vocales.",
        totalLecciones: 3,
        leccionPilotoId: "primeros-pasos-hiragana",
        leccionPilotoTitulo: "Primeros pasos con Hiragana",
        rutaIdioma: `${ACADEMY_BASE}/japones`,
        rutaLeccion: `${ACADEMY_BASE}/japones/leccion/primeros-pasos-hiragana`,
      }
    ];

    return list.map((cursoBase) => {
      const saved = coursesProgress.find(
        (p) => p.cursoId === cursoBase.cursoId || p.idioma === cursoBase.idioma
      );

      const leccionesCompletadas = saved?.leccionesCompletadas || 0;
      const total = cursoBase.totalLecciones;
      const leccionesPendientes = Math.max(0, total - leccionesCompletadas);
      const porcentajeAvance = saved?.porcentajeAvance !== undefined 
        ? saved.porcentajeAvance 
        : (leccionesCompletadas > 0 ? Math.min(100, Math.round((leccionesCompletadas / total) * 100)) : 0);

      const estado = saved?.estado || (leccionesCompletadas > 0 ? "en_progreso" : "no_iniciado");

      return {
        ...cursoBase,
        savedData: saved,
        leccionesCompletadas,
        leccionesPendientes,
        porcentajeAvance,
        estado,
        ultimaActividad: saved?.ultimaActividad || null,
        ultimaLeccionId: saved?.ultimaLeccionId || cursoBase.leccionPilotoId,
        ultimaLeccionTitulo: saved?.ultimaLeccionTitulo || cursoBase.leccionPilotoTitulo,
        actividades: saved?.actividades || []
      };
    });
  }, [coursesProgress]);

  // Cursos filtrados según la selección del usuario
  const filteredCourses = useMemo(() => {
    if (selectedLanguage === "todos") return allCoursesData;
    return allCoursesData.filter((c) => c.idioma === selectedLanguage);
  }, [allCoursesData, selectedLanguage]);

  // Estadísticas globales consolidadas
  const globalStats = useMemo(() => {
    const cursosIniciados = allCoursesData.filter((c) => c.estado !== "no_iniciado").length;
    const leccionesCompletadas = allCoursesData.reduce((acc, c) => acc + c.leccionesCompletadas, 0);
    const totalLecciones = allCoursesData.reduce((acc, c) => acc + c.totalLecciones, 0);
    const leccionesPendientes = Math.max(0, totalLecciones - leccionesCompletadas);
    const promedioAvance = totalLecciones > 0 
      ? Math.round((leccionesCompletadas / totalLecciones) * 100) 
      : 0;

    // Buscar la última actividad más reciente en todos los cursos
    let ultimaActividadGlobal = null;
    let cursoUltimaActividad = null;

    allCoursesData.forEach((c) => {
      if (c.ultimaActividad) {
        const fecha = c.ultimaActividad.toDate ? c.ultimaActividad.toDate() : new Date(c.ultimaActividad);
        if (!ultimaActividadGlobal || fecha > ultimaActividadGlobal) {
          ultimaActividadGlobal = fecha;
          cursoUltimaActividad = c;
        }
      }
    });

    return {
      cursosIniciados,
      leccionesCompletadas,
      leccionesPendientes,
      promedioAvance,
      ultimaActividadGlobal,
      cursoUltimaActividad
    };
  }, [allCoursesData]);

  // Cálculo consolidado de Bonificación XP (Lecciones + Academia de Música) y Niveles de Descuento
  const xpStats = useMemo(() => {
    let lessonXP = 0;

    allCoursesData.forEach((curso) => {
      const completedActs = (curso.actividades || []).filter((a) => a.estado === "completado");
      if (completedActs.length > 0) {
        completedActs.forEach((act) => {
          const aciertos = act.aciertos !== undefined
            ? act.aciertos
            : Math.round(((act.puntuacion || 0) / 100) * (act.totalPreguntas || 4));
          const precisionBonus = (act.puntuacion || 0) === 100 ? 35 : (act.puntuacion || 0) >= 75 ? 15 : 0;
          lessonXP += 50 + aciertos * 15 + precisionBonus;
        });
      } else if (curso.leccionesCompletadas > 0) {
        lessonXP += curso.leccionesCompletadas * 100;
      }
    });

    const totalXP = lessonXP + musicXP;
    const nextTier = REWARD_TIERS.find((t) => totalXP < t.xpRequired) || null;
    const maxTarget = nextTier ? nextTier.xpRequired : REWARD_TIERS[REWARD_TIERS.length - 1].xpRequired;
    const progressPct = Math.min(100, Math.round((totalXP / maxTarget) * 100));

    return {
      lessonXP,
      musicXP,
      totalXP,
      nextTier,
      progressPct
    };
  }, [allCoursesData, musicXP]);

  const handleUseRewardInStore = (tier) => {
    const res = applyCoupon(tier.code);
    setCouponNotice(res.message);
    setTimeout(() => {
      navigate("/tienda");
    }, 900);
  };

  // Formateador de fecha amigable
  const formatearFecha = (ts) => {
    if (!ts) return "Aún sin actividad";
    try {
      const fecha = ts.toDate ? ts.toDate() : new Date(ts);
      return fecha.toLocaleDateString("es-ES", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return "Recientemente";
    }
  };

  return (
    <div className="academy" ref={rootRef}>
      <AcademyHeader
        crumbs={[
          { label: "Academia", to: ACADEMY_BASE },
          { label: "Mi Progreso" }
        ]}
      />

      <main className="ac-main" id="progress-main-content">
        {/* Banner de Bienvenida y Resumen */}
        <section className="ac-progress-hero ac-reveal" aria-labelledby="progreso-hero-title">
          <div className="ac-progress-hero-copy">
            <p className="ac-eyebrow">
              <span className="ac-hanko" aria-hidden="true">光</span>
              <span>HIKARI Cloud Sync · Seguimiento en tiempo real</span>
            </p>
            <h1 id="progreso-hero-title">
              Mi Progreso, <em>{studentName}</em>
            </h1>
            <p className="ac-lead">
              Monitorea tus lecciones terminadas, precisión en los ejercicios y avances en coreano y japonés.
              Tu progreso se guarda automáticamente en la nube de HIKARI.
            </p>

            {/* Selector de Idioma */}
            <div className="ac-lang-filter-bar" role="tablist" aria-label="Filtrar por idioma">
              <button
                type="button"
                role="tab"
                aria-selected={selectedLanguage === "todos"}
                className={`ac-filter-tab ${selectedLanguage === "todos" ? "is-active" : ""}`}
                onClick={() => setSelectedLanguage("todos")}
              >
                Todos los idiomas
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedLanguage === "coreano"}
                className={`ac-filter-tab ${selectedLanguage === "coreano" ? "is-active" : ""}`}
                onClick={() => setSelectedLanguage("coreano")}
              >
                Coreano (한국어)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedLanguage === "japones"}
                className={`ac-filter-tab ${selectedLanguage === "japones" ? "is-active" : ""}`}
                onClick={() => setSelectedLanguage("japones")}
              >
                Japonés (日本語)
              </button>
            </div>
          </div>

          <div className="ac-progress-summary-card">
            <div className="ac-summary-radial">
              <span className="ac-summary-percent">{globalStats.promedioAvance}%</span>
              <span className="ac-summary-sub">Avance total</span>
            </div>
            <div className="ac-summary-details">
              <div>
                <strong>{globalStats.leccionesCompletadas}</strong>
                <span>Completadas</span>
              </div>
              <div>
                <strong>{globalStats.leccionesPendientes}</strong>
                <span>Pendientes</span>
              </div>
              <div>
                <strong>{globalStats.cursosIniciados}</strong>
                <span>Cursos activos</span>
              </div>
            </div>
          </div>
        </section>

        {/* Indicador de carga de Firestore */}
        {loading && (
          <div className="ac-progress-loading" style={{ textAlign: "center", padding: "2.5rem 1rem" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                border: "3px solid #e0d7cd",
                borderTopColor: "var(--ac-vermilion)",
                borderRadius: "50%",
                margin: "0 auto 1rem",
                animation: "hikariSpin 0.8s linear infinite"
              }}
            />
            <p style={{ color: "var(--ac-taupe)", fontWeight: 600 }}>
              Sincronizando tus progresos con Firestore...
            </p>
          </div>
        )}

        {/* Tarjetas KPI Superiores */}
        {!loading && (
          <section className="ac-kpi-grid ac-reveal" aria-label="Métricas de rendimiento">
            <div className="ac-kpi-card">
              <span className="ac-kpi-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
              </span>
              <div className="ac-kpi-info">
                <span className="ac-kpi-val">{globalStats.cursosIniciados} / 2</span>
                <span className="ac-kpi-lbl">Cursos Iniciados</span>
              </div>
            </div>

            <div className="ac-kpi-card">
              <span className="ac-kpi-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <div className="ac-kpi-info">
                <span className="ac-kpi-val">{globalStats.leccionesCompletadas}</span>
                <span className="ac-kpi-lbl">Lecciones Completadas</span>
              </div>
            </div>

            <div className="ac-kpi-card">
              <span className="ac-kpi-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </span>
              <div className="ac-kpi-info">
                <span className="ac-kpi-val">{globalStats.leccionesPendientes}</span>
                <span className="ac-kpi-lbl">Lecciones Pendientes</span>
              </div>
            </div>

            <div className="ac-kpi-card">
              <span className="ac-kpi-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10" />
                  <line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
              </span>
              <div className="ac-kpi-info">
                <span className="ac-kpi-val">{globalStats.promedioAvance}%</span>
                <span className="ac-kpi-lbl">Porcentaje de Avance</span>
              </div>
            </div>
          </section>
        )}

        {/* Tarjeta Exclusiva de Bonificación XP y Canje por Descuentos en Tienda */}
        {!loading && (
          <section className="ac-bonus-hub ac-reveal" aria-labelledby="bonus-hub-title">
            <div className="ac-bonus-hub-head">
              <div>
                <span className="ac-bonus-hub-kicker">SISTEMA DE BONIFICACIÓN HIKARI</span>
                <h2 id="bonus-hub-title">Bonificación XP y Descuentos en Tienda</h2>
                <p className="ac-bonus-hub-desc">
                  Acumula puntos XP al completar lecciones de idioma y responder desafíos en <strong>Music Learning</strong>. Canjea tus metas por cupones válidos en la tienda oficial.
                </p>
              </div>
              <div className="ac-bonus-xp-wallet">
                <span className="ac-wallet-lbl">BONIFICACIÓN ACUMULADA</span>
                <strong className="ac-wallet-val">{xpStats.totalXP} XP</strong>
                <div className="ac-wallet-splits">
                  <span>Lecciones: +{xpStats.lessonXP} XP</span>
                  <span>·</span>
                  <span>Music Learning: +{xpStats.musicXP} XP</span>
                </div>
              </div>
            </div>

            {/* Barra de meta hacia el próximo descuento */}
            <div className="ac-bonus-goal-bar-wrap">
              <div className="ac-bonus-goal-label">
                {xpStats.nextTier ? (
                  <span>
                    Faltan <strong>{xpStats.nextTier.xpRequired - xpStats.totalXP} XP</strong> para desbloquear el{" "}
                    <strong>{xpStats.nextTier.discountPercent}% de descuento</strong> ({xpStats.nextTier.code})
                  </span>
                ) : (
                  <span><strong>Todos los niveles de descuento en tienda han sido desbloqueados.</strong></span>
                )}
                <span>{xpStats.totalXP} / {xpStats.nextTier ? xpStats.nextTier.xpRequired : 500} XP</span>
              </div>
              <div className="ac-bonus-goal-track">
                <div className="ac-bonus-goal-fill" style={{ width: `${xpStats.progressPct}%` }} />
              </div>
            </div>

            {couponNotice && (
              <div className="ac-bonus-toast">
                {couponNotice} Redirigiendo a la tienda...
              </div>
            )}

            {/* Niveles de Descuento */}
            <div className="ac-reward-tiers-grid">
              {REWARD_TIERS.map((tier) => {
                const isUnlocked = xpStats.totalXP >= tier.xpRequired;
                const missingXP = Math.max(0, tier.xpRequired - xpStats.totalXP);

                return (
                  <article key={tier.id} className={`ac-reward-tier-card ${isUnlocked ? "is-unlocked" : "is-locked"}`}>
                    <div className="ac-tier-top">
                      <span className="ac-tier-level-badge">{tier.levelLabel}</span>
                      <span className="ac-tier-xp-req">{tier.xpRequired} XP</span>
                    </div>
                    <div className="ac-tier-discount">{tier.discountPercent}% OFF</div>
                    <h3 className="ac-tier-title">{tier.title}</h3>
                    <p className="ac-tier-desc">{tier.desc}</p>

                    <div className="ac-tier-footer">
                      {isUnlocked ? (
                        <>
                          <div className="ac-tier-code-box">
                            <span>Código de cupón:</span>
                            <code>{tier.code}</code>
                          </div>
                          <button
                            type="button"
                            className="ac-tier-use-btn"
                            onClick={() => handleUseRewardInStore(tier)}
                          >
                            Aplicar en Tienda
                          </button>
                        </>
                      ) : (
                        <div className="ac-tier-locked-pill">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                          </svg>
                          <span>Faltan <strong>{missingXP} XP</strong></span>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Cursos Detallados */}
        {!loading && (
          <section className="ac-courses-progress-section ac-reveal" aria-labelledby="cursos-list-title">
            <h2 id="cursos-list-title" className="ac-section-label" style={{ marginBottom: "1.25rem" }}>
              Cursos y lecciones en seguimiento
            </h2>

            <div className="ac-courses-progress-grid">
              {filteredCourses.map((curso) => {
                const isCompleted = curso.estado === "completado";
                const isInProgress = curso.estado === "en_progreso";
                const isNoStarted = curso.estado === "no_iniciado";

                return (
                  <article
                    key={curso.cursoId}
                    className={`ac-course-progress-card ac-course-progress-card--${curso.accent}`}
                  >
                    <div className="ac-cpc-header">
                      <div className="ac-cpc-badges">
                        <span className="ac-badge">{curso.nombreIdioma}</span>
                        <span className="ac-badge ac-badge--ghost">{curso.nativeScript}</span>
                        <span
                          className={`ac-status-pill ac-status-pill--${curso.estado}`}
                          aria-label={`Estado: ${curso.estado}`}
                        >
                          {isCompleted && "✓ Completado"}
                          {isInProgress && "● En progreso"}
                          {isNoStarted && "○ Sin iniciar"}
                        </span>
                      </div>
                      <span className="ac-cpc-percent">{curso.porcentajeAvance}%</span>
                    </div>

                    <h3 className="ac-cpc-title">{curso.titulo}</h3>
                    <p className="ac-cpc-desc">{curso.descripcion}</p>

                    {/* Barra de Progreso */}
                    <div className="ac-cpc-progress-track" role="progressbar" aria-valuenow={curso.porcentajeAvance} aria-valuemin={0} aria-valuemax={100}>
                      <div
                        className="ac-cpc-progress-fill"
                        style={{ width: `${curso.porcentajeAvance}%` }}
                      />
                    </div>

                    {/* Estadísticas de Lecciones */}
                    <div className="ac-cpc-metrics">
                      <div>
                        <strong>{curso.leccionesCompletadas}</strong>
                        <span>Completadas</span>
                      </div>
                      <div>
                        <strong>{curso.leccionesPendientes}</strong>
                        <span>Pendientes</span>
                      </div>
                      <div>
                        <strong>{curso.totalLecciones}</strong>
                        <span>Total lecciones</span>
                      </div>
                    </div>

                    {/* Información de Última Actividad */}
                    <div className="ac-cpc-footer-meta">
                      <span className="ac-cpc-meta-label">Última lección estudiada:</span>
                      <strong className="ac-cpc-meta-lesson">
                        {curso.ultimaLeccionTitulo || curso.leccionPilotoTitulo}
                      </strong>
                      <span className="ac-cpc-meta-date">
                        Actualizado: {formatearFecha(curso.ultimaActividad)}
                      </span>
                    </div>

                    {/* Botones de Acción */}
                    <div className="ac-cpc-actions">
                      <Link
                        to={curso.rutaLeccion}
                        className="ac-btn"
                        id={`btn-continue-${curso.idioma}`}
                        aria-label={`Continuar aprendiendo ${curso.titulo}`}
                      >
                        {isCompleted ? "Repasar lección" : "Continuar aprendiendo"} <span aria-hidden="true">→</span>
                      </Link>

                      <Link
                        to={curso.rutaIdioma}
                        className="ac-nav-btn"
                        aria-label={`Ver temario completo de ${curso.nombreIdioma}`}
                      >
                        Ver temario
                      </Link>
                    </div>

                    {/* Historial de Actividades del Curso */}
                    {curso.actividades && curso.actividades.length > 0 && (
                      <div className="ac-cpc-activities-list">
                        <h4>Registro de actividades realizadas:</h4>
                        <ul>
                          {curso.actividades.map((act) => (
                            <li key={act.id || act.leccionId}>
                              <div className="ac-act-info">
                                <span className="ac-act-name">
                                  {act.leccionId === "primeros-pasos-hangul"
                                    ? "Lección 1: Primeros pasos con el Hangul"
                                    : act.leccionId === "primeros-pasos-hiragana"
                                    ? "Lección 1: Primeros pasos con Hiragana"
                                    : act.leccionId}
                                </span>
                                <span className="ac-act-date">
                                  {formatearFecha(act.fechaFinalizacion || act.ultimaActualizacion)}
                                </span>
                              </div>
                              <div className="ac-act-score">
                                <span className="ac-score-tag">
                                  {act.puntuacion}% aciertos
                                </span>
                                <span className="ac-tries-tag">
                                  {act.intentos || 1} {act.intentos === 1 ? "intento" : "intentos"}
                                </span>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Acceso rápido a volver al portal */}
        <section className="ac-progress-back-section ac-reveal" style={{ textAlign: "center", marginTop: "3rem" }}>
          <Link to={ACADEMY_BASE} className="ac-nav-btn">
            ← Volver a Selección de Idiomas
          </Link>
        </section>
      </main>
    </div>
  );
}
