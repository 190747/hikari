import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import AdminSidebar from "./admin/AdminSidebar";
import DashboardModule from "./admin/modules/DashboardModule";
import UsersModule from "./admin/modules/UsersModule";
import StoreModule from "./admin/modules/StoreModule";
import AcademyModule from "./admin/modules/AcademyModule";
import CulturalContentModule from "./admin/modules/CulturalContentModule";
import SecurityAuditModule from "./admin/modules/SecurityAuditModule";
import {
  suscribirTodosLosUsuarios,
  cambiarRolUsuario,
  cambiarEstadoUsuario,
  cambiarOnboardingUsuario,
  actualizarPerfilUsuario,
  eliminarUsuarioFirestore,
  crearUsuarioDesdeSuperadmin,
  ROLES_DISPONIBLES,
  ESTADOS_DISPONIBLES,
  ESTADOS_ONBOARDING
} from "../services/userService";
import { EcosystemService } from "../services/hikariEcosystemService";
import logoImg from "../assets/logoh.png";
import "./SuperAdminDashboard.css";

export default function SuperAdminDashboard({ onSwitchToProfile }) {
  const { currentUser, userProfile, cerrarSesion } = useAuth();

  // Estado de navegación modular
  const [currentModule, setCurrentModule] = useState("dashboard");
  const [currentSubmenu, setCurrentSubmenu] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Estado de Usuarios (Sincronizado en tiempo real con Firestore)
  const [usuarios, setUsuarios] = useState([]);
  const [cargandoUsuarios, setCargandoUsuarios] = useState(true);

  // Estados del Ecosistema HIKARI
  const [productos, setProductos] = useState(() => EcosystemService.getProductos());
  const [pedidos, setPedidos] = useState(() => EcosystemService.getPedidos());
  const [cupones, setCupones] = useState(() => EcosystemService.getCupones());
  const [cursos, setCursos] = useState(() => EcosystemService.getCursos());
  const [actividadesCanciones, setActividadesCanciones] = useState(() => EcosystemService.getActividadesCanciones());
  const [noticiasFeed, setNoticiasFeed] = useState(() => EcosystemService.getNoticiasFeed());
  const [articulos, setArticulos] = useState(() => EcosystemService.getArticulos());
  const [artistas, setArtistas] = useState(() => EcosystemService.getArtistas());
  const [animes, setAnimes] = useState(() => EcosystemService.getAnimes());
  const [auditLogs, setAuditLogs] = useState(() => EcosystemService.getAuditLogs());
  const [accessLogs] = useState(() => EcosystemService.getAccessLogs());
  const [permisos, setPermisos] = useState(() => EcosystemService.getPermisos());

  // Toasts
  const [toasts, setToasts] = useState([]);

  // Modales globales para Usuarios
  const [modalEditarUsuario, setModalEditarUsuario] = useState({ abierto: false, usuario: null });
  const [modalCrearUsuario, setModalCrearUsuario] = useState(false);
  const [modalEliminarUsuario, setModalEliminarUsuario] = useState({ abierto: false, usuario: null });

  const [editFormData, setEditFormData] = useState({});
  const [createFormData, setCreateFormData] = useState({
    nombre: "",
    nombreusuario: "",
    correo: "",
    rol: "cliente",
    estado: "activo",
    onboardingEstado: "pendiente"
  });

  const showToast = (mensaje, tipo = "success") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, mensaje, tipo }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  // Suscripción a Firestore en tiempo real para usuarios
  useEffect(() => {
    const unsubscribe = suscribirTodosLosUsuarios(
      (lista) => {
        setUsuarios(lista);
        setCargandoUsuarios(false);
      },
      (err) => {
        console.error("Error al cargar usuarios de Firestore:", err);
        setCargandoUsuarios(false);
        showToast("Error de conexión con Firestore", "error");
      }
    );

    return () => unsubscribe();
  }, []);

  const formatearFecha = (ts, conHora = false) => {
    if (!ts) return "—";
    let dateObj;
    if (ts.toDate) dateObj = ts.toDate();
    else if (ts.seconds) dateObj = new Date(ts.seconds * 1000);
    else dateObj = new Date(ts);

    if (isNaN(dateObj.getTime())) return "—";

    const opciones = conHora
      ? { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }
      : { day: "2-digit", month: "short", year: "numeric" };

    return dateObj.toLocaleDateString("es-ES", opciones);
  };

  const copiarUID = (uid) => {
    navigator.clipboard.writeText(uid);
    showToast(`UID copiado: ${uid.substring(0, 8)}...`);
  };

  const handleSelectRoute = (modulo, submodulo) => {
    setCurrentModule(modulo);
    setCurrentSubmenu(submodulo);
  };

  // --- ACCIONES DE USUARIO ---
  const handleCambiarRol = async (uid, nuevoRol, nombre) => {
    try {
      await cambiarRolUsuario(uid, nuevoRol);
      const updatedLogs = EcosystemService.agregarAuditLog({
        usuario: userProfile?.nombre || "Superadmin",
        rol: "superadmin",
        accion: "Cambio de Rol",
        entidad: `Usuario: ${nombre || uid}`,
        detalle: `Rol asignado a: ${nuevoRol.toUpperCase()}`
      });
      setAuditLogs(updatedLogs);
      showToast(`Rol de ${nombre || "usuario"} actualizado a ${nuevoRol.toUpperCase()}`);
    } catch (err) {
      console.error(err);
      showToast("Error al cambiar rol: " + err.message, "error");
    }
  };

  const handleCiclarEstado = async (u) => {
    const orden = ["activo", "inactivo", "suspendido"];
    const actualIdx = orden.indexOf(u.estado || "activo");
    const nuevoEstado = orden[(actualIdx + 1) % orden.length];

    try {
      await cambiarEstadoUsuario(u.id, nuevoEstado);
      const updatedLogs = EcosystemService.agregarAuditLog({
        usuario: userProfile?.nombre || "Superadmin",
        rol: "superadmin",
        accion: "Cambio de Estado",
        entidad: `Usuario: ${u.nombre || u.id}`,
        detalle: `Estado cambiado a: ${nuevoEstado.toUpperCase()}`
      });
      setAuditLogs(updatedLogs);
      showToast(`Estado de ${u.nombre || "usuario"} cambiado a ${nuevoEstado.toUpperCase()}`);
    } catch (err) {
      console.error(err);
      showToast("Error al cambiar estado: " + err.message, "error");
    }
  };

  const handleToggleOnboarding = async (u) => {
    const nuevo = u.onboardingEstado === "completado" ? "pendiente" : "completado";
    try {
      await cambiarOnboardingUsuario(u.id, nuevo);
      showToast(`Onboarding de ${u.nombre || "usuario"} marcado como ${nuevo.toUpperCase()}`);
    } catch (err) {
      console.error(err);
      showToast("Error al cambiar onboarding: " + err.message, "error");
    }
  };

  const handleAbrirEditarUsuario = (u) => {
    setEditFormData({
      id: u.id,
      nombre: u.nombre || "",
      nombreusuario: u.nombreusuario || "",
      correo: u.correo || "",
      rol: u.rol || "cliente",
      estado: u.estado || "activo",
      onboardingEstado: u.onboardingEstado || "pendiente"
    });
    setModalEditarUsuario({ abierto: true, usuario: u });
  };

  const handleGuardarEdicionUsuario = async (e) => {
    e.preventDefault();
    try {
      await actualizarPerfilUsuario(editFormData.id, {
        nombre: editFormData.nombre.trim(),
        nombreusuario: editFormData.nombreusuario.trim().toLowerCase(),
        correo: editFormData.correo.trim(),
        rol: editFormData.rol,
        estado: editFormData.estado,
        onboardingEstado: editFormData.onboardingEstado
      });
      const updatedLogs = EcosystemService.agregarAuditLog({
        usuario: userProfile?.nombre || "Superadmin",
        rol: "superadmin",
        accion: "Edición de Perfil",
        entidad: `Usuario: ${editFormData.nombre}`,
        detalle: `Perfil actualizado exitosamente`
      });
      setAuditLogs(updatedLogs);
      showToast("Usuario actualizado exitosamente");
      setModalEditarUsuario({ abierto: false, usuario: null });
    } catch (err) {
      console.error(err);
      showToast("Error al guardar: " + err.message, "error");
    }
  };

  const handleCrearUsuario = async (e) => {
    e.preventDefault();
    try {
      if (!createFormData.nombre.trim()) throw new Error("El nombre es requerido.");
      if (!createFormData.nombreusuario.trim()) throw new Error("El nombre de usuario es requerido.");
      if (!createFormData.correo.trim()) throw new Error("El correo es requerido.");

      await crearUsuarioDesdeSuperadmin(createFormData);
      const updatedLogs = EcosystemService.agregarAuditLog({
        usuario: userProfile?.nombre || "Superadmin",
        rol: "superadmin",
        accion: "Alta de Usuario",
        entidad: `Usuario: @${createFormData.nombreusuario}`,
        detalle: `Rol inicial: ${createFormData.rol.toUpperCase()}`
      });
      setAuditLogs(updatedLogs);
      showToast(`Usuario @${createFormData.nombreusuario} registrado exitosamente`);
      setModalCrearUsuario(false);
      setCreateFormData({
        nombre: "",
        nombreusuario: "",
        correo: "",
        rol: "cliente",
        estado: "activo",
        onboardingEstado: "pendiente"
      });
    } catch (err) {
      console.error(err);
      showToast("Error al crear usuario: " + err.message, "error");
    }
  };

  const handleConfirmarEliminarUsuario = async () => {
    if (!modalEliminarUsuario.usuario) return;
    try {
      await eliminarUsuarioFirestore(modalEliminarUsuario.usuario.id);
      const updatedLogs = EcosystemService.agregarAuditLog({
        usuario: userProfile?.nombre || "Superadmin",
        rol: "superadmin",
        accion: "Baja de Usuario",
        entidad: `Usuario: ${modalEliminarUsuario.usuario.nombre}`,
        detalle: `Cuenta removida de Firestore`
      });
      setAuditLogs(updatedLogs);
      showToast(`Usuario ${modalEliminarUsuario.usuario.nombre || modalEliminarUsuario.usuario.id} eliminado`);
      setModalEliminarUsuario({ abierto: false, usuario: null });
    } catch (err) {
      console.error(err);
      showToast("Error al eliminar: " + err.message, "error");
    }
  };

  // --- ACCIONES DE TIENDA ---
  const handleGuardarProducto = (prod) => {
    const updated = EcosystemService.guardarProducto(prod);
    setProductos(updated);
    const updatedLogs = EcosystemService.agregarAuditLog({
      usuario: userProfile?.nombre || "Superadmin",
      rol: "superadmin",
      accion: prod.id ? "Modificación Producto/Precio" : "Alta Producto",
      entidad: `Tienda: ${prod.nombre}`,
      detalle: `Precio: $${prod.precio} • Stock: ${prod.stock}`
    });
    setAuditLogs(updatedLogs);
  };

  const handleEliminarProducto = (id) => {
    const updated = EcosystemService.eliminarProducto(id);
    setProductos(updated);
  };

  const handleActualizarPedido = (id, nuevoEstado, nuevoEnvio) => {
    const updated = EcosystemService.actualizarEstadoPedido(id, nuevoEstado, nuevoEnvio);
    setPedidos(updated);
    const updatedLogs = EcosystemService.agregarAuditLog({
      usuario: userProfile?.nombre || "Superadmin",
      rol: "superadmin",
      accion: "Actualización Pedido",
      entidad: `Pedido ${id}`,
      detalle: `Estado: ${nuevoEstado} • Envío: ${nuevoEnvio}`
    });
    setAuditLogs(updatedLogs);
  };

  const handleGuardarCupon = (cupon) => {
    const updated = EcosystemService.guardarCupon(cupon);
    setCupones(updated);
    const updatedLogs = EcosystemService.agregarAuditLog({
      usuario: userProfile?.nombre || "Superadmin",
      rol: "superadmin",
      accion: cupon.id ? "Edición Cupón" : "Alta Cupón",
      entidad: `Tienda: ${cupon.code}`,
      detalle: `Descuento: ${cupon.discountPercent}%`
    });
    setAuditLogs(updatedLogs);
  };

  const handleEliminarCupon = (id) => {
    const updated = EcosystemService.eliminarCupon(id);
    setCupones(updated);
  };

  // --- ACCIONES DE IDOLS NEWS EN VIVO ---
  const handleGuardarNoticiaFeed = (post) => {
    const updated = EcosystemService.guardarNoticiaFeed(post);
    setNoticiasFeed(updated);
    const updatedLogs = EcosystemService.agregarAuditLog({
      usuario: userProfile?.nombre || "Superadmin",
      rol: "superadmin",
      accion: post.id ? "Edición Idols News" : "Publicación Idols News",
      entidad: `Noticias: ${post.idolName || post.group || "HIKARI"}`,
      detalle: post.headline || "Nueva publicación en el feed"
    });
    setAuditLogs(updatedLogs);
  };

  const handleEliminarNoticiaFeed = (id) => {
    const updated = EcosystemService.eliminarNoticiaFeed(id);
    setNoticiasFeed(updated);
  };

  // --- ACCIONES DE ACADEMIA ---
  const handleGuardarCurso = (curso) => {
    const updated = EcosystemService.guardarCurso(curso);
    setCursos(updated);
    const updatedLogs = EcosystemService.agregarAuditLog({
      usuario: userProfile?.nombre || "Superadmin",
      rol: "superadmin",
      accion: curso.id ? "Edición Curso" : "Creación Curso",
      entidad: `Academia: ${curso.titulo}`,
      detalle: `Idioma: ${curso.idioma} • Nivel: ${curso.nivel}`
    });
    setAuditLogs(updatedLogs);
  };

  const handleEliminarCurso = (id) => {
    const updated = EcosystemService.eliminarCurso(id);
    setCursos(updated);
  };

  const handleGuardarActividad = (act) => {
    const updated = EcosystemService.guardarActividadCancion(act);
    setActividadesCanciones(updated);
  };

  // --- ACCIONES DE CONTENIDO CULTURAL ---
  const handleGuardarArticulo = (art) => {
    const updated = EcosystemService.guardarArticulo(art);
    setArticulos(updated);
  };

  const handleEliminarArticulo = (id) => {
    const updated = EcosystemService.eliminarArticulo(id);
    setArticulos(updated);
  };

  const handleGuardarArtista = (artista) => {
    const updated = EcosystemService.guardarArtista(artista);
    setArtistas(updated);
  };

  const handleGuardarAnime = (anime) => {
    const updated = EcosystemService.guardarAnime(anime);
    setAnimes(updated);
  };

  // --- ACCIONES DE PERMISOS ---
  const handleGuardarPermisos = (matriz) => {
    const updated = EcosystemService.guardarPermisos(matriz);
    setPermisos(updated);
    const updatedLogs = EcosystemService.agregarAuditLog({
      usuario: userProfile?.nombre || "Superadmin",
      rol: "superadmin",
      accion: "Modificación de Permisos",
      entidad: "Matriz de Seguridad por Rol",
      detalle: "Privilegios actualizados"
    });
    setAuditLogs(updatedLogs);
  };

  const lowStockCount = productos.filter((p) => p.stock <= p.stockMinimo).length;
  const pendingOrdersCount = pedidos.filter((p) => p.estado === "pendiente").length;

  return (
    <div className="admin-dashboard-container executive-layout">
      {/* Decorative ambient elements */}
      <div className="admin-ambient-glow" />
      <div className="admin-ambient-glow-bottom" />
      <div className="asian-pattern-grid" />

      {/* TOP EXECUTIVE NAVBAR */}
      <nav className="admin-navbar">
        <div className="admin-brand-section">
          <div className="admin-logo-wrapper">
            <img src={logoImg} alt="HIKARI Logo" className="admin-brand-logo" />
            <div className="admin-brand-title">
              <h1>
                <span className="kanji-accent">光</span> HIKARI
              </h1>
              <span className="admin-brand-subtitle">Smart Pet & Cultural Ecosystem</span>
            </div>
          </div>
          <span className="admin-badge-super">
            SUPERUSUARIO (最高管理者)
          </span>
        </div>

        {/* Live Firestore Connection Status */}
        <div className="admin-live-status">
          <span className="live-pulse-dot" />
          <span>Sincronizado en tiempo real (Firestore)</span>
        </div>

        {/* User Pill & Quick Nav */}
        <div className="admin-nav-user">
          <div className="admin-user-pill">
            <div className="admin-user-avatar">
              {userProfile?.nombre ? userProfile.nombre.charAt(0).toUpperCase() : "M"}
            </div>
            <div className="admin-user-info-text">
              <span className="admin-user-name">{userProfile?.nombre || "MIRIAM"}</span>
              <span className="admin-user-role-label">@{userProfile?.nombreusuario || "superadmin"}</span>
            </div>
          </div>

          {onSwitchToProfile && (
            <button
              type="button"
              className="admin-btn-secondary"
              onClick={onSwitchToProfile}
              title="Ver mi perfil individual"
            >
              Mi Perfil
            </button>
          )}

          <button
            type="button"
            className="admin-btn-logout"
            onClick={cerrarSesion}
            title="Cerrar sesión de administrador"
          >
            Salir (ログアウト)
          </button>
        </div>
      </nav>

      {/* WORKSPACE: SIDEBAR + MAIN MODULE VIEW */}
      <div className="admin-workspace-layout">
        {/* Sidebar con Submenús */}
        <AdminSidebar
          currentModule={currentModule}
          currentSubmenu={currentSubmenu}
          onSelectRoute={handleSelectRoute}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          userCount={usuarios.length}
          lowStockCount={lowStockCount}
          pendingOrdersCount={pendingOrdersCount}
        />

        {/* Main Workspace Body */}
        <main className="admin-module-viewport">
          {/* MÓDULO 1: DASHBOARD PRINCIPAL */}
          {currentModule === "dashboard" && (
            <DashboardModule
              usuarios={usuarios}
              productos={productos}
              pedidos={pedidos}
              cupones={cupones}
              noticiasFeed={noticiasFeed}
              cursos={cursos}
              onNavigate={handleSelectRoute}
            />
          )}

          {/* MÓDULO 2: GESTIÓN DE USUARIOS */}
          {currentModule === "usuarios" && (
            <UsersModule
              currentSubmenu={currentSubmenu}
              usuarios={usuarios}
              cargando={cargandoUsuarios}
              currentUser={currentUser}
              onCambiarRol={handleCambiarRol}
              onCiclarEstado={handleCiclarEstado}
              onToggleOnboarding={handleToggleOnboarding}
              onAbrirEditar={handleAbrirEditarUsuario}
              onAbrirCrear={() => setModalCrearUsuario(true)}
              onAbrirEliminar={(u) => setModalEliminarUsuario({ abierto: true, usuario: u })}
              formatearFecha={formatearFecha}
              copiarUID={copiarUID}
            />
          )}

          {/* MÓDULO 3: ADMINISTRACIÓN DE TIENDA */}
          {currentModule === "tienda" && (
            <StoreModule
              currentSubmenu={currentSubmenu}
              productos={productos}
              pedidos={pedidos}
              cupones={cupones}
              onGuardarProducto={handleGuardarProducto}
              onEliminarProducto={handleEliminarProducto}
              onActualizarPedido={handleActualizarPedido}
              onGuardarCupon={handleGuardarCupon}
              onEliminarCupon={handleEliminarCupon}
              onShowToast={showToast}
            />
          )}

          {/* MÓDULO 4: ACADEMIA HIKARI */}
          {currentModule === "academia" && (
            <AcademyModule
              currentSubmenu={currentSubmenu}
              cursos={cursos}
              actividadesCanciones={actividadesCanciones}
              usuarios={usuarios}
              onGuardarCurso={handleGuardarCurso}
              onEliminarCurso={handleEliminarCurso}
              onGuardarActividad={handleGuardarActividad}
              onShowToast={showToast}
            />
          )}

          {/* MÓDULO 5: IDOLS NEWS & CULTURA */}
          {currentModule === "cultural" && (
            <CulturalContentModule
              currentSubmenu={currentSubmenu}
              noticiasFeed={noticiasFeed}
              articulos={articulos}
              artistas={artistas}
              animes={animes}
              onGuardarNoticiaFeed={handleGuardarNoticiaFeed}
              onEliminarNoticiaFeed={handleEliminarNoticiaFeed}
              onGuardarArticulo={handleGuardarArticulo}
              onEliminarArticulo={handleEliminarArticulo}
              onGuardarArtista={handleGuardarArtista}
              onGuardarAnime={handleGuardarAnime}
              onShowToast={showToast}
            />
          )}

          {/* MÓDULO 9: SEGURIDAD Y AUDITORÍA */}
          {currentModule === "seguridad" && (
            <SecurityAuditModule
              currentSubmenu={currentSubmenu}
              auditLogs={auditLogs}
              accessLogs={accessLogs}
              permisos={permisos}
              onGuardarPermisos={handleGuardarPermisos}
              onShowToast={showToast}
            />
          )}
        </main>
      </div>

      {/* =====================================================================
          MODAL: CREAR USUARIO EN FIRESTORE
          ===================================================================== */}
      {modalCrearUsuario && (
        <div className="admin-modal-backdrop" onClick={() => setModalCrearUsuario(false)}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>
                Registrar Nuevo Usuario
              </h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setModalCrearUsuario(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCrearUsuario}>
              <div className="admin-modal-body">
                <div className="modal-form-group">
                  <label>Nombre Completo</label>
                  <input
                    type="text"
                    required
                    className="modal-input"
                    placeholder="Ej. Takeshi Kovacs"
                    value={createFormData.nombre}
                    onChange={(e) => setCreateFormData({ ...createFormData, nombre: e.target.value })}
                  />
                </div>

                <div className="modal-form-group">
                  <label>Nombre de Usuario</label>
                  <input
                    type="text"
                    required
                    className="modal-input"
                    placeholder="Ej. takeshi"
                    value={createFormData.nombreusuario}
                    onChange={(e) => setCreateFormData({ ...createFormData, nombreusuario: e.target.value })}
                  />
                </div>

                <div className="modal-form-group">
                  <label>Correo Electrónico</label>
                  <input
                    type="email"
                    required
                    className="modal-input"
                    placeholder="correo@ejemplo.com"
                    value={createFormData.correo}
                    onChange={(e) => setCreateFormData({ ...createFormData, correo: e.target.value })}
                  />
                </div>

                <div className="modal-row-split">
                  <div className="modal-form-group">
                    <label>Rol Inicial</label>
                    <select
                      className="modal-input"
                      value={createFormData.rol}
                      onChange={(e) => setCreateFormData({ ...createFormData, rol: e.target.value })}
                    >
                      {ROLES_DISPONIBLES.map((r) => (
                        <option key={r} value={r}>
                          {r.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="modal-form-group">
                    <label>Estado</label>
                    <select
                      className="modal-input"
                      value={createFormData.estado}
                      onChange={(e) => setCreateFormData({ ...createFormData, estado: e.target.value })}
                    >
                      {ESTADOS_DISPONIBLES.map((st) => (
                        <option key={st} value={st}>
                          {st.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="modal-form-group">
                  <label>Estado de Onboarding</label>
                  <select
                    className="modal-input"
                    value={createFormData.onboardingEstado}
                    onChange={(e) => setCreateFormData({ ...createFormData, onboardingEstado: e.target.value })}
                  >
                    {ESTADOS_ONBOARDING.map((ob) => (
                      <option key={ob} value={ob}>
                        {ob.toUpperCase()}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="admin-btn-secondary"
                  onClick={() => setModalCrearUsuario(false)}
                >
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  Crear en Firestore
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: EDITAR PERFIL DE USUARIO EN FIRESTORE
          ===================================================================== */}
      {modalEditarUsuario.abierto && (
        <div
          className="admin-modal-backdrop"
          onClick={() => setModalEditarUsuario({ abierto: false, usuario: null })}
        >
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>
                Editar Perfil de Usuario
              </h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setModalEditarUsuario({ abierto: false, usuario: null })}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleGuardarEdicionUsuario}>
              <div className="admin-modal-body">
                <div className="modal-form-group">
                  <label>Nombre Completo</label>
                  <input
                    type="text"
                    required
                    className="modal-input"
                    value={editFormData.nombre || ""}
                    onChange={(e) => setEditFormData({ ...editFormData, nombre: e.target.value })}
                  />
                </div>

                <div className="modal-form-group">
                  <label>Nombre de Usuario</label>
                  <input
                    type="text"
                    required
                    className="modal-input"
                    value={editFormData.nombreusuario || ""}
                    onChange={(e) => setEditFormData({ ...editFormData, nombreusuario: e.target.value })}
                  />
                </div>

                <div className="modal-form-group">
                  <label>Correo Electrónico</label>
                  <input
                    type="email"
                    required
                    className="modal-input"
                    value={editFormData.correo || ""}
                    onChange={(e) => setEditFormData({ ...editFormData, correo: e.target.value })}
                  />
                </div>

                <div className="modal-row-split">
                  <div className="modal-form-group">
                    <label>Rol</label>
                    <select
                      className="modal-input"
                      value={editFormData.rol || "cliente"}
                      onChange={(e) => setEditFormData({ ...editFormData, rol: e.target.value })}
                    >
                      {ROLES_DISPONIBLES.map((r) => (
                        <option key={r} value={r}>
                          {r.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="modal-form-group">
                    <label>Estado</label>
                    <select
                      className="modal-input"
                      value={editFormData.estado || "activo"}
                      onChange={(e) => setEditFormData({ ...editFormData, estado: e.target.value })}
                    >
                      {ESTADOS_DISPONIBLES.map((st) => (
                        <option key={st} value={st}>
                          {st.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="modal-form-group">
                  <label>Estado de Onboarding</label>
                  <select
                    className="modal-input"
                    value={editFormData.onboardingEstado || "pendiente"}
                    onChange={(e) => setEditFormData({ ...editFormData, onboardingEstado: e.target.value })}
                  >
                    {ESTADOS_ONBOARDING.map((ob) => (
                      <option key={ob} value={ob}>
                        {ob.toUpperCase()}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="admin-btn-secondary"
                  onClick={() => setModalEditarUsuario({ abierto: false, usuario: null })}
                >
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: CONFIRMAR ELIMINACIÓN DE USUARIO EN FIRESTORE
          ===================================================================== */}
      {modalEliminarUsuario.abierto && (
        <div
          className="admin-modal-backdrop"
          onClick={() => setModalEliminarUsuario({ abierto: false, usuario: null })}
        >
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3 style={{ color: "#dc2626" }}>
                Confirmar Eliminación
              </h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setModalEliminarUsuario({ abierto: false, usuario: null })}
              >
                ✕
              </button>
            </div>

            <div className="admin-modal-body">
              <p style={{ fontSize: "0.9rem", color: "#1a1615", lineHeight: 1.5, fontWeight: 500 }}>
                ¿Estás seguro de que deseas eliminar permanentemente a este usuario de Firestore?
              </p>
              <div
                style={{
                  background: "#fef2f2",
                  border: "1px solid #fecaca",
                  padding: "0.95rem",
                  borderRadius: "6px",
                  fontSize: "0.83rem",
                  color: "#1a1615",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.3rem"
                }}
              >
                <div><strong>Nombre:</strong> {modalEliminarUsuario.usuario?.nombre}</div>
                <div><strong>Usuario:</strong> @{modalEliminarUsuario.usuario?.nombreusuario}</div>
                <div><strong>Correo:</strong> {modalEliminarUsuario.usuario?.correo}</div>
                <div><strong>UID:</strong> <code>{modalEliminarUsuario.usuario?.id}</code></div>
              </div>
              <p style={{ fontSize: "0.78rem", color: "#b91c1c", fontWeight: 600 }}>
                Esta acción no se puede deshacer. Se removerán los registros de la colección de usuarios.
              </p>
            </div>

            <div className="admin-modal-footer">
              <button
                type="button"
                className="admin-btn-secondary"
                onClick={() => setModalEliminarUsuario({ abierto: false, usuario: null })}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="admin-btn-logout"
                onClick={handleConfirmarEliminarUsuario}
              >
                Sí, Eliminar Usuario
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notificaciones Toast */}
      <div className="admin-toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`admin-toast ${t.tipo}`}>
            <span style={{ fontWeight: "bold" }}>[{t.tipo === "success" ? "OK" : "AVISO"}]</span>
            <span>{t.mensaje}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
