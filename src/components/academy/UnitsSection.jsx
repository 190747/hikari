import { Link } from "react-router-dom";
import { ACADEMY_BASE } from "./academyConfig";

/**
 * Sección de Unidades y Lecciones de HIKARI Academy.
 * Muestra las lecciones interactivas disponibles y las próximas unidades bloqueadas.
 */
export default function UnitsSection({
  language,
  units = language.firstUnits,
  lessonProgressMap = {}
}) {
  return (
    <section className="ac-panel ac-reveal" aria-labelledby={`units-${language.slug}`} data-slot="units">
      <div className="ac-panel-head">
        <h2 id={`units-${language.slug}`}>Ruta de aprendizaje</h2>
        <span className="ac-badge">Fase 4: Seguimiento</span>
      </div>
      <p className="ac-panel-note">
        Explora las unidades interactivas de {language.name}. Comienza con tu lección piloto:
      </p>

      <ol className="ac-units">
        {units.map((u) => {
          const isAvailable = u.status === "available" && u.lesson;

          if (isAvailable) {
            const lessonUrl = `${ACADEMY_BASE}/${language.slug}/leccion/${u.lesson.id}`;
            const prog = lessonProgressMap[u.lesson.id];
            const isCompleted = prog?.estado === "completado";
            const isInProgress = prog?.estado === "en_progreso";

            return (
              <li key={u.code} className="ac-unit is-active">
                <div className="ac-unit-top">
                  <span className="ac-unit-code" aria-hidden="true">{u.code}</span>
                  <div className="ac-unit-text">
                    {isCompleted ? (
                      <span
                        className="ac-badge"
                        style={{
                          background: "#2e7d32",
                          color: "#fff",
                          fontSize: "0.68rem",
                          padding: "0.2rem 0.6rem"
                        }}
                      >
                        ✓ Completada ({prog.puntuacion}%)
                      </span>
                    ) : isInProgress ? (
                      <span
                        className="ac-badge"
                        style={{
                          background: "var(--ac-red)",
                          color: "#fff",
                          fontSize: "0.68rem",
                          padding: "0.2rem 0.6rem"
                        }}
                      >
                        ● En progreso
                      </span>
                    ) : (
                      <span className="ac-badge" style={{ fontSize: "0.68rem", padding: "0.2rem 0.6rem" }}>
                        Disponible
                      </span>
                    )}
                    <h3 style={{ marginTop: "0.2rem" }}>{u.title}</h3>
                    <p lang={language.lang}>{u.topic}</p>
                  </div>
                </div>

                <div className="ac-unit-lesson-box">
                  <div>
                    <strong style={{ fontSize: "0.95rem", display: "block" }}>
                      📖 Lección {Number(u.code)}: {u.lesson.title}
                    </strong>
                    <span style={{ fontSize: "0.82rem", color: "#6c584c" }}>
                      ⏱ {u.lesson.duration} · {u.lesson.objective}
                    </span>
                  </div>
                  <Link
                    to={lessonUrl}
                    className="ac-btn ac-btn--sm"
                    id={`btn-start-${language.slug}-pilot`}
                    aria-label={`${isCompleted ? "Repasar" : "Comenzar"} lección: ${u.lesson.title}`}
                  >
                    {isCompleted ? "Repasar lección ↺" : isInProgress ? "Continuar lección →" : "Comenzar lección →"}
                  </Link>
                </div>
              </li>
            );
          }

          return (
            <li key={u.code} className="ac-unit is-locked">
              <span className="ac-unit-code" aria-hidden="true">{u.code}</span>
              <div className="ac-unit-text">
                <h3>{u.title}</h3>
                <p lang={language.lang}>{u.topic}</p>
              </div>
              <span className="ac-lock">Próximamente</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
