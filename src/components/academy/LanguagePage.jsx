import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { obtenerProgresoCurso } from "../../services/progressService";
import AcademyHeader from "./AcademyHeader";
import UnitsSection from "./UnitsSection";
import ProgressPanel from "./ProgressPanel";
import useAcademyMotion, { usePageTitle } from "./useAcademyMotion";
import { ACADEMY_BASE } from "./academyConfig";
import HangulPracticeLab from "./HangulPracticeLab";
import "./Academy.css";

/**
 * Plantilla de página de idioma conectada a Firestore (Fase 4).
 * Carga el progreso real del estudiante y lo proyecta en el panel de avance y unidades.
 */
export default function LanguagePage({ language }) {
  const rootRef = useRef(null);
  const { currentUser } = useAuth();
  const [langProgress, setLangProgress] = useState({ percent: 0, lessons: 0, activities: 0, streak: 0 });
  const [lessonProgressMap, setLessonProgressMap] = useState({});

  usePageTitle(`${language.name} | HIKARI Academy`);
  useAcademyMotion(rootRef);

  useEffect(() => {
    let isMounted = true;
    if (!currentUser?.uid) return;

    const cursoId = language.slug === "coreano" ? "crs-kr-01" : "crs-jp-01";
    obtenerProgresoCurso(currentUser.uid, cursoId)
      .then((data) => {
        if (!isMounted) return;
        if (data) {
          setLangProgress({
            percent: data.porcentajeAvance || 0,
            lessons: data.leccionesCompletadas || 0,
            activities: (data.actividades || []).length,
            streak: (data.leccionesCompletadas || 0) > 0 ? 1 : 0
          });

          const map = {};
          (data.actividades || []).forEach((act) => {
            map[act.leccionId] = act;
          });
          setLessonProgressMap(map);
        }
      })
      .catch((err) => console.error("Error al cargar progreso del idioma:", err));

    return () => { isMounted = false; };
  }, [currentUser?.uid, language.slug]);

  return (
    <div className="academy" ref={rootRef}>
      <AcademyHeader
        crumbs={[
          { label: "Academia", to: ACADEMY_BASE },
          { label: language.name },
        ]}
      />

      <main className="ac-main" id="academy-main">
        <section className={`ac-lang-hero ac-lang-hero--${language.accent} ac-reveal`} aria-labelledby="language-title">
          <div className="ac-lang-hero-copy">
            <p className="ac-eyebrow">
              <span className="ac-badge">{language.script}</span>
              <span className="ac-badge ac-badge--ghost">{language.interest}</span>
            </p>
            <h1 id="language-title">
              Aprende <em lang={language.lang}>{language.native}</em>
            </h1>
            <p className="ac-lead">{language.intro}</p>
            <Link to={ACADEMY_BASE} className="ac-btn ac-btn--light">
              ← Elegir otro idioma
            </Link>
          </div>
          <div className="ac-lang-hero-art" aria-hidden="true">
            <span className="ac-hero-glyph ac-float" lang={language.lang}>{language.glyph}</span>
            {language.floating.map((g, i) => (
              <span key={i} className={`ac-mini ac-mini-${i} ac-float`} lang={language.lang}>{g}</span>
            ))}
          </div>
        </section>

        <div className="ac-lang-layout">
          <UnitsSection language={language} lessonProgressMap={lessonProgressMap} />
          <ProgressPanel language={language} progress={langProgress} />
        </div>

        {language.slug === "coreano" && <HangulPracticeLab />}
      </main>
    </div>
  );
}
