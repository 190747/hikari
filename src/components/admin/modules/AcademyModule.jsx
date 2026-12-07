import { useState, useMemo } from "react";

export default function AcademyModule({
  currentSubmenu,
  cursos,
  actividadesCanciones,
  usuarios = [],
  onGuardarCurso,
  onEliminarCurso,
  onGuardarActividad,
  onShowToast
}) {
  const [filterIdioma, setFilterIdioma] = useState("todos"); // 'Japonés' | 'Coreano' | 'todos'
  const [searchTerm, setSearchTerm] = useState("");

  // Modal para Curso (Crear / Editar)
  const [modalCurso, setModalCurso] = useState({ abierto: false, curso: null });
  const [cursoForm, setCursoForm] = useState({
    titulo: "",
    idioma: "Japonés",
    nivel: "Básico N5",
    unidades: 6,
    lecciones: 24,
    descripcion: "",
    estado: "publicado"
  });

  // Modal para Actividad Musical K-Pop / Anime
  const [modalActividad, setModalActividad] = useState({ abierto: false, act: null });
  const [actForm, setActForm] = useState({
    cancion: "",
    artista: "",
    tipo: "K-pop",
    idioma: "Coreano",
    temaGramatical: "",
    activo: true
  });

  // Modal para eliminar curso
  const [modalEliminar, setModalEliminar] = useState({ abierto: false, curso: null });

  // Filtrado de cursos
  const cursosFiltrados = useMemo(() => {
    return cursos.filter((c) => {
      if (filterIdioma !== "todos" && c.idioma !== filterIdioma) return false;
      if (searchTerm.trim()) {
        const s = searchTerm.toLowerCase();
        return (c.titulo || "").toLowerCase().includes(s) || (c.nivel || "").toLowerCase().includes(s);
      }
      return true;
    });
  }, [cursos, filterIdioma, searchTerm]);

  const abrirCrearCurso = () => {
    setCursoForm({
      titulo: "",
      idioma: "Japonés",
      nivel: "Básico N5",
      unidades: 8,
      lecciones: 32,
      descripcion: "",
      estado: "publicado"
    });
    setModalCurso({ abierto: true, curso: null });
  };

  const abrirEditarCurso = (c) => {
    setCursoForm({ ...c });
    setModalCurso({ abierto: true, curso: c });
  };

  const handleSubmitCurso = (e) => {
    e.preventDefault();
    if (!cursoForm.titulo.trim()) {
      onShowToast("El título del curso es requerido", "error");
      return;
    }
    onGuardarCurso(cursoForm);
    onShowToast(modalCurso.curso ? "Curso actualizado" : "Nuevo curso publicado");
    setModalCurso({ abierto: false, curso: null });
  };

  const confirmarEliminarCurso = () => {
    if (!modalEliminar.curso) return;
    onEliminarCurso(modalEliminar.curso.id);
    onShowToast(`Curso ${modalEliminar.curso.titulo} eliminado`);
    setModalEliminar({ abierto: false, curso: null });
  };

  const abrirCrearActividad = () => {
    setActForm({
      cancion: "",
      artista: "",
      tipo: "K-pop",
      idioma: "Coreano",
      temaGramatical: "",
      activo: true
    });
    setModalActividad({ abierto: true, act: null });
  };

  const handleSubmitActividad = (e) => {
    e.preventDefault();
    if (!actForm.cancion.trim()) {
      onShowToast("El título de la canción es requerido", "error");
      return;
    }
    onGuardarActividad(actForm);
    onShowToast("Actividad musical guardada exitosamente");
    setModalActividad({ abierto: false, act: null });
  };

  return (
    <div className="module-container">
      {/* Header del Módulo */}
      <div className="module-header-flex">
        <div>
          <h2>
            Academia HIKARI (光 アカデミー)
            <span className="hanko-stamp">学問 研修</span>
          </h2>
          <p>
            Cursos estructurados de Japonés y Coreano, niveles, actividades con música de K-Pop y Anime, y progreso estudiantil.
          </p>
        </div>

        <button
          type="button"
          className="admin-btn-primary"
          onClick={abrirCrearCurso}
        >
          Crear Curso
        </button>
      </div>

      {/* SUBVISTA 1: CURSOS JAPONÉS Y COREANO */}
      {(currentSubmenu === "academia-cursos" || !currentSubmenu) && (
        <div className="submodule-view">
          {/* Barra de Filtros */}
          <div className="admin-filter-toolbar">
            <div className="search-box-wrapper">
              <span className="search-label">Buscar:</span>
              <input
                type="text"
                placeholder="Título de curso, nivel (JLPT N5-N1, TOPIK I-II)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="admin-search-input"
              />
            </div>

            <div className="filter-controls-group">
              <select
                value={filterIdioma}
                onChange={(e) => setFilterIdioma(e.target.value)}
                className="admin-select"
              >
                <option value="todos">Todos los Idiomas</option>
                <option value="Japonés">Japonés (日本語)</option>
                <option value="Coreano">Coreano (한국어)</option>
              </select>

              <span className="filter-count-badge">
                {cursosFiltrados.length} cursos activos
              </span>
            </div>
          </div>

          {/* Tabla de Cursos */}
          <div className="admin-table-container">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Curso</th>
                    <th>Idioma</th>
                    <th>Nivel</th>
                    <th>Contenido</th>
                    <th>Estudiantes</th>
                    <th>Calificación</th>
                    <th>Estado</th>
                    <th style={{ textAlign: "right" }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {cursosFiltrados.map((c) => (
                    <tr key={c.id}>
                      <td>
                        <strong style={{ color: "#1a1615", fontSize: "0.88rem" }}>{c.titulo}</strong>
                        <div style={{ fontSize: "0.74rem", color: "#6d5e53" }}>{c.descripcion}</div>
                      </td>

                      <td>
                        <span className={`badge-role ${c.idioma === "Japonés" ? "superadmin" : "administrador"}`}>
                          {c.idioma === "Japonés" ? "Japonés" : "Coreano"}
                        </span>
                      </td>

                      <td>
                        <span style={{ fontWeight: 700, color: "#1a1615" }}>{c.nivel}</span>
                      </td>

                      <td style={{ fontSize: "0.8rem", color: "#5a4b3f" }}>
                        {c.unidades} unidades • {c.lecciones} lecciones
                      </td>

                      <td>
                        <span style={{ color: "#16a34a", fontWeight: 800 }}>
                          {c.alumnosActivos} alumnos
                        </span>
                      </td>

                      <td style={{ color: "#d97706", fontWeight: 700 }}>
                        Nota: {c.calificacionPromedio}
                      </td>

                      <td>
                        <span className="badge-status activo">
                          ● {c.estado}
                        </span>
                      </td>

                      <td>
                        <div className="table-actions-group" style={{ justifyContent: "flex-end" }}>
                          <button
                            type="button"
                            className="action-text-btn edit-btn"
                            onClick={() => abrirEditarCurso(c)}
                            title="Editar curso y unidades"
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            className="action-text-btn delete-btn"
                            onClick={() => setModalEliminar({ abierto: true, curso: c })}
                            title="Eliminar curso"
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBVISTA 2: ACTIVIDADES MUSICALES K-POP & ANIME */}
      {currentSubmenu === "academia-actividades" && (
        <div className="submodule-view">
          <div className="executive-card">
            <div className="card-header-flex">
              <div>
                <h3>
                  Actividades de Aprendizaje con Letras de K-Pop y Anime
                </h3>
                <p style={{ color: "#6d5e53", fontSize: "0.85rem" }}>
                  Ejercicios interactivos donde los estudiantes analizan gramática, partículas y vocabulario en canciones reales.
                </p>
              </div>
              <button
                type="button"
                className="admin-btn-primary"
                onClick={abrirCrearActividad}
              >
                Nueva Canción
              </button>
            </div>

            <div className="table-responsive" style={{ marginTop: "1rem" }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Canción & Artista</th>
                    <th>Tipo</th>
                    <th>Idioma Objetivo</th>
                    <th>Tema Gramatical / Enfoque</th>
                    <th>Participantes</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {actividadesCanciones.map((act) => (
                    <tr key={act.id}>
                      <td>
                        <strong style={{ color: "#1a1615" }}>{act.cancion}</strong>
                        <div style={{ fontSize: "0.75rem", color: "#6d5e53" }}>Por {act.artista}</div>
                      </td>
                      <td>
                        <span className={`badge-role ${act.tipo === "K-pop" ? "administrador" : "superadmin"}`}>
                          {act.tipo}
                        </span>
                      </td>
                      <td>{act.idioma}</td>
                      <td>
                        <span style={{ background: "#f5f0e8", padding: "3px 8px", borderRadius: "4px", fontSize: "0.78rem" }}>
                          Gramática: {act.temaGramatical}
                        </span>
                      </td>
                      <td style={{ color: "#16a34a", fontWeight: 700 }}>
                        {act.participantes} estudiantes
                      </td>
                      <td>
                        <span className="badge-status activo">
                          ● Activa
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBVISTA 3: PROGRESO DE ESTUDIANTES */}
      {currentSubmenu === "academia-progreso" && (
        <div className="submodule-view">
          <div className="executive-card" style={{ marginBottom: "1.25rem" }}>
            <h3>Estudiantes Registrados en el Ecosistema (Firestore)</h3>
            <p style={{ color: "#6d5e53", fontSize: "0.85rem", marginBottom: "0.9rem" }}>
              Total de cuentas activas: <strong>{usuarios.length}</strong> • Onboarding completado: <strong>{usuarios.filter((u) => u.onboardingEstado === "completado").length}</strong>
            </p>
          </div>

          <div className="executive-card">
            <h3>
              Progreso, Calificaciones y Lecciones Completadas
            </h3>
            <p style={{ color: "#6d5e53", fontSize: "0.85rem", marginBottom: "1.25rem" }}>
              Métricas de avance por curso y rendimiento de evaluaciones de los estudiantes inscritos.
            </p>

            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Curso</th>
                    <th>Inscritos</th>
                    <th>Lecciones Totales</th>
                    <th>Tasa de Finalización</th>
                    <th>Calificación Global</th>
                  </tr>
                </thead>
                <tbody>
                  {cursos.map((c) => {
                    const completionRate = c.alumnosActivos ? Math.round((c.completadas / c.alumnosActivos) * 100) : 0;

                    return (
                      <tr key={c.id}>
                        <td>
                          <strong>{c.titulo}</strong>
                          <div style={{ fontSize: "0.74rem", color: "#6d5e53" }}>{c.nivel}</div>
                        </td>
                        <td style={{ fontWeight: 700 }}>{c.alumnosActivos}</td>
                        <td>{c.lecciones} lecciones ({c.unidades} unidades)</td>
                        <td>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                            <div style={{ width: "120px", height: "7px", background: "#e8e1d7", borderRadius: "4px", overflow: "hidden" }}>
                              <div style={{ width: `${completionRate}%`, height: "100%", background: "#8b0101" }} />
                            </div>
                            <span style={{ fontSize: "0.8rem", fontWeight: 700 }}>{completionRate}%</span>
                          </div>
                        </td>
                        <td style={{ color: "#d97706", fontWeight: 700 }}>Nota: {c.calificacionPromedio} / 5.0</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: CREAR / EDITAR CURSO
          ===================================================================== */}
      {modalCurso.abierto && (
        <div className="admin-modal-backdrop" onClick={() => setModalCurso({ abierto: false, curso: null })}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>
                {modalCurso.curso ? "Editar Curso" : "Nuevo Curso de Idioma"}
              </h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setModalCurso({ abierto: false, curso: null })}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitCurso}>
              <div className="admin-modal-body">
                <div className="modal-form-group">
                  <label>Título del Curso</label>
                  <input
                    type="text"
                    required
                    className="modal-input"
                    placeholder="Ej. Japonés Integral: Hiragana & Katakana"
                    value={cursoForm.titulo}
                    onChange={(e) => setCursoForm({ ...cursoForm, titulo: e.target.value })}
                  />
                </div>

                <div className="modal-row-split">
                  <div className="modal-form-group">
                    <label>Idioma</label>
                    <select
                      className="modal-input"
                      value={cursoForm.idioma}
                      onChange={(e) => setCursoForm({ ...cursoForm, idioma: e.target.value })}
                    >
                      <option value="Japonés">Japonés</option>
                      <option value="Coreano">Coreano</option>
                    </select>
                  </div>

                  <div className="modal-form-group">
                    <label>Nivel Objetivo</label>
                    <input
                      type="text"
                      required
                      className="modal-input"
                      placeholder="Básico N5, TOPIK I, etc."
                      value={cursoForm.nivel}
                      onChange={(e) => setCursoForm({ ...cursoForm, nivel: e.target.value })}
                    />
                  </div>
                </div>

                <div className="modal-row-split">
                  <div className="modal-form-group">
                    <label>Número de Unidades</label>
                    <input
                      type="number"
                      className="modal-input"
                      value={cursoForm.unidades}
                      onChange={(e) => setCursoForm({ ...cursoForm, unidades: parseInt(e.target.value) || 1 })}
                    />
                  </div>

                  <div className="modal-form-group">
                    <label>Total de Lecciones</label>
                    <input
                      type="number"
                      className="modal-input"
                      value={cursoForm.lecciones}
                      onChange={(e) => setCursoForm({ ...cursoForm, lecciones: parseInt(e.target.value) || 1 })}
                    />
                  </div>
                </div>

                <div className="modal-form-group">
                  <label>Descripción y Metodología</label>
                  <textarea
                    rows={3}
                    className="modal-input"
                    placeholder="Metodología de estudio, gramática y recursos incluidos..."
                    value={cursoForm.descripcion}
                    onChange={(e) => setCursoForm({ ...cursoForm, descripcion: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="admin-btn-secondary"
                  onClick={() => setModalCurso({ abierto: false, curso: null })}
                >
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  {modalCurso.curso ? "Guardar Cambios" : "Publicar Curso"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: CREAR ACTIVIDAD MUSICAL
          ===================================================================== */}
      {modalActividad.abierto && (
        <div className="admin-modal-backdrop" onClick={() => setModalActividad({ abierto: false, act: null })}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>
                Nueva Actividad con Canción
              </h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setModalActividad({ abierto: false, act: null })}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitActividad}>
              <div className="admin-modal-body">
                <div className="modal-form-group">
                  <label>Título de la Canción</label>
                  <input
                    type="text"
                    required
                    className="modal-input"
                    placeholder="Ej. Hype Boy / Idol / Gurenge"
                    value={actForm.cancion}
                    onChange={(e) => setActForm({ ...actForm, cancion: e.target.value })}
                  />
                </div>

                <div className="modal-row-split">
                  <div className="modal-form-group">
                    <label>Artista / Grupo / Anime</label>
                    <input
                      type="text"
                      required
                      className="modal-input"
                      placeholder="Ej. NewJeans / YOASOBI"
                      value={actForm.artista}
                      onChange={(e) => setActForm({ ...actForm, artista: e.target.value })}
                    />
                  </div>

                  <div className="modal-form-group">
                    <label>Tipo</label>
                    <select
                      className="modal-input"
                      value={actForm.tipo}
                      onChange={(e) => setActForm({ ...actForm, tipo: e.target.value })}
                    >
                      <option value="K-pop">K-Pop</option>
                      <option value="Anime">Anime Opening / OST</option>
                    </select>
                  </div>
                </div>

                <div className="modal-form-group">
                  <label>Enfoque Gramatical & Vocabulario</label>
                  <input
                    type="text"
                    required
                    className="modal-input"
                    placeholder="Ej. Forma imperativa, tiempos compuestos, partículas..."
                    value={actForm.temaGramatical}
                    onChange={(e) => setActForm({ ...actForm, temaGramatical: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="admin-btn-secondary"
                  onClick={() => setModalActividad({ abierto: false, act: null })}
                >
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  Guardar Actividad
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: CONFIRMAR ELIMINACIÓN DE CURSO
          ===================================================================== */}
      {modalEliminar.abierto && (
        <div className="admin-modal-backdrop" onClick={() => setModalEliminar({ abierto: false, curso: null })}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3 style={{ color: "#dc2626" }}>
                Eliminar Curso
              </h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setModalEliminar({ abierto: false, curso: null })}
              >
                ✕
              </button>
            </div>

            <div className="admin-modal-body">
              <p style={{ fontSize: "0.9rem", color: "#1a1615", fontWeight: 500 }}>
                ¿Confirmas la eliminación definitiva del curso {modalEliminar.curso?.titulo}?
              </p>
            </div>

            <div className="admin-modal-footer">
              <button
                type="button"
                className="admin-btn-secondary"
                onClick={() => setModalEliminar({ abierto: false, curso: null })}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="admin-btn-logout"
                onClick={confirmarEliminarCurso}
              >
                Sí, Eliminar Curso
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
