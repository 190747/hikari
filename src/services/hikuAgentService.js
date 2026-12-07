/**
 * =============================================================================
 * HIKARI — Servicio de Comunicación del Agente Integral HIKU (Gemini AI + Motor Local)
 * =============================================================================
 * Maneja la interacción en tiempo real con HIKU en cualquier sección del ecosistema.
 * Conecta con catálogo real, cupones activos, pedidos del usuario y respaldo local.
 */
import { EcosystemService } from "./hikariEcosystemService";
import { fmtPrice } from "../components/store/storeConfig";

export const HIKU_KNOWLEDGE = {
  codigoDescuento: "HIKARI40",
  porcentajeDescuento: "40%",
  diasEntregaEstandar: "2 a 4 días hábiles",
  diasEntregaExpress: "1 a 2 días hábiles",
  costoEnvioEstandar: "$120.00 MXN",
  envioGratisDesde: "$999.00 MXN",
  paqueterias: ["Estafeta", "DHL Express", "FedEx"],
  soporteEmail: "admon.y.sistemas.md@gmail.com"
};

const STOP_WORDS = new Set([
  "hola", "hiku", "quiero", "tienes", "tienen", "algo", "para", "como", "cual", "cuál",
  "cuales", "cuáles", "cuesta", "precio", "precios", "comprar", "ver", "buscar", "busco",
  "recomienda", "recomiendas", "recomendacion", "menos", "mas", "más", "pesos", "mxn",
  "con", "sin", "sobre", "tienda", "hikari", "uno", "una", "unos", "unas", "que", "qué",
  "por", "favor", "dime", "muestrame", "muéstrame", "producto", "productos", "hay"
]);

/**
 * Busca productos reales en el catálogo vivo de EcosystemService
 */
export function buscarProductosInteligente(mensaje = "") {
  const query = mensaje.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const productos = EcosystemService.getProductos() || [];

  // Detectar límite de precio (ej. "menos de 500", "bajo 400", "< 600")
  const priceMatch = query.match(/(?:menos de|bajo|maximo|hasta|<)\s*\$?\s*(\d{2,5})/i);
  const maxPrice = priceMatch ? Number(priceMatch[1]) : null;

  // Mapeo de intención de categoría
  let catFilter = null;
  if (/ropa|chamarra|hoodie|playera|camisa|tenis|sudadera|vestir|k-fashion/.test(query)) catFilter = "ropa";
  else if (/k-pop|kpop|album|álbum|lightstick|vinilo|bts|ateez|stray|blackpink|army|agust/.test(query)) catFilter = "k-pop";
  else if (/anime|manga|figura|one piece|luffy|nami|zoro|ace|naruto|dragon ball|sakura|blue lock/.test(query)) catFilter = "anime-manga";
  else if (/dulce|snack|comida|mochi|pocky|buldak|soju|oreo|galleta|bebida|ramen/.test(query)) catFilter = "dulces";
  else if (/accesorio|peluche|llavero|gorro|sombrero|tarjeta|gift card|bt21|skzoo/.test(query)) catFilter = "accesorios";

  const tokens = query
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !STOP_WORDS.has(t));

  return productos
    .filter((p) => (maxPrice !== null ? Number(p.precio) <= maxPrice : true))
    .map((p) => {
      const haystack = `${p.nombre || ""} ${p.artista || ""} ${p.categoria || ""} ${p.subcategoria || ""} ${p.descripcion || ""}`
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

      let score = 0;
      if (catFilter && p.categoria === catFilter) score += 4;
      for (const tk of tokens) {
        if (haystack.includes(tk)) score += 3;
      }
      if (maxPrice !== null && tokens.length === 0 && !catFilter) score += 2;
      if (p.destacado) score += 0.5;
      if (Number(p.stock) > 0) score += 0.5;
      return { p, score };
    })
    .filter((item) => item.score >= 3 || (maxPrice !== null && item.score >= 2))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ p }) => ({
      id: p.id,
      nombre: p.nombre,
      precio: p.precio,
      imagen: p.imagen,
      stock: p.stock,
      categoria: p.categoria,
      subcategoria: p.subcategoria
    }));
}

/**
 * Motor de Respuestas de Respaldo Local Inteligente conectado a datos reales
 */
export function responderLocalmente(mensaje, rutaActual = "/", nombreUsuario = "Amigo", extraContext = {}) {
  const query = mensaje.toLowerCase().trim();
  const matchedProducts = buscarProductosInteligente(mensaje);

  // 1. Descuento / Cupones reales activos en tienda
  if (/descuento|cupon|cupón|codigo|código|rebaja|oferta|promocion|promoción|40%/i.test(query)) {
    const cuponesActivos = (EcosystemService.getCupones() || []).filter((c) => c.activo !== false);
    const listaCupones = cuponesActivos
      .slice(0, 4)
      .map((c) => `• **${c.code}** (${c.discountPercent}% OFF) — ${c.label}`)
      .join("\n");

    return {
      reply: `¡Claro que sí, ${nombreUsuario}! 🐾✨

Estos son los cupones activos que puedes aplicar ahorita mismo en tu [Carrito de Compras](/tienda/carrito):

${listaCupones || "• **HIKARI40** (40% OFF) — Nuevo Usuario"}

Solo escríbelo en la casilla de cupón antes de pagar.`,
      products: matchedProducts
    };
  }

  // 2. Carrito actual del usuario
  if (/carrito|mi bolsa|cuanto llevo|cuánto llevo|envio gratis|envío gratis/i.test(query) && !/agregar|producto/i.test(query)) {
    const count = Number(extraContext.cartCount) || 0;
    const sub = Number(extraContext.cartSubtotal) || 0;
    const faltaGratis = Math.max(0, 999 - sub);

    if (count === 0) {
      return {
        reply: `Tu carrito está vacío por ahora, ${nombreUsuario} 🛍️🐾

Recuerda que al juntar **$999.00 MXN** el **envío es totalmente gratis** a todo México (y puedes usar **HIKARI40**). ¿Quieres que te recomiende algo de Ropa, K-Pop, Anime o Dulces?`,
        products: matchedProducts
      };
    }

    return {
      reply: `Actualmente llevas **${count} artículo(s)** en tu carrito por **${fmtPrice(sub)}** 🛍️✨

${faltaGratis > 0 ? `Te faltan **${fmtPrice(faltaGratis)}** para alcanzar **envío gratis** (desde $999 MXN).` : "¡Felicidades! Ya alcanzaste **envío gratis** 🎉"}

Puedes revisar o pagar aquí: [Ir a mi Carrito](/tienda/carrito).`,
      products: []
    };
  }

  // 3. Mis Pedidos reales / Rastrear / Ticket
  if (/pedido|pedidos|ticket|comprobante|donde esta mi compra|dónde está mi compra|folio/i.test(query)) {
    const userOrders = extraContext.uid ? EcosystemService.getPedidosPorUsuario(extraContext.uid) : [];
    if (userOrders.length > 0) {
      const ultimo = userOrders[0];
      return {
        reply: `¡Encontré tu pedido más reciente, ${nombreUsuario}! 📦🐾

• **Folio:** \`${ultimo.id}\`
• **Estado:** ${ultimo.estado} (${ultimo.envio || "preparando"})
• **Total:** ${fmtPrice(ultimo.total)}
• **Método de pago:** ${ultimo.metodoPago}

Puedes ver tu ticket digital completo y todos tus folios en [Mis Pedidos](/tienda/mis-pedidos).`,
        products: []
      };
    }

    return {
      reply: `¡Es muy fácil revisar tus compras, ${nombreUsuario}! 📄🐾

Al realizar cualquier compra se genera tu comprobante oficial con Folio (#ORD-XXXXXX). Puedes consultar tus pedidos y tickets en [Mis Pedidos](/tienda/mis-pedidos) o desde tu [Perfil](/perfil).`,
      products: []
    };
  }

  // 4. Búsqueda inteligente en catálogo real (por artista, categoría, producto o presupuesto)
  if (matchedProducts.length > 0) {
    return {
      reply: `¡Mira lo que encontré para ti en el catálogo oficial de **HIKARI Shop**, ${nombreUsuario}! 🛍️🐾

Aquí tienes las mejores coincidencias (puedes ver el detalle o agregarlo directo al carrito):`,
      products: matchedProducts
    };
  }

  // 5. Envíos / Días de entrega
  if (/envio|envío|entrega|tiempo|cuanto tarda|cuándo llega|cuando llega|paqueteria|paquetería|dias|días|tardan/i.test(query)) {
    return {
      reply: `¡Con mucho gusto te informo sobre nuestros envíos, ${nombreUsuario}! 📦🐾

Nuestros tiempos de entrega para todo México son:
• **Envío Estándar Nacional:** **2 a 4 días hábiles** (CDMX, Guadalajara, Monterrey, Morelia, etc.).
• **Envío Express:** **1 a 2 días hábiles**.
• **Paqueterías aliadas:** **Estafeta, DHL Express y FedEx** con guía en tiempo real.
• **Costo:** $120.00 MXN o **GRATIS desde $999.00 MXN**.`,
      products: []
    };
  }

  // 6. Academia / Coreano / Japonés
  if (/coreano|hangul|japones|japonés|hiragana|katakana|kanji|curso|aprender|clase|como se dice|cómo se dice/i.test(query)) {
    return {
      reply: `¡Bienvenido a **HIKARI Academy**! ⛩️📚

Aquí puedes estudiar con lecciones interactivas y **HIKU Sensei**:
• **Coreano (한국어):** Hangul, pronunciación y frases (ej. *안녕하세요* = Hola, *감사합니다* = Gracias).
• **Japonés (日本語):** Hiragana, Katakana y Kanji (ej. *こんにちは* = Hola, *ありがとう* = Gracias).
• **Music Learning:** Practica con letras sincronizadas de BTS, Jungkook y Stray Kids.

Empieza aquí: [Ir a HIKARI Academy](/academia). 🐾`,
      products: []
    };
  }

  // 7. Noticias de Idols / Moda
  if (/noticia|noticias|idol|idols|jungkook|jung kook|j-hope|jhope|felix|calvin klein|samsung|dior|adidas/i.test(query)) {
    return {
      reply: `¡En **Idols News** tenemos las campañas y noticias más recientes de K-Pop y moda! 📸✨

• **Jung Kook (BTS) × Calvin Klein:** "The JK Effect"
• **j-hope (BTS) × Samsung Galaxy:** "Beyond Limits"
• **Felix (Stray Kids) × Dior & Adidas**

Explóralo en [Idols News](/noticias). 🐾`,
      products: []
    };
  }

  // 8. Quién eres / HIKU
  if (/quien eres|quién eres|tu nombre|como te llamas|cómo te llamas|hiku|kiki/i.test(query)) {
    return {
      reply: `¡Hola! Soy **HIKU** 🐾🐶, tu asistente integral de **HIKARI**.

Puedo ayudarte en tiempo real a:
• Buscar productos reales del catálogo (por artista, categoría o presupuesto) y agregarlos a tu carrito.
• Consultar tus cupones activos (**HIKARI40**) y el estado de tus pedidos.
• Resolver dudas de **Coreano**, **Japonés** y noticias de **Idols News**.

¿Qué te gustaría buscar o aprender hoy? ✨`,
      products: []
    };
  }

  // 9. Respuesta general cordial
  return {
    reply: `¡Hola, ${nombreUsuario}! Soy **HIKU** 🐾✨

Puedes preguntarme cosas específicas como:
• *"¿Qué tienes de Stray Kids o BTS?"*
• *"Muéstrame productos de menos de $500"*
• *"¿Cuál es mi último pedido?"* o *"¿Qué cupones hay?"*
• *"¿Cómo se dice gracias en coreano?"*

¿En qué te ayudo hoy?`,
    products: []
  };
}

/**
 * Enviar mensaje al servidor proxy con Gemini AI y fallback inteligente con datos reales
 */
export async function enviarMensajeHiku({
  message,
  currentPath = "/",
  studentName = "Amigo",
  history = [],
  extraContext = {}
}) {
  if (!message || !message.trim()) {
    throw new Error("Por favor escribe una consulta para HIKU.");
  }

  const matchedProducts = buscarProductosInteligente(message);

  const payload = {
    message: message.trim().slice(0, 450),
    context: {
      currentPath,
      studentName,
      history: history.slice(-4).map((m) => ({ sender: m.sender, text: m.text }))
    },
    userId: extraContext.uid || studentName
  };

  try {
    const response = await fetch("/api/tutor/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      const contentType = response.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const data = await response.json();
        if (data?.reply) {
          return { reply: data.reply, products: matchedProducts };
        }
      }
    }
    return responderLocalmente(message, currentPath, studentName, extraContext);
  } catch (err) {
    console.warn("[HIKU Agent Service] Usando motor inteligente local:", err.message);
    return responderLocalmente(message, currentPath, studentName, extraContext);
  }
}
