import { useMemo, useState } from "react";

const FECHA_HOY = new Intl.DateTimeFormat("es-ES", { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(new Date());

export default function DashboardModule({
  usuarios,
  productos,
  pedidos,
  cupones = [],
  noticiasFeed = [],
  cursos,
  onNavigate
}) {
  const [salesTimeframe, setSalesTimeframe] = useState("mes"); // 'semana' | 'mes' | 'año'

  // Cálculos de Usuarios
  const totalUsuarios = usuarios.length;
  const usuariosActivos = usuarios.filter((u) => u.estado === "activo").length;

  // Cálculos de Ventas & Pedidos
  const totalVentas = useMemo(() => {
    return pedidos
      .filter((p) => p.estado !== "cancelado")
      .reduce((acc, curr) => acc + (Number(curr.total) || 0), 0);
  }, [pedidos]);

  const ventasMensuales = totalVentas * 0.72; // Simulación basada en período
  const ventasSemanales = totalVentas * 0.28;

  const pedidosPendientes = pedidos.filter((p) => p.estado === "pendiente").length;
  const pedidosCompletados = pedidos.filter((p) => p.estado === "completado").length;
  const pedidosCancelados = pedidos.filter((p) => p.estado === "cancelado").length;

  // Productos más vendidos & stock bajo
  const productosMasVendidos = useMemo(() => {
    return [...productos].sort((a, b) => (b.ventas || 0) - (a.ventas || 0)).slice(0, 4);
  }, [productos]);

  const productosStockBajo = useMemo(() => {
    return productos.filter((p) => p.stock <= p.stockMinimo);
  }, [productos]);

  // Alumnos activos & cursos más utilizados
  const totalAlumnosActivos = useMemo(() => {
    return cursos.reduce((acc, curr) => acc + (Number(curr.alumnosActivos) || 0), 0);
  }, [cursos]);

  const cursosMasPopulares = useMemo(() => {
    return [...cursos].sort((a, b) => (b.alumnosActivos || 0) - (a.alumnosActivos || 0)).slice(0, 3);
  }, [cursos]);

  // Datos para gráficas interactivas SVG
  const salesDataPoints = salesTimeframe === "semana"
    ? [ { label: "Lun", val: 420 }, { label: "Mar", val: 680 }, { label: "Mié", val: 510 }, { label: "Jue", val: 940 }, { label: "Vie", val: 1250 }, { label: "Sáb", val: 1890 }, { label: "Dom", val: 1420 } ]
    : [ { label: "Sem 1", val: 2450 }, { label: "Sem 2", val: 3820 }, { label: "Sem 3", val: 4910 }, { label: "Sem 4", val: 6200 } ];

  const maxSales = Math.max(...salesDataPoints.map((p) => p.val), 100);

  return (
    <div className="module-container dashboard-main-module">
      {/* Executive Welcome & Date Bar */}
      <div className="module-hero-banner">
        <div>
          <h2>
            Consola Ejecutiva Central
            <span className="hanko-stamp">光 統制</span>
          </h2>
          <p>
            Métricas de ventas, actividad académica, inventario de tienda y usuarios del ecosistema HIKARI.
          </p>
        </div>

        <div className="hero-quick-kpis">
          <div className="quick-pill">
            <span className="pill-dot live" />
            <span>Base Firestore Activa</span>
          </div>
          <div className="quick-pill">
            <span>Fecha: {FECHA_HOY}</span>
          </div>
        </div>
      </div>

      {/* METRIC CARDS ROW 1: CORE REVENUE & USERS */}
      <div className="admin-metrics-grid">
        {/* Ventas Totales */}
        <div className="metric-card crimson-accent">
          <div className="metric-top">
            <span className="metric-label">Ventas Totales</span>
            <span className="metric-icon-badge">MXN</span>
          </div>
          <div className="metric-value">${totalVentas.toLocaleString("es-MX", { minimumFractionDigits: 2 })} MXN</div>
          <div className="metric-detail">
            <span>Mensual: <strong>${ventasMensuales.toLocaleString("es-MX", { maximumFractionDigits: 0 })} MXN</strong></span>
            <span>• Cupones activos: <strong>{cupones.filter((c) => c.activo !== false).length}</strong></span>
          </div>
        </div>

        {/* Usuarios Registrados */}
        <div className="metric-card">
          <div className="metric-top">
            <span className="metric-label">Usuarios Registrados</span>
            <span className="metric-icon-badge">USUARIOS</span>
          </div>
          <div className="metric-value">{totalUsuarios}</div>
          <div className="metric-detail">
            <span style={{ color: "#16a34a", fontWeight: 700 }}>● {usuariosActivos} activos</span>
            <span>({totalUsuarios ? Math.round((usuariosActivos / totalUsuarios) * 100) : 0}%)</span>
          </div>
        </div>

        {/* Pedidos en Tienda */}
        <div className="metric-card amber-accent">
          <div className="metric-top">
            <span className="metric-label">Pedidos en Tienda</span>
            <span className="metric-icon-badge">PEDIDOS</span>
          </div>
          <div className="metric-value">{pedidos.length}</div>
          <div className="metric-detail">
            <span style={{ color: "#d97706", fontWeight: 600 }}>{pedidosPendientes} pendientes</span>
            <span>• {pedidosCompletados} entregados</span>
          </div>
        </div>

        {/* Alumnos Activos */}
        <div className="metric-card green-accent">
          <div className="metric-top">
            <span className="metric-label">Estudiantes Activos</span>
            <span className="metric-icon-badge">ACADEMIA</span>
          </div>
          <div className="metric-value">{totalAlumnosActivos}</div>
          <div className="metric-detail">
            <span>En cursos de Japonés y Coreano</span>
          </div>
        </div>
      </div>

      {/* CHARTS SECTION */}
      <div className="dashboard-charts-grid">
        {/* Gráfica 1: Ventas y Rendimiento */}
        <div className="executive-card chart-card">
          <div className="card-header-flex">
            <div>
              <h3>
                Evolución de Ventas
              </h3>
              <p className="card-sub-info">Ingresos generados por K-Pop y Anime Merch</p>
            </div>
            <div className="timeframe-buttons">
              <button
                type="button"
                className={`tf-btn ${salesTimeframe === "semana" ? "active" : ""}`}
                onClick={() => setSalesTimeframe("semana")}
              >
                7 Días
              </button>
              <button
                type="button"
                className={`tf-btn ${salesTimeframe === "mes" ? "active" : ""}`}
                onClick={() => setSalesTimeframe("mes")}
              >
                30 Días
              </button>
            </div>
          </div>

          <div className="svg-chart-container">
            <svg viewBox="0 0 500 180" className="responsive-svg-chart">
              {/* Background horizontal guide lines */}
              <line x1="40" y1="30" x2="480" y2="30" stroke="#f0eae1" strokeDasharray="4 4" />
              <line x1="40" y1="80" x2="480" y2="80" stroke="#f0eae1" strokeDasharray="4 4" />
              <line x1="40" y1="130" x2="480" y2="130" stroke="#f0eae1" strokeDasharray="4 4" />

              {/* Bar chart elements */}
              {salesDataPoints.map((pt, idx) => {
                const totalPts = salesDataPoints.length;
                const slotWidth = 440 / totalPts;
                const x = 50 + idx * slotWidth;
                const barHeight = (pt.val / maxSales) * 110;
                const y = 140 - barHeight;

                return (
                  <g key={pt.label} className="chart-bar-group">
                    <rect
                      x={x}
                      y={y}
                      width={Math.min(slotWidth - 14, 32)}
                      height={barHeight}
                      rx="4"
                      fill="url(#crimsonGradient)"
                    />
                    <text x={x + Math.min(slotWidth - 14, 32) / 2} y="160" textAnchor="middle" fontSize="11" fill="#7b6b5e" fontWeight="600">
                      {pt.label}
                    </text>
                    <text x={x + Math.min(slotWidth - 14, 32) / 2} y={y - 6} textAnchor="middle" fontSize="10" fill="#8b0101" fontWeight="700">
                      ${pt.val}
                    </text>
                  </g>
                );
              })}

              <defs>
                <linearGradient id="crimsonGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b0101" />
                  <stop offset="100%" stopColor="#b82e2e" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Gráfica 2: Estado de Pedidos y Tasa de Aprendizaje */}
        <div className="executive-card chart-card">
          <div className="card-header-flex">
            <div>
              <h3>
                Balance Operativo HIKARI
              </h3>
              <p className="card-sub-info">Distribución de pedidos y satisfacción en academia</p>
            </div>
          </div>

          <div className="operational-balance-grid">
            {/* Status Pedidos Donut/Progress */}
            <div className="balance-item">
              <h4>Estado de Pedidos</h4>
              <div className="progress-stack">
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", marginBottom: "4px" }}>
                  <span>Completados ({pedidosCompletados})</span>
                  <span style={{ color: "#16a34a", fontWeight: 700 }}>
                    {pedidos.length ? Math.round((pedidosCompletados / pedidos.length) * 100) : 0}%
                  </span>
                </div>
                <div className="mini-progress-bar">
                  <div
                    style={{
                      width: `${pedidos.length ? (pedidosCompletados / pedidos.length) * 100 : 0}%`,
                      background: "#16a34a"
                    }}
                  />
                </div>
              </div>

              <div className="progress-stack" style={{ marginTop: "1rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", marginBottom: "4px" }}>
                  <span>Pendientes ({pedidosPendientes})</span>
                  <span style={{ color: "#d97706", fontWeight: 700 }}>
                    {pedidos.length ? Math.round((pedidosPendientes / pedidos.length) * 100) : 0}%
                  </span>
                </div>
                <div className="mini-progress-bar">
                  <div
                    style={{
                      width: `${pedidos.length ? (pedidosPendientes / pedidos.length) * 100 : 0}%`,
                      background: "#d97706"
                    }}
                  />
                </div>
              </div>

              <div className="progress-stack" style={{ marginTop: "1rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", marginBottom: "4px" }}>
                  <span>Cancelados ({pedidosCancelados})</span>
                  <span style={{ color: "#dc2626", fontWeight: 700 }}>
                    {pedidos.length ? Math.round((pedidosCancelados / pedidos.length) * 100) : 0}%
                  </span>
                </div>
                <div className="mini-progress-bar">
                  <div
                    style={{
                      width: `${pedidos.length ? (pedidosCancelados / pedidos.length) * 100 : 0}%`,
                      background: "#dc2626"
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Academia Stats */}
            <div className="balance-item">
              <h4>Academia HIKARI</h4>
              <div className="kpi-stat-box">
                <span className="kpi-big-num">4.92 / 5.0</span>
                <span className="kpi-sub-label">Calificación promedio en cursos de idioma</span>
              </div>
              <p style={{ fontSize: "0.8rem", color: "#6d5e53", marginTop: "0.75rem", lineHeight: 1.4 }}>
                Los cursos interactivos con música de K-pop y anime muestran un <strong>35% mayor retención</strong> de alumnos que métodos tradicionales.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SPLIT ROW: PRODUCTOS MÁS VENDIDOS & ALERTAS DE STOCK BAJO */}
      <div className="dashboard-split-two-col">
        {/* Productos Más Vendidos */}
        <div className="executive-card">
          <div className="card-header-flex">
            <h3>
              Productos Más Vendidos
            </h3>
            <button
              type="button"
              className="link-action-btn"
              onClick={() => onNavigate("tienda", "tienda-productos")}
            >
              Ver Tienda →
            </button>
          </div>

          <div className="table-responsive">
            <table className="admin-table mini-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Ventas</th>
                  <th>Stock</th>
                </tr>
              </thead>
              <tbody>
                {productosMasVendidos.map((prod) => (
                  <tr key={prod.id}>
                    <td>
                      <div className="mini-prod-flex">
                        <img src={prod.imagen} alt={prod.nombre} className="mini-prod-thumb" />
                        <div>
                          <strong style={{ fontSize: "0.82rem", color: "#1a1615" }}>{prod.nombre}</strong>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge-role ${prod.categoria === "K-pop" ? "administrador" : "cliente"}`}>
                        {prod.categoria}
                      </span>
                    </td>
                    <td style={{ fontWeight: 700, color: "#1a1615" }}>${prod.precio.toFixed(2)}</td>
                    <td style={{ color: "#8b0101", fontWeight: 800 }}>{prod.ventas}</td>
                    <td>
                      <span style={{ color: prod.stock <= prod.stockMinimo ? "#dc2626" : "#16a34a", fontWeight: 700 }}>
                        {prod.stock} u.
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alertas de Inventario Bajo */}
        <div className="executive-card">
          <div className="card-header-flex">
            <h3>
              Alertas de Inventario Bajo
            </h3>
            <button
              type="button"
              className="link-action-btn"
              onClick={() => onNavigate("tienda", "tienda-inventario")}
            >
              Gestionar Stock →
            </button>
          </div>

          {productosStockBajo.length === 0 ? (
            <div className="admin-empty-state" style={{ padding: "2rem" }}>
              <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "#16a34a" }}>[OK - Stock en Nivel Óptimo]</span>
              <p>Todo el inventario está en niveles óptimos.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="admin-table mini-table">
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>Stock Actual</th>
                    <th>Mínimo</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {productosStockBajo.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <strong style={{ fontSize: "0.82rem", color: "#1a1615" }}>{p.nombre}</strong>
                        <div style={{ fontSize: "0.7rem", color: "#7b6b5e" }}>ID: {p.id}</div>
                      </td>
                      <td>
                        <span style={{ color: "#dc2626", fontWeight: 800, fontSize: "0.95rem" }}>
                          {p.stock}
                        </span>
                      </td>
                      <td style={{ color: "#7b6b5e" }}>{p.stockMinimo} u.</td>
                      <td>
                        <span className="badge-status suspendido">
                          Reordenar Urgente
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* SPLIT ROW: CURSOS DESTACADOS & ACTIVIDAD RECIENTE */}
      <div className="dashboard-split-two-col" style={{ marginTop: "1.5rem" }}>
        {/* Cursos Populares */}
        <div className="executive-card">
          <div className="card-header-flex">
            <h3>
              Cursos Más Demandados
            </h3>
            <button
              type="button"
              className="link-action-btn"
              onClick={() => onNavigate("academia", "academia-cursos")}
            >
              Ir a Academia →
            </button>
          </div>

          <div className="table-responsive">
            <table className="admin-table mini-table">
              <thead>
                <tr>
                  <th>Curso</th>
                  <th>Idioma</th>
                  <th>Nivel</th>
                  <th>Alumnos</th>
                </tr>
              </thead>
              <tbody>
                {cursosMasPopulares.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <strong style={{ fontSize: "0.82rem", color: "#1a1615" }}>{c.titulo}</strong>
                      <div style={{ fontSize: "0.7rem", color: "#7b6b5e" }}>{c.unidades} unidades • {c.lecciones} lecciones</div>
                    </td>
                    <td>
                      <span className={`badge-role ${c.idioma === "Japonés" ? "superadmin" : "administrador"}`}>
                        {c.idioma}
                      </span>
                    </td>
                    <td style={{ fontSize: "0.78rem", fontWeight: 600 }}>{c.nivel}</td>
                    <td style={{ color: "#16a34a", fontWeight: 800 }}>{c.alumnosActivos} activos</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Actividad Reciente de la Plataforma */}
        <div className="executive-card">
          <div className="card-header-flex">
            <h3>
              Actividad Reciente de la Plataforma
            </h3>
            <button
              type="button"
              className="link-action-btn"
              onClick={() => onNavigate("seguridad", "seguridad-cambios")}
            >
              Ver Auditoría →
            </button>
          </div>

          <div className="audit-list">
            <div className="audit-item">
              <div className="audit-item-info">
                <span className="badge-role superadmin">SU</span>
                <span>Actualización de catálogo de tienda y productos de anime.</span>
              </div>
              <span className="audit-time">Hace 15 min</span>
            </div>
            <div className="audit-item">
              <div className="audit-item-info">
                <span className="badge-role administrador">Administrador</span>
                <span>Nuevo pedido <strong>ORD-9401</strong> procesado para empaque.</span>
              </div>
              <span className="audit-time">Hace 45 min</span>
            </div>
            <div className="audit-item">
              <div className="audit-item-info">
                <span className="badge-role cliente">Academia</span>
                <span>28 estudiantes completaron el quiz de <strong>Coreano TOPIK I</strong>.</span>
              </div>
              <span className="audit-time">Hace 2 horas</span>
            </div>
            <div className="audit-item">
              <div className="audit-item-info">
                <span className="badge-role superadmin">Seguridad</span>
                <span>Inicio de sesión administrativo exitoso desde Chrome Windows.</span>
              </div>
              <span className="audit-time">Hoy 14:33</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
