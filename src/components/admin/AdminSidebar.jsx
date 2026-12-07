import { useState } from "react";
import logoImg from "../../assets/logoh.png";

export default function AdminSidebar({
  currentModule,
  currentSubmenu,
  onSelectRoute,
  collapsed,
  onToggleCollapse,
  userCount,
  lowStockCount,
  pendingOrdersCount
}) {
  // Estado de submenús abiertos/cerrados en el sidebar
  const [openMenus, setOpenMenus] = useState({
    usuarios: true,
    tienda: true,
    academia: true,
    cultural: true,
    seguridad: true
  });

  const toggleSubmenu = (menuKey) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menuKey]: !prev[menuKey]
    }));
  };

  const navItems = [
    {
      id: "dashboard",
      title: "Dashboard Principal",
      asian: "総合概要",
      code: "01",
      badge: null
    },
    {
      id: "usuarios",
      title: "Gestión de Usuarios",
      asian: "ユーザー管理",
      code: "02",
      badge: userCount || null,
      submenus: [
        { id: "usuarios-lista", title: "Lista de Usuarios" },
        { id: "usuarios-roles", title: "Roles y Permisos" },
        { id: "usuarios-actividad", title: "Historial de Actividad" }
      ]
    },
    {
      id: "tienda",
      title: "Administración Tienda",
      asian: "ストア管理",
      code: "03",
      badge: lowStockCount > 0 ? `${lowStockCount} alertas` : null,
      badgeType: lowStockCount > 0 ? "warning" : null,
      submenus: [
        { id: "tienda-productos", title: "Catálogo de Productos" },
        { id: "tienda-inventario", title: "Control de Inventario" },
        { id: "tienda-pedidos", title: "Gestión de Pedidos", count: pendingOrdersCount },
        { id: "tienda-cupones", title: "Cupones de Descuento" },
        { id: "tienda-destacados", title: "Destacados & Novedades" }
      ]
    },
    {
      id: "academia",
      title: "Academia HIKARI",
      asian: "光アカデミー",
      code: "04",
      badge: "Coreano & JP",
      submenus: [
        { id: "academia-cursos", title: "Cursos Coreano & Japonés" },
        { id: "academia-actividades", title: "Music Learning K-Pop" },
        { id: "academia-progreso", title: "Progreso de Estudiantes" }
      ]
    },
    {
      id: "cultural",
      title: "Idols News & Cultura",
      asian: "アイドル・文化",
      code: "05",
      badge: "En vivo",
      submenus: [
        { id: "cultural-noticias", title: "Publicaciones Idols News" },
        { id: "cultural-kpop", title: "Artistas & Grupos K-Pop" },
        { id: "cultural-anime", title: "Mundo & Series Anime" }
      ]
    },
    {
      id: "seguridad",
      title: "Seguridad y Auditoría",
      asian: "セキュリティ監査",
      code: "06",
      badge: "SU",
      submenus: [
        { id: "seguridad-accesos", title: "Historial de Accesos" },
        { id: "seguridad-cambios", title: "Registro de Cambios" },
        { id: "seguridad-roles", title: "Matriz de Permisos" }
      ]
    }
  ];

  return (
    <aside className={`admin-sidebar ${collapsed ? "collapsed" : ""}`}>
      {/* Sidebar Header */}
      <div className="sidebar-header">
        <div className="sidebar-brand" onClick={() => onSelectRoute("dashboard", null)}>
          <img src={logoImg} alt="HIKARI Logo" className="sidebar-logo" />
          {!collapsed && (
            <div className="sidebar-brand-text">
              <span className="brand-title">
                <span className="kanji-crimson">光</span> HIKARI
              </span>
              <span className="brand-subtitle">ADMINISTRACIÓN EJECUTIVA</span>
            </div>
          )}
        </div>
        <button
          type="button"
          className="sidebar-collapse-btn"
          onClick={onToggleCollapse}
          title={collapsed ? "Expandir menú lateral" : "Colapsar menú lateral"}
        >
          {collapsed ? "▶" : "◀"}
        </button>
      </div>

      {/* Navigation List */}
      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const isActiveModule = currentModule === item.id;
          const hasSubmenus = item.submenus && item.submenus.length > 0;
          const isOpen = openMenus[item.id];

          return (
            <div key={item.id} className="nav-group">
              {/* Parent Nav Item */}
              <button
                type="button"
                className={`nav-item-btn ${isActiveModule ? "active" : ""}`}
                onClick={() => {
                  if (hasSubmenus) {
                    toggleSubmenu(item.id);
                    // Si se hace clic en el grupo, selecciona el primer submenú por defecto
                    if (!isActiveModule) {
                      onSelectRoute(item.id, item.submenus[0].id);
                    }
                  } else {
                    onSelectRoute(item.id, null);
                  }
                }}
                title={collapsed ? item.title : undefined}
              >
                <div className="nav-item-left">
                  <span className="nav-code-badge">{item.code}</span>
                  {!collapsed && (
                    <span className="nav-label">
                      {item.title}
                      <span className="nav-asian-tag">{item.asian}</span>
                    </span>
                  )}
                </div>

                {!collapsed && (
                  <div className="nav-item-right">
                    {item.badge && (
                      <span className={`nav-badge ${item.badgeType || ""}`}>
                        {item.badge}
                      </span>
                    )}
                    {hasSubmenus && (
                      <span className={`nav-chevron ${isOpen ? "open" : ""}`}>
                        ▾
                      </span>
                    )}
                  </div>
                )}
              </button>

              {/* Submenus */}
              {!collapsed && hasSubmenus && isOpen && (
                <div className="nav-submenus-list">
                  {item.submenus.map((sub) => {
                    const isSubActive = isActiveModule && currentSubmenu === sub.id;

                    return (
                      <button
                        key={sub.id}
                        type="button"
                        className={`nav-sub-btn ${isSubActive ? "active" : ""}`}
                        onClick={() => onSelectRoute(item.id, sub.id)}
                      >
                        <span className="sub-dash">—</span>
                        <span className="sub-label">{sub.title}</span>
                        {sub.count > 0 && (
                          <span className="sub-count-pill">{sub.count}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Sidebar Footer Info */}
      {!collapsed && (
        <div className="sidebar-footer">
          <div className="sidebar-hanko-seal">
            <span>最高管理者</span>
            <small>HIKARI ECOSYSTEM v2.6</small>
          </div>
        </div>
      )}
    </aside>
  );
}
