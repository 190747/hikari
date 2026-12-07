import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { EcosystemService } from "../../services/hikariEcosystemService";
import ProductCard from "./ProductCard";
import HikariCardPromoBanner from "./HikariCardPromoBanner";
import StoreNewArrivalsBanner from "./StoreNewArrivalsBanner";
import FoodBanner from "./FoodBanner";
import AnimeBanner from "./AnimeBanner";
import KpopBanner from "./KpopBanner";
import { CATEGORIAS } from "./storeConfig";
import { useToast } from "./useToast";

const ORDENES = {
  relevancia: (a, b) => (b.destacado ? 1 : 0) - (a.destacado ? 1 : 0) || (b.ventas || 0) - (a.ventas || 0),
  "precio-asc": (a, b) => a.precio - b.precio,
  "precio-desc": (a, b) => b.precio - a.precio,
  novedades: (a, b) => (b.novedad ? 1 : 0) - (a.novedad ? 1 : 0)
};

// Función de correspondencia de sección flexible
function matchSection(prodCategory, targetSection) {
  if (!targetSection || targetSection === "todos") return true;
  const p = (prodCategory || "").toLowerCase().trim();
  const t = targetSection.toLowerCase().trim();

  if (t === "ropa") {
    return p === "ropa";
  }
  if (t === "k-pop" || t === "kpop") {
    return p === "k-pop" || p === "kpop";
  }
  if (t === "anime-manga" || t === "anime y manga" || t === "anime") {
    return p === "anime" || p === "manga" || p === "anime-manga" || p === "anime y manga";
  }
  if (t === "dulces" || t === "snacks") {
    return p === "dulces" || p === "snacks";
  }
  if (t === "accesorios") {
    return p === "accesorios";
  }
  return p === t;
}

export default function CatalogPage({ initialCategory = null }) {
  const productos = useMemo(() => EcosystemService.getProductos(), []);
  const [searchParams, setSearchParams] = useSearchParams();

  const urlSection = searchParams.get("seccion") || searchParams.get("cat") || initialCategory;
  const [categoria, setCategoria] = useState(urlSection || "todos");
  const [busqueda, setBusqueda] = useState("");
  const [orden, setOrden] = useState("relevancia");
  const { toast, showToast } = useToast();

  // Sincronizar si cambia el parámetro de URL
  useEffect(() => {
    const nextCat = urlSection || "todos";
    if (nextCat !== categoria) {
      setCategoria(nextCat);
    }
  }, [urlSection]);

  const handleSelectCategoria = (catVal) => {
    setCategoria(catVal);
    if (catVal === "todos") {
      searchParams.delete("seccion");
      searchParams.delete("cat");
      setSearchParams(searchParams);
    } else {
      setSearchParams({ seccion: catVal });
    }
  };

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return productos
      .filter((p) => matchSection(p.categoria, categoria))
      .filter(
        (p) =>
          !q ||
          p.nombre.toLowerCase().includes(q) ||
          (p.subcategoria || "").toLowerCase().includes(q) ||
          (p.artista || "").toLowerCase().includes(q) ||
          (p.sku || "").toLowerCase().includes(q)
      )
      .sort(ORDENES[orden]);
  }, [productos, categoria, busqueda, orden]);

  const catActual = CATEGORIAS.find((c) => c.value === categoria) || CATEGORIAS[0];
  const isPendingSection = (categoria === "dulces" || categoria === "accesorios") && filtrados.length === 0;
  const isCatalogo = (!urlSection || urlSection === "todos" || urlSection === "catalogo") && (categoria === "todos" || categoria === "catalogo");

  return (
    <section className="st-section">
      {/* El video de la tarjeta aparece EXCLUSIVAMENTE cuando el usuario selecciona Catálogo */}
      {isCatalogo && (
        <HikariCardPromoBanner
          onAdded={(prod) => showToast(`"${prod.nombre}" añadida al carrito`)}
        />
      )}

      {/* El banner de Lo Nuevo / Drop j-hope aparece cuando el usuario selecciona la sección Ropa */}
      {categoria === "ropa" && (
        <StoreNewArrivalsBanner />
      )}

      {/* Banner Principal de Comida (OREO x BTS) al inicio de la sección Dulces/Comida */}
      {categoria === "dulces" && (
        <FoodBanner variant="oreo" />
      )}

      {/* Banner Responsivo de Anime y Manga (One Piece PC / Chainsaw Man Celular) */}
      {categoria === "anime-manga" && (
        <AnimeBanner />
      )}

      {/* Banner Principal de K-Pop (BTS Colección Oficial) */}
      {categoria === "k-pop" && (
        <KpopBanner variant="bts" />
      )}

      {/* Barra de Búsqueda y Ordenamiento */}
      <div className="st-toolbar">
        <div className="st-search-wrapper">
          <svg className="st-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            className="st-input st-search-input"
            placeholder={`Buscar en ${catActual.label.toLowerCase()} por nombre, artista o SKU...`}
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        <div className="st-toolbar-right">
          <select className="st-input st-select" value={orden} onChange={(e) => setOrden(e.target.value)}>
            <option value="relevancia">Relevancia / Destacados</option>
            <option value="novedades">Novedades recién llegadas</option>
            <option value="precio-asc">Precio: menor a mayor</option>
            <option value="precio-desc">Precio: mayor a menor</option>
          </select>
        </div>
      </div>

      <div className="st-catalog-count-bar">
        <span>
          Mostrando <strong>{filtrados.length}</strong> {filtrados.length === 1 ? "artículo" : "artículos"} en <strong>{catActual.label}</strong>
        </span>
      </div>

      {/* Estado: Sección Próximamente (Dulces / Accesorios) */}
      {isPendingSection ? (
        <div className="st-coming-soon-card">
          <span className="st-coming-soon-emoji">{catActual.icon}</span>
          <h2 className="st-coming-soon-heading">Sección {catActual.label} · Próximamente</h2>
          <p className="st-coming-soon-text">
            Estamos preparando el catálogo de {catActual.label.toLowerCase()} importados directamente de Corea del Sur y Japón con la mejor calidad.
          </p>
          <div style={{ marginTop: "1.2rem", display: "flex", gap: "0.85rem", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              type="button"
              className="st-btn-primary"
              onClick={() => handleSelectCategoria("ropa")}
            >
              Ver Sección de Ropa 👕
            </button>
            <button
              type="button"
              className="st-btn-secondary"
              onClick={() => handleSelectCategoria("todos")}
            >
              Explorar Catálogo Completo ✨
            </button>
          </div>
        </div>
      ) : filtrados.length === 0 ? (
        /* Estado: Sin resultados con filtro actual */
        <div className="st-empty-box">
          <p className="st-empty-title">No se encontraron artículos en esta búsqueda</p>
          <p className="st-empty-desc">Intenta buscando con otra palabra o restablece los filtros de sección.</p>
          <button
            type="button"
            className="st-btn-secondary"
            onClick={() => { handleSelectCategoria("todos"); setBusqueda(""); }}
          >
            Limpiar filtros y ver todo
          </button>
        </div>
      ) : (categoria === "dulces" || categoria === "k-pop") ? (
        /* Grilla con Banners distribuidos por toda la sección (Comida o K-Pop) */
        <>
          <div className="st-grid">
            {filtrados.slice(0, 4).map((p) => (
              <ProductCard
                key={p.id}
                prod={p}
                onAdded={(prod) => showToast(`"${prod.nombre}" añadido al carrito`)}
              />
            ))}
          </div>

          {categoria === "dulces" ? (
            <FoodBanner variant="aespa" />
          ) : (
            <KpopBanner variant="ateez" />
          )}

          {filtrados.length > 4 && (
            <div className="st-grid">
              {filtrados.slice(4).map((p) => (
                <ProductCard
                  key={p.id}
                  prod={p}
                  onAdded={(prod) => showToast(`"${prod.nombre}" añadido al carrito`)}
                />
              ))}
            </div>
          )}
        </>
      ) : (
        /* Grilla de Productos Oficiales */
        <div className="st-grid">
          {filtrados.map((p) => (
            <ProductCard
              key={p.id}
              prod={p}
              onAdded={(prod) => showToast(`"${prod.nombre}" añadido al carrito`)}
            />
          ))}
        </div>
      )}

      {toast && <div className="st-toast">{toast}</div>}
    </section>
  );
}
