import { useState, useMemo } from "react";

export default function StoreModule({
  currentSubmenu,
  productos,
  pedidos,
  cupones = [],
  onGuardarProducto,
  onEliminarProducto,
  onActualizarPedido,
  onGuardarCupon,
  onEliminarCupon,
  onShowToast
}) {
  // Búsqueda y filtros de productos
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("todos");
  const [filterStockStatus, setFilterStockStatus] = useState("todos"); // 'bajo' | 'optimo' | 'todos'

  // Estado para nuevo cupón
  const [cuponForm, setCuponForm] = useState({ code: "", discountPercent: 15, label: "" });

  // Modal para Producto (Crear / Editar)
  const [modalProducto, setModalProducto] = useState({ abierto: false, prod: null });
  const [prodForm, setProdForm] = useState({
    nombre: "",
    artista: "",
    sku: "",
    categoria: "k-pop",
    subcategoria: "Álbumes & Vinilos",
    precio: 499,
    precioAnterior: "",
    stock: 15,
    stockMinimo: 5,
    descripcion: "",
    imagen: "",
    destacado: false,
    novedad: true
  });

  // Modal para Confirmar Eliminación de Producto
  const [modalEliminar, setModalEliminar] = useState({ abierto: false, prod: null });

  // Modal para Actualizar Pedido
  const [modalPedido, setModalPedido] = useState({ abierto: false, ped: null });
  const [pedidoForm, setPedidoForm] = useState({ estado: "pendiente", envio: "preparando" });

  // Filtrado de productos
  const productosFiltrados = useMemo(() => {
    return productos.filter((p) => {
      if (searchTerm.trim()) {
        const s = searchTerm.toLowerCase();
        const matchNombre = (p.nombre || "").toLowerCase().includes(s);
        const matchSub = (p.subcategoria || "").toLowerCase().includes(s);
        if (!matchNombre && !matchSub) return false;
      }
      if (filterCategory !== "todos" && p.categoria !== filterCategory) return false;
      if (filterStockStatus === "bajo" && p.stock > p.stockMinimo) return false;
      if (filterStockStatus === "optimo" && p.stock <= p.stockMinimo) return false;
      return true;
    });
  }, [productos, searchTerm, filterCategory, filterStockStatus]);

  // Manejo de modal producto
  const abrirModalCrear = () => {
    setProdForm({
      nombre: "",
      artista: "",
      sku: `HKR-${String(Date.now()).slice(-4)}`,
      categoria: "k-pop",
      subcategoria: "Álbumes & Vinilos",
      precio: 499,
      precioAnterior: "",
      stock: 20,
      stockMinimo: 5,
      descripcion: "",
      imagen: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80",
      destacado: false,
      novedad: true
    });
    setModalProducto({ abierto: true, prod: null });
  };

  const handleCrearCupon = (e) => {
    e.preventDefault();
    const clean = cuponForm.code.trim().toUpperCase();
    if (!clean) {
      onShowToast("Ingresa un código para el cupón", "error");
      return;
    }
    onGuardarCupon?.({
      code: clean,
      discountPercent: Number(cuponForm.discountPercent) || 10,
      label: cuponForm.label.trim() || `${cuponForm.discountPercent}% OFF Promoción HIKARI`,
      activo: true
    });
    setCuponForm({ code: "", discountPercent: 15, label: "" });
    onShowToast(`Cupón ${clean} activado en la tienda`);
  };

  const abrirModalEditar = (prod) => {
    setProdForm({ ...prod });
    setModalProducto({ abierto: true, prod });
  };

  const handleSubmitProducto = (e) => {
    e.preventDefault();
    if (!prodForm.nombre.trim()) {
      onShowToast("El nombre del producto es obligatorio", "error");
      return;
    }
    onGuardarProducto(prodForm);
    onShowToast(modalProducto.prod ? "Producto actualizado" : "Producto agregado al catálogo");
    setModalProducto({ abierto: false, prod: null });
  };

  const confirmarEliminar = () => {
    if (!modalEliminar.prod) return;
    onEliminarProducto(modalEliminar.prod.id);
    onShowToast(`Producto ${modalEliminar.prod.nombre} eliminado`);
    setModalEliminar({ abierto: false, prod: null });
  };

  // Toggle rápido de destacado / novedad
  const toggleDestacado = (prod) => {
    onGuardarProducto({ ...prod, destacado: !prod.destacado });
    onShowToast(`Producto ${prod.destacado ? "removido de" : "añadido a"} destacados`);
  };

  const toggleNovedad = (prod) => {
    onGuardarProducto({ ...prod, novedad: !prod.novedad });
    onShowToast(`Producto marcado como ${prod.novedad ? "estándar" : "novedad"}`);
  };

  // Manejo de actualización de pedido
  const abrirModalPedido = (ped) => {
    setPedidoForm({ estado: ped.estado, envio: ped.envio });
    setModalPedido({ abierto: true, ped });
  };

  const handleSubmitPedido = (e) => {
    e.preventDefault();
    if (!modalPedido.ped) return;
    onActualizarPedido(modalPedido.ped.id, pedidoForm.estado, pedidoForm.envio);
    onShowToast(`Pedido ${modalPedido.ped.id} actualizado exitosamente`);
    setModalPedido({ abierto: false, ped: null });
  };

  return (
    <div className="module-container">
      {/* Header del Módulo */}
      <div className="module-header-flex">
        <div>
          <h2>
            Administración de la Tienda HIKARI
            <span className="hanko-stamp">売店 管理</span>
          </h2>
          <p>
            Control de productos oficiales de K-Pop y Anime, inventario, precios, pedidos y envíos.
          </p>
        </div>

        <button
          type="button"
          className="admin-btn-primary"
          onClick={abrirModalCrear}
        >
          Agregar Producto
        </button>
      </div>

      {/* SUBVISTA 1: CATÁLOGO DE PRODUCTOS */}
      {(currentSubmenu === "tienda-productos" || !currentSubmenu) && (
        <div className="submodule-view">
          {/* Barra de Filtros */}
          <div className="admin-filter-toolbar">
            <div className="search-box-wrapper">
              <span className="search-label">Buscar:</span>
              <input
                type="text"
                placeholder="Título, álbum, figura o subcategoría..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="admin-search-input"
              />
            </div>

            <div className="filter-controls-group">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="admin-select"
              >
                <option value="todos">Todas las Categorías</option>
                <option value="ropa">Ropa & K-Fashion</option>
                <option value="k-pop">K-Pop Oficial</option>
                <option value="anime-manga">Anime y Manga</option>
                <option value="dulces">Dulces & Snacks</option>
                <option value="accesorios">Accesorios</option>
              </select>

              <select
                value={filterStockStatus}
                onChange={(e) => setFilterStockStatus(e.target.value)}
                className="admin-select"
              >
                <option value="todos">Todo el Inventario</option>
                <option value="bajo">Stock Bajo</option>
                <option value="optimo">Stock Óptimo</option>
              </select>

              <span className="filter-count-badge">
                {productosFiltrados.length} productos
              </span>
            </div>
          </div>

          {/* Tabla de Productos */}
          <div className="admin-table-container">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>Categoría</th>
                    <th>Precio</th>
                    <th>Stock</th>
                    <th>Ventas</th>
                    <th>Insignias</th>
                    <th style={{ textAlign: "right" }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {productosFiltrados.map((p) => {
                    const esBajo = p.stock <= p.stockMinimo;

                    return (
                      <tr key={p.id}>
                        <td>
                          <div className="user-cell-content">
                            <img src={p.imagen} alt={p.nombre} className="prod-table-thumb" />
                            <div className="user-cell-info">
                              <span className="user-cell-name">{p.nombre}</span>
                              <span className="user-cell-sub">
                                ID: {p.id} • {p.subcategoria}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td>
                          <span className={`badge-role ${p.categoria === "k-pop" || p.categoria === "ropa" ? "superadmin" : "administrador"}`}>
                            {p.categoria}
                          </span>
                        </td>

                        <td>
                          <strong style={{ fontSize: "0.95rem", color: "#1a1615" }}>
                            ${Number(p.precio).toLocaleString("es-MX", { minimumFractionDigits: 2 })} MXN
                          </strong>
                        </td>

                        <td>
                          <span style={{ color: esBajo ? "#dc2626" : "#16a34a", fontWeight: 800 }}>
                            {p.stock} u.
                          </span>
                          {esBajo && (
                            <span className="badge-status suspendido" style={{ marginLeft: "6px", fontSize: "0.65rem" }}>
                              ¡Bajo!
                            </span>
                          )}
                        </td>

                        <td style={{ color: "#7b6b5e", fontWeight: 600 }}>{p.ventas || 0}</td>

                        <td>
                          <div style={{ display: "flex", gap: "0.3rem" }}>
                            <button
                              type="button"
                              onClick={() => toggleDestacado(p)}
                              className={`pill-toggle-btn ${p.destacado ? "active-gold" : ""}`}
                              title="Destacar en portada de tienda"
                            >
                              ⭐ {p.destacado ? "Destacado" : "Normal"}
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleNovedad(p)}
                              className={`pill-toggle-btn ${p.novedad ? "active-crimson" : ""}`}
                              title="Marcar como novedad"
                            >
                              {p.novedad ? "Novedad" : "Regular"}
                            </button>
                          </div>
                        </td>

                        <td>
                          <div className="table-actions-group" style={{ justifyContent: "flex-end" }}>
                            <button
                              type="button"
                              className="action-text-btn edit-btn"
                              onClick={() => abrirModalEditar(p)}
                              title="Editar producto"
                            >
                              Editar
                            </button>
                            <button
                              type="button"
                              className="action-text-btn delete-btn"
                              onClick={() => setModalEliminar({ abierto: true, prod: p })}
                              title="Eliminar producto"
                            >
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBVISTA 2: CONTROL DE INVENTARIO Y STOCK BAJO */}
      {currentSubmenu === "tienda-inventario" && (
        <div className="submodule-view">
          <div className="executive-card" style={{ marginBottom: "1.5rem" }}>
            <h3>
              Alertas de Existencias Críticas
            </h3>
            <p style={{ color: "#6d5e53", fontSize: "0.85rem", marginBottom: "1.25rem" }}>
              Productos cuyo stock actual es menor o igual al umbral mínimo de seguridad.
            </p>

            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>Stock Actual</th>
                    <th>Umbral Mínimo</th>
                    <th>Estado de Reorden</th>
                    <th>Acción Inmediata</th>
                  </tr>
                </thead>
                <tbody>
                  {productos
                    .filter((p) => p.stock <= p.stockMinimo)
                    .map((p) => (
                      <tr key={p.id}>
                        <td>
                          <strong>{p.nombre}</strong>
                          <div style={{ fontSize: "0.72rem", color: "#7b6b5e" }}>Categoría: {p.categoria} ({p.subcategoria})</div>
                        </td>
                        <td>
                          <span style={{ color: "#dc2626", fontSize: "1.1rem", fontWeight: 800 }}>
                            {p.stock}
                          </span>
                        </td>
                        <td>{p.stockMinimo} unidades</td>
                        <td>
                          <span className="badge-status suspendido">
                            Stock Crítico (Reabastecer)
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="admin-btn-secondary"
                            onClick={() => {
                              onGuardarProducto({ ...p, stock: p.stock + 20 });
                              onShowToast(`+20 unidades añadidas al inventario de ${p.nombre}`);
                            }}
                          >
                            Añadir 20 Unidades
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBVISTA 3: GESTIÓN DE PEDIDOS Y ENVÍOS */}
      {currentSubmenu === "tienda-pedidos" && (
        <div className="submodule-view">
          <div className="executive-card">
            <h3>
              Administración de Pedidos, Pagos y Devoluciones
            </h3>
            <p style={{ color: "#6d5e53", fontSize: "0.85rem", marginBottom: "1.25rem" }}>
              Monitoreo del ciclo completo de órdenes: pagos, guías de envío y reembolsos.
            </p>

            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Folio Pedido</th>
                    <th>Cliente</th>
                    <th>Artículos</th>
                    <th>Total</th>
                    <th>Estado Pedido</th>
                    <th>Estado de Pago</th>
                    <th>Envío</th>
                    <th style={{ textAlign: "right" }}>Actualizar</th>
                  </tr>
                </thead>
                <tbody>
                  {pedidos.map((ped) => (
                    <tr key={ped.id}>
                      <td>
                        <strong style={{ color: "#8b0101", fontFamily: "monospace" }}>{ped.id}</strong>
                        <div style={{ fontSize: "0.72rem", color: "#7b6b5e" }}>{ped.fecha}</div>
                      </td>

                      <td>
                        <strong>{ped.cliente}</strong>
                        <div style={{ fontSize: "0.72rem", color: "#7b6b5e" }}>{ped.correo}</div>
                      </td>

                      <td style={{ fontSize: "0.82rem" }}>{ped.articulos}</td>

                      <td>
                        <strong style={{ color: "#1a1615" }}>${Number(ped.total).toFixed(2)}</strong>
                      </td>

                      <td>
                        <span className={`badge-status ${ped.estado === "completado" ? "activo" : ped.estado === "cancelado" ? "suspendido" : "inactivo"}`}>
                          ● {ped.estado}
                        </span>
                      </td>

                      <td>
                        <span className={`badge-role ${ped.pago === "pagado" ? "cliente" : "superadmin"}`}>
                          {ped.pago}
                        </span>
                      </td>

                      <td>
                        <span style={{ fontWeight: 600, fontSize: "0.85rem", color: "#5a4b3f" }}>
                          {ped.envio}
                        </span>
                      </td>

                      <td style={{ textAlign: "right" }}>
                        <button
                          type="button"
                          className="action-text-btn edit-btn"
                          onClick={() => abrirModalPedido(ped)}
                        >
                          Modificar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBVISTA 4: CUPONES DE DESCUENTO EN VIVO */}
      {currentSubmenu === "tienda-cupones" && (
        <div className="submodule-view">
          <div className="executive-card" style={{ marginBottom: "1.5rem" }}>
            <h3>Crear Nuevo Cupón de Tienda</h3>
            <p style={{ color: "#6d5e53", fontSize: "0.85rem", marginBottom: "1rem" }}>
              Los cupones activos se pueden aplicar inmediatamente en el carrito de compras y en el checkout.
            </p>
            <form onSubmit={handleCrearCupon} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.85rem", alignItems: "end" }}>
              <div className="modal-form-group" style={{ marginBottom: 0 }}>
                <label>Código del Cupón</label>
                <input
                  type="text"
                  className="modal-input"
                  placeholder="Ej. BTS20"
                  value={cuponForm.code}
                  onChange={(e) => setCuponForm({ ...cuponForm, code: e.target.value.toUpperCase() })}
                />
              </div>
              <div className="modal-form-group" style={{ marginBottom: 0 }}>
                <label>Descuento (%)</label>
                <input
                  type="number"
                  min={1}
                  max={90}
                  className="modal-input"
                  value={cuponForm.discountPercent}
                  onChange={(e) => setCuponForm({ ...cuponForm, discountPercent: parseInt(e.target.value, 10) || 10 })}
                />
              </div>
              <div className="modal-form-group" style={{ marginBottom: 0 }}>
                <label>Etiqueta / Descripción</label>
                <input
                  type="text"
                  className="modal-input"
                  placeholder="Ej. Promo especial K-Pop"
                  value={cuponForm.label}
                  onChange={(e) => setCuponForm({ ...cuponForm, label: e.target.value })}
                />
              </div>
              <button type="submit" className="admin-btn-primary">
                Activar Cupón
              </button>
            </form>
          </div>

          <div className="admin-table-container">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Descuento</th>
                    <th>Descripción</th>
                    <th>Estado</th>
                    <th style={{ textAlign: "right" }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {cupones.map((c) => (
                    <tr key={c.id}>
                      <td><strong style={{ fontFamily: "monospace", fontSize: "0.95rem" }}>{c.code}</strong></td>
                      <td><span className="pill-badge-crimson">-{c.discountPercent}%</span></td>
                      <td>{c.label}</td>
                      <td>
                        <button
                          type="button"
                          className={`badge-status ${c.activo !== false ? "activo" : "inactivo"}`}
                          onClick={() => {
                            onGuardarCupon?.({ ...c, activo: c.activo === false });
                            onShowToast(`Cupón ${c.code} ${c.activo === false ? "activado" : "desactivado"}`);
                          }}
                          style={{ cursor: "pointer", border: "none" }}
                        >
                          {c.activo !== false ? "Activo" : "Inactivo"}
                        </button>
                      </td>
                      <td style={{ textAlign: "right" }}>
                        <button
                          type="button"
                          className="action-btn-sm danger"
                          onClick={() => {
                            onEliminarCupon?.(c.id);
                            onShowToast(`Cupón ${c.code} eliminado`);
                          }}
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBVISTA 5: DESTACADOS & NOVEDADES */}
      {currentSubmenu === "tienda-destacados" && (
        <div className="submodule-view">
          <div className="executive-card">
            <h3>
              Productos Destacados y Novedades del Ecosistema
            </h3>
            <p style={{ color: "#6d5e53", fontSize: "0.85rem", marginBottom: "1.25rem" }}>
              Configuración de los banners principales de la tienda y lanzamientos destacados.
            </p>

            <div className="destacados-grid">
              {productos.filter((p) => p.destacado || p.novedad).map((p) => (
                <div key={p.id} className="destacado-card">
                  <img src={p.imagen} alt={p.nombre} className="destacado-thumb" />
                  <div className="destacado-body">
                    <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.4rem" }}>
                      {p.destacado && <span className="pill-badge-gold">Destacado</span>}
                      {p.novedad && <span className="pill-badge-crimson">Novedad</span>}
                    </div>
                    <h4>{p.nombre}</h4>
                    <p>${Number(p.precio).toFixed(2)} • {p.stock} disponibles</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: CREAR / EDITAR PRODUCTO
          ===================================================================== */}
      {modalProducto.abierto && (
        <div className="admin-modal-backdrop" onClick={() => setModalProducto({ abierto: false, prod: null })}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>
                {modalProducto.prod ? "Editar Producto" : "Nuevo Producto"}
              </h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setModalProducto({ abierto: false, prod: null })}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitProducto}>
              <div className="admin-modal-body">
                <div className="modal-form-group">
                  <label>Nombre del Producto</label>
                  <input
                    type="text"
                    required
                    className="modal-input"
                    placeholder="Ej. Stray Kids Lightstick Ver. 2"
                    value={prodForm.nombre}
                    onChange={(e) => setProdForm({ ...prodForm, nombre: e.target.value })}
                  />
                </div>

                <div className="modal-row-split">
                  <div className="modal-form-group">
                    <label>Categoría Oficial</label>
                    <select
                      className="modal-input"
                      value={prodForm.categoria}
                      onChange={(e) => setProdForm({ ...prodForm, categoria: e.target.value })}
                    >
                      <option value="ropa">Ropa & K-Fashion</option>
                      <option value="k-pop">K-Pop Oficial</option>
                      <option value="anime-manga">Anime y Manga</option>
                      <option value="dulces">Dulces & Snacks</option>
                      <option value="accesorios">Accesorios</option>
                    </select>
                  </div>

                  <div className="modal-form-group">
                    <label>Subcategoría</label>
                    <input
                      type="text"
                      className="modal-input"
                      placeholder="Playeras, Álbumes, Figuras, Snacks..."
                      value={prodForm.subcategoria}
                      onChange={(e) => setProdForm({ ...prodForm, subcategoria: e.target.value })}
                    />
                  </div>
                </div>

                <div className="modal-row-split">
                  <div className="modal-form-group">
                    <label>Artista / Franquicia</label>
                    <input
                      type="text"
                      className="modal-input"
                      placeholder="Ej. BTS, Stray Kids, One Piece..."
                      value={prodForm.artista || ""}
                      onChange={(e) => setProdForm({ ...prodForm, artista: e.target.value })}
                    />
                  </div>

                  <div className="modal-form-group">
                    <label>SKU / Código</label>
                    <input
                      type="text"
                      className="modal-input"
                      placeholder="Ej. HKR-KPOP-01"
                      value={prodForm.sku || ""}
                      onChange={(e) => setProdForm({ ...prodForm, sku: e.target.value })}
                    />
                  </div>
                </div>

                <div className="modal-row-split">
                  <div className="modal-form-group">
                    <label>Precio ($MXN)</label>
                    <input
                      type="number"
                      step="1"
                      required
                      className="modal-input"
                      value={prodForm.precio}
                      onChange={(e) => setProdForm({ ...prodForm, precio: parseFloat(e.target.value) || 0 })}
                    />
                  </div>

                  <div className="modal-form-group">
                    <label>Stock Disponible</label>
                    <input
                      type="number"
                      required
                      className="modal-input"
                      value={prodForm.stock}
                      onChange={(e) => setProdForm({ ...prodForm, stock: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                </div>

                <div className="modal-form-group">
                  <label>Umbral Mínimo para Alerta de Stock</label>
                  <input
                    type="number"
                    className="modal-input"
                    value={prodForm.stockMinimo}
                    onChange={(e) => setProdForm({ ...prodForm, stockMinimo: parseInt(e.target.value) || 0 })}
                  />
                </div>

                <div className="modal-form-group">
                  <label>URL de Imagen del Producto</label>
                  <input
                    type="url"
                    className="modal-input"
                    placeholder="https://..."
                    value={prodForm.imagen}
                    onChange={(e) => setProdForm({ ...prodForm, imagen: e.target.value })}
                  />
                </div>

                <div className="modal-form-group">
                  <label>Descripción</label>
                  <textarea
                    rows={2}
                    className="modal-input"
                    placeholder="Detalles de la edición, inclusiones..."
                    value={prodForm.descripcion}
                    onChange={(e) => setProdForm({ ...prodForm, descripcion: e.target.value })}
                  />
                </div>

                <div style={{ display: "flex", gap: "1.5rem", marginTop: "0.5rem" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.82rem", cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={prodForm.destacado}
                      onChange={(e) => setProdForm({ ...prodForm, destacado: e.target.checked })}
                    />
                    Destacado en Portada
                  </label>
                  <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.82rem", cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={prodForm.novedad}
                      onChange={(e) => setProdForm({ ...prodForm, novedad: e.target.checked })}
                    />
                    Marcar como Novedad
                  </label>
                </div>
              </div>

              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="admin-btn-secondary"
                  onClick={() => setModalProducto({ abierto: false, prod: null })}
                >
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  {modalProducto.prod ? "Guardar Cambios" : "Crear Producto"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: ACTUALIZAR PEDIDO
          ===================================================================== */}
      {modalPedido.abierto && (
        <div className="admin-modal-backdrop" onClick={() => setModalPedido({ abierto: false, ped: null })}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>
                Actualizar Pedido {modalPedido.ped?.id}
              </h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setModalPedido({ abierto: false, ped: null })}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitPedido}>
              <div className="admin-modal-body">
                <div className="modal-form-group">
                  <label>Estado del Pedido</label>
                  <select
                    className="modal-input"
                    value={pedidoForm.estado}
                    onChange={(e) => setPedidoForm({ ...pedidoForm, estado: e.target.value })}
                  >
                    <option value="pendiente">Pendiente</option>
                    <option value="completado">Completado</option>
                    <option value="cancelado">Cancelado</option>
                  </select>
                </div>

                <div className="modal-form-group">
                  <label>Estado de Envío / Logística</label>
                  <select
                    className="modal-input"
                    value={pedidoForm.envio}
                    onChange={(e) => setPedidoForm({ ...pedidoForm, envio: e.target.value })}
                  >
                    <option value="preparando">Preparando en Almacén</option>
                    <option value="enviado">Enviado con Paquetería</option>
                    <option value="entregado">Entregado al Cliente</option>
                    <option value="devuelto">Devuelto / Reembolso</option>
                  </select>
                </div>
              </div>

              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="admin-btn-secondary"
                  onClick={() => setModalPedido({ abierto: false, ped: null })}
                >
                  Cancelar
                </button>
                <button type="submit" className="admin-btn-primary">
                  Guardar Estado
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: CONFIRMAR ELIMINACIÓN DE PRODUCTO
          ===================================================================== */}
      {modalEliminar.abierto && (
        <div className="admin-modal-backdrop" onClick={() => setModalEliminar({ abierto: false, prod: null })}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3 style={{ color: "#dc2626" }}>
                Eliminar Producto
              </h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setModalEliminar({ abierto: false, prod: null })}
              >
                ✕
              </button>
            </div>

            <div className="admin-modal-body">
              <p style={{ fontSize: "0.9rem", color: "#1a1615", fontWeight: 500 }}>
                ¿Confirmas que deseas eliminar del catálogo de HIKARI este producto?
              </p>
              <div style={{ background: "#fef2f2", border: "1px solid #fecaca", padding: "0.85rem", borderRadius: "6px" }}>
                <div><strong>Producto:</strong> {modalEliminar.prod?.nombre}</div>
                <div><strong>Categoría:</strong> {modalEliminar.prod?.categoria}</div>
                <div><strong>Precio:</strong> ${modalEliminar.prod?.precio}</div>
              </div>
            </div>

            <div className="admin-modal-footer">
              <button
                type="button"
                className="admin-btn-secondary"
                onClick={() => setModalEliminar({ abierto: false, prod: null })}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="admin-btn-logout"
                onClick={confirmarEliminar}
              >
                Sí, Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
