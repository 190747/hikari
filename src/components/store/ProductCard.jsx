import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { STORE_BASE, fmtPrice } from "./storeConfig";

export default function ProductCard({ prod, onAdded }) {
  const { addItem } = useCart();
  const agotado = prod.stock <= 0;

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(prod);
    onAdded?.(prod);
  };

  return (
    <article className="st-card">
      <Link to={`${STORE_BASE}/producto/${prod.id}`} className="st-card-img">
        <div className="st-card-media-box">
          <img src={prod.imagen} alt={prod.nombre} loading="lazy" decoding="async" />
        </div>
        <div className="st-card-badges">
          {prod.novedad && <span className="st-tag-new">NEW</span>}
          {prod.destacado && !prod.novedad && <span className="st-tag-hot">BEST</span>}
        </div>
      </Link>
      <div className="st-card-body">
        <span className="st-card-cat">{prod.categoria} · {prod.subcategoria}</span>
        <Link to={`${STORE_BASE}/producto/${prod.id}`} className="st-card-title">
          {prod.nombre}
        </Link>
        <div className="st-card-foot">
          <span className="st-card-price">{fmtPrice(prod.precio)}</span>
          <button
            type="button"
            className="st-btn-add"
            onClick={handleAdd}
            disabled={agotado}
            title={agotado ? "Sin stock" : "Agregar al carrito"}
          >
            {agotado ? "Agotado" : "Agregar"}
          </button>
        </div>
      </div>
    </article>
  );
}

