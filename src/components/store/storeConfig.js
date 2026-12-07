// =============================================================================
// HIKARI STORE - Configuración y utilidades
// =============================================================================

export const STORE_BASE = "/tienda";

// Secciones oficiales de la tienda HIKARI
export const CATEGORIAS = [
  {
    value: "todos",
    label: "Todo",
    icon: "✨",
    title: "Colección Oficial HIKARI",
    desc: "Explora lo más selecto en moda K-Fashion, K-Pop, anime, manga, dulces y coleccionables importados."
  },
  {
    value: "ropa",
    label: "Ropa",
    icon: "👕",
    title: "Sección Ropa & K-Fashion",
    desc: "Playeras vintage bootleg 90s, chamarras oversize distressed de BTS, moda K-Pop y streetwear japonés Harajuku."
  },
  {
    value: "k-pop",
    label: "K-Pop",
    icon: "🎵",
    title: "Sección K-Pop Oficial",
    desc: "Álbumes originales, lightsticks oficiales y artículos conmemorativos de tus agrupaciones favoritas."
  },
  {
    value: "anime-manga",
    label: "Anime y Manga",
    icon: "⚔️",
    title: "Sección Anime y Manga",
    desc: "Mangas oficiales en español, figuras de colección y artículos exclusivos de tus series favoritas."
  },
  {
    value: "dulces",
    label: "Dulces",
    icon: "🍬",
    title: "Sección Dulces & Snacks Asiáticos",
    desc: "Pockys, mochis artesanales, galletas Oreo x BTS, salsa Buldak Carbonara y bebidas tradicionales importadas de Japón y Corea del Sur."
  },
  {
    value: "accesorios",
    label: "Accesorios",
    icon: "🎒",
    title: "Sección Accesorios & Coleccionables",
    desc: "Peluches oficiales BT21, sombreros reversibles, llaveros de felpa SKZOO, llaveros acrílicos y tarjetas HIKARI."
  }
];

// Enlaces de navegación con secciones temáticas
export const STORE_NAV_LINKS = [
  { to: STORE_BASE, label: "Catálogo", end: true },
  { to: `${STORE_BASE}?seccion=ropa`, label: "Ropa", section: "ropa" },
  { to: `${STORE_BASE}?seccion=k-pop`, label: "K-Pop", section: "k-pop" },
  { to: `${STORE_BASE}?seccion=anime-manga`, label: "Anime y Manga", section: "anime-manga" },
  { to: `${STORE_BASE}?seccion=dulces`, label: "Dulces", section: "dulces" },
  { to: `${STORE_BASE}?seccion=accesorios`, label: "Accesorios", section: "accesorios" },
  { to: "/noticias", label: "Idols News", highlight: true },
  { to: `${STORE_BASE}/carrito`, label: "Carrito", cart: true },
  { to: `${STORE_BASE}/mis-pedidos`, label: "Mis pedidos", auth: true }
];

export const ENVIO_GRATIS_DESDE = 999;
export const COSTO_ENVIO = 120.00;

export const fmtPrice = (n) => {
  const num = Number(n || 0);
  return `$${num.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MXN`;
};

export const calcularEnvio = (subtotal) =>
  subtotal === 0 || subtotal >= ENVIO_GRATIS_DESDE ? 0 : COSTO_ENVIO;

export const ESTADO_ENVIO = {
  preparando: "Preparando en almacén",
  enviado: "En camino",
  entregado: "Entregado",
  devuelto: "Devuelto / Reembolso"
};

