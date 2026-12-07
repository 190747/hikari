import { useState } from "react";

export default function SecurityAuditModule({
  currentSubmenu,
  auditLogs,
  accessLogs,
  permisos,
  onGuardarPermisos,
  onShowToast
}) {
  const [matrix, setMatrix] = useState({ ...permisos });

  const handleTogglePermiso = (rolKey, moduloKey, permisoKey) => {
    // SU siempre tiene todos los permisos activos
    if (rolKey === "superadmin") {
      onShowToast("Los permisos del Superusuario (SU) no pueden ser restringidos", "error");
      return;
    }

    setMatrix((prev) => {
      const updated = {
        ...prev,
        [rolKey]: {
          ...prev[rolKey],
          [moduloKey]: {
            ...prev[rolKey][moduloKey],
            [permisoKey]: !prev[rolKey][moduloKey][permisoKey]
          }
        }
      };
      onGuardarPermisos(updated);
      onShowToast(`Permiso '${permisoKey}' actualizado para el rol ${rolKey.toUpperCase()}`);
      return updated;
    });
  };

  return (
    <div className="module-container">
      {/* Header del Módulo */}
      <div className="module-header-flex">
        <div>
          <h2>
            Seguridad y Auditoría de HIKARI
            <span className="hanko-stamp">保安 監査</span>
          </h2>
          <p>
            Trazabilidad de modificaciones de precios y productos, historial de accesos IP y administración de permisos según rol.
          </p>
        </div>
      </div>

      {/* SUBVISTA 1: HISTORIAL DE ACCESOS ADMINISTRATIVOS */}
      {(currentSubmenu === "seguridad-accesos" || !currentSubmenu) && (
        <div className="submodule-view">
          <div className="executive-card">
            <h3>
              Historial de Inicios de Sesión y Accesos Administrativos
            </h3>
            <p style={{ color: "#6d5e53", fontSize: "0.85rem", marginBottom: "1.25rem" }}>
              Registro de IPs, sistemas operativos y navegadores desde los cuales se ha ingresado a la consola ejecutiva.
            </p>

            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Usuario Administrador</th>
                    <th>Rol</th>
                    <th>Dirección IP</th>
                    <th>Dispositivo y Navegador</th>
                    <th>Resultado</th>
                    <th>Fecha y Hora</th>
                  </tr>
                </thead>
                <tbody>
                  {accessLogs.map((log) => (
                    <tr key={log.id}>
                      <td>
                        <strong style={{ color: "#1a1615" }}>{log.usuario}</strong>
                        <div style={{ fontSize: "0.72rem", color: "#6d5e53" }}>{log.correo}</div>
                      </td>
                      <td>
                        <span className={`badge-role ${log.rol === "superadmin" ? "superadmin" : log.rol === "administrador" ? "administrador" : "cliente"}`}>
                          {log.rol.toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <code style={{ background: "#f5f0e8", padding: "2px 6px", borderRadius: "4px", fontSize: "0.78rem" }}>
                          {log.ip}
                        </code>
                      </td>
                      <td style={{ fontSize: "0.8rem", color: "#4a3e35" }}>{log.dispositivo}</td>
                      <td>
                        <span className="badge-status activo">
                          ● Exitoso
                        </span>
                      </td>
                      <td className="table-date-text">{log.fecha}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBVISTA 2: REGISTRO DE MODIFICACIONES Y CAMBIOS */}
      {currentSubmenu === "seguridad-cambios" && (
        <div className="submodule-view">
          <div className="executive-card">
            <h3>
              Registro de Modificaciones de Precios, Productos y Roles
            </h3>
            <p style={{ color: "#6d5e53", fontSize: "0.85rem", marginBottom: "1.25rem" }}>
              Bitácora inmutable de eventos críticos realizados por usuarios con privilegios dentro de la plataforma.
            </p>

            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Operador</th>
                    <th>Tipo de Acción</th>
                    <th>Elemento Afectado</th>
                    <th>Detalles del Cambio</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLogs.map((item) => (
                    <tr key={item.id}>
                      <td className="table-date-text" style={{ whiteSpace: "nowrap" }}>{item.fecha}</td>
                      <td>
                        <strong>{item.usuario}</strong>
                        <span className={`badge-role ${item.rol === "superadmin" ? "superadmin" : item.rol === "administrador" ? "administrador" : "cliente"}`} style={{ marginLeft: "6px" }}>
                          {item.rol}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontWeight: 700, color: "#8b0101", fontSize: "0.82rem" }}>
                          {item.accion}
                        </span>
                      </td>
                      <td style={{ fontWeight: 600, color: "#1a1615" }}>{item.entidad}</td>
                      <td style={{ color: "#5a4b3f", fontSize: "0.82rem" }}>{item.detalle}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBVISTA 3: ADMINISTRACIÓN DE PERMISOS POR ROL */}
      {currentSubmenu === "seguridad-roles" && (
        <div className="submodule-view">
          <div className="executive-card">
            <h3>
              Matriz de Control de Acceso y Permisos por Rol
            </h3>
            <p style={{ color: "#6d5e53", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
              Configuración de permisos de visualización, creación, edición y borrado para cada uno de los 3 roles del sistema.
            </p>

            <div className="table-responsive">
              <table className="admin-table permissions-matrix-table">
                <thead>
                  <tr>
                    <th>Módulo de HIKARI</th>
                    <th>Superusuario (SU)</th>
                    <th>Administrador</th>
                    <th>Cliente</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Fila Usuarios */}
                  <tr>
                    <td>
                      <strong>Gestión de Usuarios</strong>
                      <div style={{ fontSize: "0.72rem", color: "#6d5e53" }}>Altas, bajas, edición y roles</div>
                    </td>
                    <td>
                      <span className="matrix-check full">Acceso Total</span>
                    </td>
                    <td>
                      <label className="perm-checkbox-label">
                        <input
                          type="checkbox"
                          checked={matrix.administrador?.usuarios?.editar || false}
                          onChange={() => handleTogglePermiso("administrador", "usuarios", "editar")}
                        />
                        Ver y Editar
                      </label>
                    </td>
                    <td>
                      <span className="matrix-check denied">Denegado</span>
                    </td>
                  </tr>

                  {/* Fila Tienda */}
                  <tr>
                    <td>
                      <strong>Administración de Tienda</strong>
                      <div style={{ fontSize: "0.72rem", color: "#6d5e53" }}>Productos, inventario, precios y pedidos</div>
                    </td>
                    <td>
                      <span className="matrix-check full">Acceso Total</span>
                    </td>
                    <td>
                      <label className="perm-checkbox-label">
                        <input
                          type="checkbox"
                          checked={matrix.administrador?.tienda?.editar || false}
                          onChange={() => handleTogglePermiso("administrador", "tienda", "editar")}
                        />
                        Catálogo & Pedidos
                      </label>
                    </td>
                    <td>
                      <span className="matrix-check client-view">Comprar</span>
                    </td>
                  </tr>

                  {/* Fila Academia */}
                  <tr>
                    <td>
                      <strong>Academia HIKARI</strong>
                      <div style={{ fontSize: "0.72rem", color: "#6d5e53" }}>Cursos, lecciones, música y evaluaciones</div>
                    </td>
                    <td>
                      <span className="matrix-check full">Acceso Total</span>
                    </td>
                    <td>
                      <label className="perm-checkbox-label">
                        <input
                          type="checkbox"
                          checked={matrix.administrador?.academia?.editar || false}
                          onChange={() => handleTogglePermiso("administrador", "academia", "editar")}
                        />
                        Crear & Calificar
                      </label>
                    </td>
                    <td>
                      <span className="matrix-check client-view">Estudiar</span>
                    </td>
                  </tr>

                  {/* Fila Contenido Cultural */}
                  <tr>
                    <td>
                      <strong>Contenido Cultural</strong>
                      <div style={{ fontSize: "0.72rem", color: "#6d5e53" }}>Noticias K-pop, Anime y Banners</div>
                    </td>
                    <td>
                      <span className="matrix-check full">Acceso Total</span>
                    </td>
                    <td>
                      <label className="perm-checkbox-label">
                        <input
                          type="checkbox"
                          checked={matrix.administrador?.contenido?.editar || false}
                          onChange={() => handleTogglePermiso("administrador", "contenido", "editar")}
                        />
                        Publicar Noticias
                      </label>
                    </td>
                    <td>
                      <span className="matrix-check client-view">Lectura</span>
                    </td>
                  </tr>

                  {/* Fila Seguridad y Auditoría */}
                  <tr>
                    <td>
                      <strong>Seguridad y Auditoría</strong>
                      <div style={{ fontSize: "0.72rem", color: "#6d5e53" }}>Logs de acceso, cambios y permisos</div>
                    </td>
                    <td>
                      <span className="matrix-check full">Acceso Total SU</span>
                    </td>
                    <td>
                      <span className="matrix-check view-only">Solo Lectura</span>
                    </td>
                    <td>
                      <span className="matrix-check denied">Denegado</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
