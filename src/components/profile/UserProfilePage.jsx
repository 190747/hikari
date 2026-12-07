import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { EcosystemService } from "../../services/hikariEcosystemService";
import { STORE_BASE, fmtPrice } from "../store/storeConfig";
import { ACADEMY_BASE } from "../academy/academyConfig";
import StoreHeader from "../store/StoreHeader";
import HikariFooter from "../common/HikariFooter";
import "../store/Store.css";
import "./UserProfilePage.css";

export default function UserProfilePage() {
  const { currentUser, userProfile, actualizarPerfil } = useAuth();

  // Pedidos del cliente
  const pedidos = useMemo(() => {
    if (!currentUser?.uid) return [];
    return EcosystemService.getPedidosPorUsuario(currentUser.uid);
  }, [currentUser?.uid]);

  // Dirección guardada en el perfil o en el pedido más reciente
  const direccionGuardada = useMemo(() => {
    if (userProfile?.direccion && userProfile.direccion.calle) {
      return userProfile.direccion;
    }
    if (pedidos.length > 0 && pedidos[0].direccion?.calle) {
      return pedidos[0].direccion;
    }
    return null;
  }, [userProfile?.direccion, pedidos]);

  // Teléfono de contacto registrado
  const telefonoRegistrado = userProfile?.telefono || direccionGuardada?.telefono || "";

  // Estados de edición
  const [editPersonal, setEditPersonal] = useState(false);
  const [personalForm, setPersonalForm] = useState({
    nombre: userProfile?.nombre || "",
    nombreusuario: userProfile?.nombreusuario || "",
    telefono: telefonoRegistrado
  });

  const [editDireccion, setEditDireccion] = useState(false);
  const [direccionForm, setDireccionForm] = useState({
    nombre: direccionGuardada?.nombre || userProfile?.nombre || "",
    calle: direccionGuardada?.calle || "",
    colonia: direccionGuardada?.colonia || "",
    ciudad: direccionGuardada?.ciudad || "Morelia",
    estado: direccionGuardada?.estado || "Michoacán",
    cp: direccionGuardada?.cp || "",
    telefono: direccionGuardada?.telefono || telefonoRegistrado || ""
  });

  const [mensajeExito, setMensajeExito] = useState("");
  const [guardando, setGuardando] = useState(false);

  const initial = userProfile?.nombre
    ? userProfile.nombre.charAt(0).toUpperCase()
    : currentUser?.email
    ? currentUser.email.charAt(0).toUpperCase()
    : "U";

  // Fecha de registro formateada
  const formatearFecha = (ts) => {
    if (!ts) return "Noviembre 2026";
    if (ts.toDate) {
      return ts.toDate().toLocaleDateString("es-MX", { day: "2-digit", month: "short", year: "numeric" });
    }
    try {
      return new Date(ts).toLocaleDateString("es-MX", { day: "2-digit", month: "short", year: "numeric" });
    } catch {
      return "Noviembre 2026";
    }
  };

  // Guardar datos personales
  const handleGuardarPersonal = async (e) => {
    e.preventDefault();
    setGuardando(true);
    try {
      if (actualizarPerfil) {
        await actualizarPerfil({
          nombre: personalForm.nombre.trim(),
          nombreusuario: personalForm.nombreusuario.trim(),
          telefono: personalForm.telefono.trim()
        });
      }
      setEditPersonal(false);
      setMensajeExito("¡Datos personales actualizados correctamente!");
      setTimeout(() => setMensajeExito(""), 4000);
    } catch (err) {
      console.error("Error al actualizar datos:", err);
    } finally {
      setGuardando(false);
    }
  };

  // Guardar dirección de entrega
  const handleGuardarDireccion = async (e) => {
    e.preventDefault();
    setGuardando(true);
    try {
      if (actualizarPerfil) {
        await actualizarPerfil({
          direccion: {
            nombre: direccionForm.nombre.trim(),
            calle: direccionForm.calle.trim(),
            colonia: direccionForm.colonia.trim(),
            ciudad: direccionForm.ciudad.trim(),
            estado: direccionForm.estado.trim(),
            cp: direccionForm.cp.trim(),
            telefono: direccionForm.telefono.trim()
          }
        });
      }
      setEditDireccion(false);
      setMensajeExito("¡Dirección de entrega guardada exitosamente!");
      setTimeout(() => setMensajeExito(""), 4000);
    } catch (err) {
      console.error("Error al actualizar dirección:", err);
    } finally {
      setGuardando(false);
    }
  };

  // Total gastado en pedidos
  const totalInvertido = pedidos.reduce((acc, p) => acc + (p.total || 0), 0);

  return (
    <div className="st">
      {/* 1. Header Oficial de HIKARI Store con todas las secciones y usuario */}
      <StoreHeader />

      <main className="st-main up-page-wrapper">
        <div className="up-container">
          {/* 2. Barra de Navegación Secundaria / Breadcrumbs y Accesos Rápidos */}
          <div className="up-sub-header">
            <nav className="up-breadcrumbs" aria-label="Ruta de navegación">
              <Link to="/">Inicio HIKARI</Link>
              <span className="up-sep">/</span>
              <Link to={STORE_BASE}>Tienda</Link>
              <span className="up-sep">/</span>
              <span className="up-current">Mi Perfil</span>
            </nav>

            <div className="up-header-shortcuts">
              <Link to={`${STORE_BASE}/mis-pedidos`} className="up-shortcut-btn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                Mis Pedidos ({pedidos.length})
              </Link>
              <Link to={`${ACADEMY_BASE}/progreso`} className="up-shortcut-btn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <line x1="18" y1="20" x2="18" y2="10" />
                  <line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
                Mi Progreso (Academia)
              </Link>
            </div>
          </div>

          {/* Notificación de éxito */}
          {mensajeExito && (
            <div className="up-alert-success">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{mensajeExito}</span>
            </div>
          )}

          {/* 3. Tarjeta Hero con Datos Principales del Cliente */}
          <div className="up-hero-card">
            <div className="up-hero-user">
              <div className="up-avatar-wrapper">
                <div className="up-avatar">{initial}</div>
                <div className="up-avatar-badge" title="Cuenta Verificada">✓</div>
              </div>
              <div className="up-hero-info">
                <h1 className="up-hero-name">{userProfile?.nombre || "Cliente HIKARI"}</h1>
                <div className="up-hero-sub">
                  <span className="up-username">@{userProfile?.nombreusuario || "usuario"}</span>
                  <span className="up-badge-role">
                    {userProfile?.rol === "superadmin" ? "Super Administrador" : "Cliente Oficial HIKARI"}
                  </span>
                  <span className="up-badge-status">
                    <span style={{ fontSize: "0.65rem" }}>●</span> Cuenta Activa
                  </span>
                </div>
                <div style={{ fontSize: "0.82rem", color: "#64748b", marginTop: "0.2rem" }}>
                  Miembro registrado desde {formatearFecha(userProfile?.fechaRegistro)}
                </div>
              </div>
            </div>

            <div className="up-hero-stats">
              <div className="up-stat-box">
                <span className="up-stat-val">{pedidos.length}</span>
                <span className="up-stat-label">Compras Realizadas</span>
              </div>
              <div className="up-stat-box">
                <span className="up-stat-val">{fmtPrice(totalInvertido)}</span>
                <span className="up-stat-label">Total en Compras</span>
              </div>
            </div>
          </div>

          {/* 4. Grilla de Información del Cliente */}
          <div className="up-grid">
            {/* Tarjeta A: Información Personal y de Contacto */}
            <div className="up-card">
              <div className="up-card-header">
                <h2 className="up-card-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  Datos Personales y Contacto
                </h2>
                {!editPersonal && (
                  <button
                    type="button"
                    className="up-card-action-btn"
                    onClick={() => {
                      setPersonalForm({
                        nombre: userProfile?.nombre || "",
                        nombreusuario: userProfile?.nombreusuario || "",
                        telefono: telefonoRegistrado
                      });
                      setEditPersonal(true);
                    }}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                    Editar
                  </button>
                )}
              </div>

              {editPersonal ? (
                <form onSubmit={handleGuardarPersonal} className="up-edit-form">
                  <div className="up-form-group">
                    <label>Nombre Completo:</label>
                    <input
                      type="text"
                      required
                      value={personalForm.nombre}
                      onChange={(e) => setPersonalForm({ ...personalForm, nombre: e.target.value })}
                    />
                  </div>

                  <div className="up-form-row">
                    <div className="up-form-group">
                      <label>Nombre de Usuario (@):</label>
                      <input
                        type="text"
                        required
                        value={personalForm.nombreusuario}
                        onChange={(e) => setPersonalForm({ ...personalForm, nombreusuario: e.target.value })}
                      />
                    </div>
                    <div className="up-form-group">
                      <label>Teléfono Celular / WhatsApp:</label>
                      <input
                        type="tel"
                        placeholder="7208001760"
                        value={personalForm.telefono}
                        onChange={(e) => setPersonalForm({ ...personalForm, telefono: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="up-form-actions">
                    <button type="button" className="up-btn-cancel" onClick={() => setEditPersonal(false)}>
                      Cancelar
                    </button>
                    <button type="submit" className="up-btn-save" disabled={guardando}>
                      {guardando ? "Guardando..." : "Guardar Cambios"}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="up-data-list">
                  <div className="up-data-item">
                    <span className="up-data-label">Nombre del Cliente</span>
                    <span className="up-data-val">{userProfile?.nombre || "No especificado"}</span>
                  </div>
                  <div className="up-data-item">
                    <span className="up-data-label">Usuario</span>
                    <span className="up-data-val">@{userProfile?.nombreusuario || "usuario"}</span>
                  </div>
                  <div className="up-data-item">
                    <span className="up-data-label">Correo Electrónico</span>
                    <span className="up-data-val">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                      {userProfile?.correo || currentUser?.email || "Sin correo"}
                    </span>
                  </div>
                  <div className="up-data-item">
                    <span className="up-data-label">Teléfono de Contacto</span>
                    <span className={`up-data-val ${!telefonoRegistrado ? "empty" : ""}`}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      {telefonoRegistrado || "No registrado (haz clic en Editar)"}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Tarjeta B: Dirección Guardada de Entrega */}
            <div className="up-card">
              <div className="up-card-header">
                <h2 className="up-card-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Dirección de Entrega Predeterminada
                </h2>
                {!editDireccion && (
                  <button
                    type="button"
                    className="up-card-action-btn"
                    onClick={() => {
                      setDireccionForm({
                        nombre: direccionGuardada?.nombre || userProfile?.nombre || "",
                        calle: direccionGuardada?.calle || "",
                        colonia: direccionGuardada?.colonia || "",
                        ciudad: direccionGuardada?.ciudad || "Morelia",
                        estado: direccionGuardada?.estado || "Michoacán",
                        cp: direccionGuardada?.cp || "",
                        telefono: direccionGuardada?.telefono || telefonoRegistrado || ""
                      });
                      setEditDireccion(true);
                    }}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                    {direccionGuardada ? "Modificar" : "Agregar"}
                  </button>
                )}
              </div>

              {editDireccion ? (
                <form onSubmit={handleGuardarDireccion} className="up-edit-form">
                  <div className="up-form-group">
                    <label>Nombre del Destinatario:</label>
                    <input
                      type="text"
                      required
                      value={direccionForm.nombre}
                      onChange={(e) => setDireccionForm({ ...direccionForm, nombre: e.target.value })}
                    />
                  </div>

                  <div className="up-form-row">
                    <div className="up-form-group">
                      <label>Calle y Número:</label>
                      <input
                        type="text"
                        required
                        placeholder="Ej. Sierra de Acahuato 338"
                        value={direccionForm.calle}
                        onChange={(e) => setDireccionForm({ ...direccionForm, calle: e.target.value })}
                      />
                    </div>
                    <div className="up-form-group">
                      <label>Colonia:</label>
                      <input
                        type="text"
                        placeholder="Ej. Centro / Las Lajas"
                        value={direccionForm.colonia}
                        onChange={(e) => setDireccionForm({ ...direccionForm, colonia: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="up-form-row">
                    <div className="up-form-group">
                      <label>Ciudad:</label>
                      <input
                        type="text"
                        required
                        value={direccionForm.ciudad}
                        onChange={(e) => setDireccionForm({ ...direccionForm, ciudad: e.target.value })}
                      />
                    </div>
                    <div className="up-form-group">
                      <label>Estado:</label>
                      <input
                        type="text"
                        required
                        value={direccionForm.estado}
                        onChange={(e) => setDireccionForm({ ...direccionForm, estado: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="up-form-row">
                    <div className="up-form-group">
                      <label>Código Postal (C.P.):</label>
                      <input
                        type="text"
                        required
                        placeholder="58880"
                        value={direccionForm.cp}
                        onChange={(e) => setDireccionForm({ ...direccionForm, cp: e.target.value })}
                      />
                    </div>
                    <div className="up-form-group">
                      <label>Teléfono de Entrega:</label>
                      <input
                        type="tel"
                        required
                        placeholder="7208001760"
                        value={direccionForm.telefono}
                        onChange={(e) => setDireccionForm({ ...direccionForm, telefono: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="up-form-actions">
                    <button type="button" className="up-btn-cancel" onClick={() => setEditDireccion(false)}>
                      Cancelar
                    </button>
                    <button type="submit" className="up-btn-save" disabled={guardando}>
                      {guardando ? "Guardando..." : "Guardar Dirección"}
                    </button>
                  </div>
                </form>
              ) : direccionGuardada ? (
                <div className="up-data-list">
                  <div className="up-data-item">
                    <span className="up-data-label">Destinatario</span>
                    <span className="up-data-val">
                      <strong>{direccionGuardada.nombre || userProfile?.nombre}</strong>
                    </span>
                  </div>
                  <div className="up-data-item">
                    <span className="up-data-label">Calle y Número</span>
                    <span className="up-data-val">{direccionGuardada.calle}</span>
                  </div>
                  <div className="up-data-item">
                    <span className="up-data-label">Colonia, Ciudad y Estado</span>
                    <span className="up-data-val">
                      {direccionGuardada.colonia ? `${direccionGuardada.colonia}, ` : ""}
                      {direccionGuardada.ciudad || "Morelia"}, {direccionGuardada.estado || "Michoacán"}
                    </span>
                  </div>
                  <div className="up-data-item">
                    <span className="up-data-label">Código Postal y Teléfono</span>
                    <span className="up-data-val">
                      C.P. {direccionGuardada.cp || "58880"} • Tel: {direccionGuardada.telefono || telefonoRegistrado || "No especificado"}
                    </span>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "1.5rem 1rem", color: "#64748b" }}>
                  <p style={{ margin: "0 0 1rem", fontSize: "0.9rem" }}>
                    Aún no has guardado una dirección de entrega predeterminada para tus compras en la tienda oficial.
                  </p>
                  <button
                    type="button"
                    className="up-btn-save"
                    onClick={() => setEditDireccion(true)}
                  >
                    + Registrar Dirección de Entrega
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 5. Tarjeta de Compras Recientes del Cliente */}
          <div className="up-wide-card">
            <div className="up-card-header">
              <h2 className="up-card-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
                Historial de Compras en HIKARI Shop
              </h2>
              <Link to={`${STORE_BASE}/mis-pedidos`} className="up-card-action-btn">
                Ver todos mis pedidos ({pedidos.length}) →
              </Link>
            </div>

            {pedidos.length === 0 ? (
              <div style={{ textAlign: "center", padding: "2rem 1rem", color: "#64748b" }}>
                <p style={{ margin: "0 0 1rem", fontSize: "0.92rem" }}>
                  Aún no registras pedidos en la tienda oficial HIKARI.
                </p>
                <Link to={STORE_BASE} className="up-btn-save" style={{ textDecoration: "none", display: "inline-block" }}>
                  Explorar Catálogo de Productos
                </Link>
              </div>
            ) : (
              <div className="up-orders-preview">
                {pedidos.slice(0, 3).map((p) => (
                  <div key={p.id} className="up-order-mini-card">
                    <div className="up-order-mini-info">
                      <span className="up-order-folio">#{p.id}</span>
                      <span className="up-order-date">{p.fecha}</span>
                      <span className="up-order-shipping-pill">
                        {p.envio === "entregado" ? "✓ Entregado" : "🚚 En preparación"}
                      </span>
                    </div>
                    <div className="up-order-mini-actions">
                      <span className="up-order-total">{fmtPrice(p.total)}</span>
                      <Link to={`${STORE_BASE}/pedido/${p.id}`} className="up-btn-view-ticket">
                        Ver Ticket Oficial
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <HikariFooter />
    </div>
  );
}
