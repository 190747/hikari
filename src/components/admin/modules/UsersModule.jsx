import { useState, useMemo } from "react";

export default function UsersModule({
  currentSubmenu,
  usuarios,
  cargando,
  currentUser,
  onCambiarRol,
  onCiclarEstado,
  onToggleOnboarding,
  onAbrirEditar,
  onAbrirCrear,
  onAbrirEliminar,
  formatearFecha,
  copiarUID
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("todos");
  const [filterStatus, setFilterStatus] = useState("todos");
  const [filterOnboarding, setFilterOnboarding] = useState("todos");
  const [sortBy, setSortBy] = useState("recientes");

  // Filtrado y ordenamiento
  const usuariosFiltrados = useMemo(() => {
    return usuarios
      .filter((u) => {
        if (searchTerm.trim()) {
          const s = searchTerm.toLowerCase();
          const matchNombre = (u.nombre || "").toLowerCase().includes(s);
          const matchUsername = (u.nombreusuario || "").toLowerCase().includes(s);
          const matchCorreo = (u.correo || "").toLowerCase().includes(s);
          const matchId = (u.id || "").toLowerCase().includes(s);
          if (!matchNombre && !matchUsername && !matchCorreo && !matchId) return false;
        }

        if (filterRole !== "todos" && u.rol !== filterRole) return false;
        if (filterStatus !== "todos" && u.estado !== filterStatus) return false;
        if (filterOnboarding !== "todos" && u.onboardingEstado !== filterOnboarding) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "nombre-asc") return (a.nombre || "").localeCompare(b.nombre || "");
        if (sortBy === "nombre-desc") return (b.nombre || "").localeCompare(a.nombre || "");
        if (sortBy === "antiguos") {
          return (a.fechaRegistro?.seconds || 0) - (b.fechaRegistro?.seconds || 0);
        }
        return (b.fechaRegistro?.seconds || 0) - (a.fechaRegistro?.seconds || 0);
      });
  }, [usuarios, searchTerm, filterRole, filterStatus, filterOnboarding, sortBy]);

  // Roles format label
  const getRoleBadgeClass = (rol) => {
    switch (rol) {
      case "superadmin": return "superadmin";
      case "administrador": return "administrador";
      default: return "cliente";
    }
  };

  const getRoleLabel = (rol) => {
    switch (rol) {
      case "superadmin": return "Superusuario (SU)";
      case "administrador": return "Administrador";
      default: return "Cliente";
    }
  };

  return (
    <div className="module-container">
      {/* Header del módulo */}
      <div className="module-header-flex">
        <div>
          <h2>
            Gestión de Usuarios
            <span className="hanko-stamp">光 権限</span>
          </h2>
          <p>
            Administración de cuentas, asignación de roles (SU, Administrador, Cliente) y control de accesos.
          </p>
        </div>

        <button
          type="button"
          className="admin-btn-primary"
          onClick={onAbrirCrear}
        >
          Nuevo Usuario
        </button>
      </div>

      {/* SUBVISTA 1: LISTADO DE USUARIOS */}
      {(currentSubmenu === "usuarios-lista" || !currentSubmenu) && (
        <div className="submodule-view">
          {/* Toolbar de Filtros */}
          <div className="admin-filter-toolbar">
            <div className="search-box-wrapper">
              <span className="search-label">Buscar:</span>
              <input
                type="text"
                placeholder="Nombre, @usuario, correo o UID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="admin-search-input"
              />
            </div>

            <div className="filter-controls-group">
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="admin-select"
              >
                <option value="todos">Todos los Roles</option>
                <option value="superadmin">SU (Superadmin)</option>
                <option value="administrador">Administrador</option>
                <option value="cliente">Cliente</option>
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="admin-select"
              >
                <option value="todos">Todos los Estados</option>
                <option value="activo">Activo</option>
                <option value="inactivo">Inactivo</option>
                <option value="suspendido">Suspendido</option>
              </select>

              <select
                value={filterOnboarding}
                onChange={(e) => setFilterOnboarding(e.target.value)}
                className="admin-select"
              >
                <option value="todos">Cualquier Onboarding</option>
                <option value="completado">Completado</option>
                <option value="pendiente">Pendiente</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="admin-select"
              >
                <option value="recientes">Más Recientes</option>
                <option value="antiguos">Más Antiguos</option>
                <option value="nombre-asc">Nombre (A - Z)</option>
                <option value="nombre-desc">Nombre (Z - A)</option>
              </select>

              <span className="filter-count-badge">
                Mostrando {usuariosFiltrados.length} de {usuarios.length}
              </span>
            </div>
          </div>

          {/* Tabla de Usuarios */}
          <div className="admin-table-container">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Usuario (氏名)</th>
                    <th>Correo Electrónico</th>
                    <th>Rol Asignado</th>
                    <th>Estado de Cuenta</th>
                    <th>Onboarding</th>
                    <th>Registro</th>
                    <th>Último Acceso</th>
                    <th style={{ textAlign: "right" }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {cargando ? (
                    <tr>
                      <td colSpan="8" style={{ textAlign: "center", padding: "3rem" }}>
                        <span style={{ color: "#7b6b5e", fontWeight: 600 }}>
                          Cargando usuarios en tiempo real...
                        </span>
                      </td>
                    </tr>
                  ) : usuariosFiltrados.length === 0 ? (
                    <tr>
                      <td colSpan="8">
                        <div className="admin-empty-state">
                          <p>No se encontraron usuarios con los criterios indicados.</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    usuariosFiltrados.map((u) => {
                      const esSuperActual = u.id === currentUser?.uid;

                      return (
                        <tr key={u.id}>
                          {/* Usuario */}
                          <td>
                            <div className="user-cell-content">
                              <div className="user-cell-avatar">
                                {u.nombre ? u.nombre.charAt(0).toUpperCase() : "U"}
                              </div>
                              <div className="user-cell-info">
                                <span className="user-cell-name">
                                  {u.nombre || "Sin Nombre"}
                                  {esSuperActual && (
                                    <span style={{ fontSize: "0.68rem", color: "#16a34a", marginLeft: "6px", fontWeight: "bold" }}>
                                      (Tú)
                                    </span>
                                  )}
                                </span>
                                <span className="user-cell-sub">
                                  @{u.nombreusuario || "sin_usuario"}
                                  <span
                                    className="user-uid-snippet"
                                    title="Click para copiar UID completo"
                                    onClick={() => copiarUID(u.id)}
                                  >
                                    ID: {u.id.substring(0, 6)}...
                                  </span>
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Correo */}
                          <td>
                            <span className="user-email-text">{u.correo || "Sin correo"}</span>
                          </td>

                          {/* Rol con selector rápido */}
                          <td>
                            <select
                              className="inline-role-select"
                              value={u.rol || "cliente"}
                              onChange={(e) => onCambiarRol(u.id, e.target.value, u.nombre)}
                              title="Modificar rol del usuario"
                            >
                              <option value="superadmin">SU</option>
                              <option value="administrador">Administrador</option>
                              <option value="cliente">Cliente</option>
                            </select>
                          </td>

                          {/* Estado interactivo con clic */}
                          <td>
                            <button
                              type="button"
                              className={`badge-status ${u.estado || "activo"}`}
                              onClick={() => onCiclarEstado(u)}
                              title="Click para alternar: Activo -> Inactivo -> Suspendido"
                            >
                              ● {u.estado || "activo"}
                            </button>
                          </td>

                          {/* Onboarding */}
                          <td>
                            <button
                              type="button"
                              className={`badge-onboarding ${u.onboardingEstado || "pendiente"}`}
                              onClick={() => onToggleOnboarding(u)}
                              title="Click para alternar onboarding"
                              style={{ background: "transparent", border: "none", cursor: "pointer" }}
                            >
                              {u.onboardingEstado === "completado" ? "Completado" : "Pendiente"}
                            </button>
                          </td>

                          {/* Fechas */}
                          <td className="table-date-text">{formatearFecha(u.fechaRegistro)}</td>
                          <td className="table-date-text">{formatearFecha(u.ultimoAcceso, true)}</td>

                          {/* Botones de acción */}
                          <td>
                            <div className="table-actions-group" style={{ justifyContent: "flex-end" }}>
                              <button
                                type="button"
                                className="action-text-btn edit-btn"
                                onClick={() => onAbrirEditar(u)}
                                title="Editar perfil completo"
                              >
                                Editar
                              </button>
                              <button
                                type="button"
                                className="action-text-btn delete-btn"
                                onClick={() => onAbrirEliminar(u)}
                                disabled={esSuperActual}
                                title={
                                  esSuperActual
                                    ? "No puedes eliminar tu propia cuenta SU"
                                    : "Eliminar usuario de Firestore"
                                }
                              >
                                Eliminar
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBVISTA 2: ROLES Y PERMISOS */}
      {currentSubmenu === "usuarios-roles" && (
        <div className="submodule-view">
          <div className="settings-panel-card">
            <h3>
              Matriz de Asignación de Roles en HIKARI
            </h3>
            <p style={{ color: "#6d5e53", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
              Define qué privilegios tiene cada perfil en la tienda, academia, publicación cultural y base de datos.
            </p>

            <div className="roles-cards-grid">
              {/* Rol 1: Superusuario */}
              <div className="role-summary-card crimson-border">
                <div className="role-card-header">
                  <span className="badge-role superadmin">SU (Superusuario)</span>
                  <span className="role-user-count">
                    {usuarios.filter((u) => u.rol === "superadmin").length} asignados
                  </span>
                </div>
                <p className="role-desc">
                  Control total sobre todos los módulos, base de datos de usuarios, finanzas y configuración de seguridad.
                </p>
                <ul className="role-perm-list">
                  <li>• Alta, baja y cambio de rol de cualquier usuario</li>
                  <li>• Control total de tienda, productos y devoluciones</li>
                  <li>• Creación y edición de cursos de academia</li>
                  <li>• Acceso a registros de auditoría y seguridad</li>
                </ul>
              </div>

              {/* Rol 2: Administrador */}
              <div className="role-summary-card amber-border">
                <div className="role-card-header">
                  <span className="badge-role administrador">Administrador</span>
                  <span className="role-user-count">
                    {usuarios.filter((u) => u.rol === "administrador").length} asignados
                  </span>
                </div>
                <p className="role-desc">
                  Gestión operativa del ecosistema: catálogo de productos, lecciones de academia y contenido cultural.
                </p>
                <ul className="role-perm-list">
                  <li>• Gestión de productos, inventario y pedidos</li>
                  <li>• Creación y edición de lecciones y cuestionarios</li>
                  <li>• Publicación de noticias y artículos culturales</li>
                  <li>• Sin privilegios de modificación de Superusuario</li>
                </ul>
              </div>

              {/* Rol 4: Cliente */}
              <div className="role-summary-card">
                <div className="role-card-header">
                  <span className="badge-role cliente">Cliente</span>
                  <span className="role-user-count">
                    {usuarios.filter((u) => u.rol === "cliente").length} asignados
                  </span>
                </div>
                <p className="role-desc">
                  Estudiante y comprador final de HIKARI. Acceso a tienda, cursos inscritos y comunidad.
                </p>
                <ul className="role-perm-list">
                  <li>• Compras en tienda online</li>
                  <li>• Progreso y evaluaciones en academia</li>
                  <li>• Lectura de artículos y novedades</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBVISTA 3: HISTORIAL DE ACTIVIDAD */}
      {currentSubmenu === "usuarios-actividad" && (
        <div className="submodule-view">
          <div className="audit-log-card">
            <h3>
              Historial de Conexiones y Actividad de Usuarios
            </h3>
            <p style={{ color: "#6d5e53", fontSize: "0.85rem", marginBottom: "1.25rem" }}>
              Monitoreo en tiempo real de los accesos y registros más recientes en la plataforma HIKARI.
            </p>

            <div className="audit-list">
              {usuarios
                .filter((u) => u.ultimoAcceso)
                .sort((a, b) => (b.ultimoAcceso?.seconds || 0) - (a.ultimoAcceso?.seconds || 0))
                .map((u) => (
                  <div key={u.id} className="audit-item">
                    <div className="audit-item-info">
                      <span className={`badge-role ${getRoleBadgeClass(u.rol)}`}>
                        {getRoleLabel(u.rol)}
                      </span>
                      <strong>{u.nombre || "Usuario"}</strong>
                      <span style={{ color: "#6d5e53" }}>({u.correo})</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                      <span className={`badge-status ${u.estado || "activo"}`}>● {u.estado || "activo"}</span>
                      <span className="audit-time">
                        {formatearFecha(u.ultimoAcceso, true)}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
