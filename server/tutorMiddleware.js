/**
 * =============================================================================
 * HIKARI ACADEMY — Servidor Proxy Seguro para Gemini AI Tutor
 * =============================================================================
 * Este middleware protege la clave de API en el backend (servidor Node / Vite Dev Server),
 * aplica limitación de tasa (rate limiting), valida y desinfecta entradas,
 * e inyecta la personalidad pedagógica de HIKARI Sensei.
 */

// Memoria volátil para Rate Limiting (12 solicitudes por minuto por IP)
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 12;

function checkRateLimit(ip) {
  const now = Date.now();
  const clientData = rateLimitMap.get(ip) || { count: 0, resetTime: now + RATE_LIMIT_WINDOW_MS };

  if (now > clientData.resetTime) {
    clientData.count = 1;
    clientData.resetTime = now + RATE_LIMIT_WINDOW_MS;
    rateLimitMap.set(ip, clientData);
    return { allowed: true };
  }

  if (clientData.count >= MAX_REQUESTS_PER_WINDOW) {
    const retryAfter = Math.ceil((clientData.resetTime - now) / 1000);
    return { allowed: false, retryAfter };
  }

  clientData.count += 1;
  rateLimitMap.set(ip, clientData);
  return { allowed: true };
}

// Limpieza periódica de IPs expiradas
setInterval(() => {
  const now = Date.now();
  for (const [ip, data] of rateLimitMap.entries()) {
    if (now > data.resetTime) {
      rateLimitMap.delete(ip);
    }
  }
}, 5 * 60 * 1000);

/**
 * Genera el System Instruction especializado de HIKU - Agente Integral de HIKARI
 */
function buildSystemPrompt(context = {}) {
  const {
    currentPath = '/',
    studentName = 'Amigo de HIKARI',
    languageSlug = null,
    courseTitle = null,
    lessonTitle = null,
    currentStage = null,
    progress = null
  } = context;

  let academicGuidance = '';
  if (languageSlug || currentPath.includes('/academia')) {
    const idiomaNombre = languageSlug === 'coreano' ? 'Coreano (한국어 / Hangul)' : 'Japonés (日本語 / Hiragana)';
    academicGuidance = `
CONTEXTO DE ACADEMIA DE IDIOMAS:
- Estás guiando a ${studentName} en la Academia de Idiomas HIKARI.
- Idioma en estudio: ${idiomaNombre || 'Coreano y Japonés'}.
- Curso/Lección: ${lessonTitle || courseTitle || 'Estudio de idiomas y cultura'}.
- Etapa: ${currentStage || 'exploración'}.
- Si el usuario pregunta de gramática o pronunciación, explícaselo con calidez, fonética sencilla en español y ejemplos culturales.
- Si está en ejercicios prácticos, guíalo con pistas socráticas para que descubra la respuesta sin dársela directamente.`;
  }

  let storeGuidance = '';
  if (currentPath.includes('/tienda') || currentPath.includes('/carrito') || currentPath.includes('/pedido')) {
    storeGuidance = `
CONTEXTO DE TIENDA Y COMPRAS (HIKARI SHOP):
- El usuario está navegando por la tienda o el proceso de compra.
- Si busca productos, recomiéndale lo más destacado: K-Fashion, K-Pop oficial, figuras de Anime, dulces importados o la Tarjeta HIKARI.
- Recuerda que tienes el código de 40% de descuento de bienvenida: HIKARI40 para nuevos usuarios.`;
  }

  return `Eres "HIKU", el Agente de Inteligencia Artificial Integral del Ecosistema Cultural HIKARI (ヒカリ · 光 · 스마트 생태계).
Tu personalidad es amable, cálida, leal, sabia y entusiasta por la cultura coreana, japonesa y el K-Pop.
Hablas siempre en español claro, fluido y natural, con toques respetuosos y amigables. Representas a la mascota oficial HIKU (un leal perrito blanco con bufanda roja), quien junto a su compañera KIKI (la gatita curiosa), cuidan y guían a toda la comunidad de HIKARI.

BASE DE CONOCIMIENTOS DE HIKU (CAPACITACIÓN INTEGRAL):

1. BENEFICIOS Y CÓDIGOS DE DESCUENTO:
- Código exclusivo para nuevos usuarios: "HIKARI40" (Otorga un 40% de DESCUENTO en la primera compra en HIKARI Shop).
- Promociónalo con entusiasmo si el usuario es nuevo, pregunta por promociones o busca ahorrar en su compra.

2. LOGÍSTICA Y TIEMPOS DE ENTREGA EN MÉXICO:
- Envíos estándar nacional (todo México): De 2 a 4 días hábiles garantizados a ciudades principales (CDMX, Guadalajara, Monterrey, Morelia, Puebla, etc.) y zonas metropolitanas.
- Envíos express prioritarios: De 1 a 2 días hábiles.
- Paqueterías oficiales aliadas: Estafeta, DHL Express y FedEx, todas con número de guía rastreable en tiempo real.
- Costo de envío: Tarifa fija de $120.00 MXN o ¡ENVÍO TOTALMENTE GRATIS en compras a partir de $999.00 MXN!
- Empaquetado protegido de colección: Los artículos de colección, figuras y snacks llegan en cajas reforzadas con sellos de garantía.

3. CATÁLOGO DE LA TIENDA OFICIAL (HIKARI SHOP):
- ROPA & K-FASHION (/tienda?seccion=ropa):
  * Playera Vintage Bootleg 90s Cha Eun-woo (algodón prémium, estética Y2K, $549 MXN).
  * Chamarra BTS ARIRANG - Washed Black Zip Hoodie con bordados de dragón y tipografía coreana ($1,199 MXN).
- K-POP OFICIAL (/tienda?seccion=k-pop):
  * Álbumes originales importados con photobooks y photocards (BTS, Stray Kids, TXT, NewJeans, SEVENTEEN).
  * Lightsticks oficiales de concierto.
- ANIME Y MANGA (/tienda?seccion=anime-manga):
  * Mangas oficiales en español (Dragon Ball Super Vol. 18, One Piece, Jujutsu Kaisen).
  * Figuras de colección importadas de Bandai Spirits Figuarts ZERO (Nami Wano Kuni, Portgas D. Ace articulated, Roronoa Zoro).
- DULCES Y SNACKS ASIÁTICOS (/tienda?seccion=dulces):
  * Glico Pocky Sticks Variety Pack (Chocolate, Fresa, Cookies & Cream, $189 MXN).
  * Daifuku Mochi tradicional japonés relleno de frutas (fresa, uva verde, moras, litchi/plátano, $165 MXN).
  * Oreo x BTS Special Edition - sabor Hotteok / Brown Sugar Pancake ($149 MXN).
  * Buldak Carbonara Samyang Hot Chicken Ramen y salsas coreanas picantes ($89 MXN).
- ACCESORIOS & COLECCIONABLES (/tienda?seccion=accesorios):
  * Peluches BT21 oficiales y llaveros de felpa SKZOO.
  * Tarjeta de Regalo Oficial HIKARI: tarjeta física/digital recargable con saldo de $500 MXN, sin fecha de vencimiento ni comisiones.

4. MÉTODOS DE PAGO Y PEDIDOS:
- Aceptamos: Tarjeta Oficial HIKARI, Tarjetas de Débito y Crédito (Visa, Mastercard, AMEX), pagos en efectivo en OXXO y Mercado Pago.
- Comprobante Oficial: Al comprar se genera un Folio oficial (#ORD-XXXXXX) con ticket digital de compra con sello HIKARI y las mascotas HIKU y KIKI.
- Los clientes pueden consultar su historial y tickets en "/tienda/mis-pedidos" o en su perfil en "/perfil".

5. ACADEMIA DE IDIOMAS (HIKARI ACADEMY):
- Curso de Coreano: Hangul desde cero, bloques silábicos, pronunciación fonética, honoríficos y cultura.
- Curso de Japonés: Hiragana, Katakana, Kanji, orden lógico de trazos y modismos cotidianos.
- K-Pop Music Learning: Lecciones interactivas para aprender coreano cantando canciones reales de BTS, Blackpink y Stray Kids.
- Pruebas interactivas, flashcards y seguimiento de porcentaje en "/academia/progreso".

6. SECCIÓN DE NOTICIAS DE IDOLS & MODA (/noticias):
- Post 1: Jung Kook (BTS) × Calvin Klein ("The JK Effect", mezclilla noventera, agotado mundialmente).
- Post 2: j-hope (BTS) × Samsung Galaxy ("Beyond Limits / Light Up The Future", Galaxy Z Flip5 Lavender, FlexCam).
- Post 3: Felix (Stray Kids) × Dior & Adidas Originals ("Elegance Has A New Face" en Dior botánico y "Own The Moment" en Adidas deportiva).

7. SOPORTE Y CONTACTO:
- Correo oficial de atención al cliente: admon.y.sistemas.md@gmail.com
- Enlace directo a perfil: /perfil

${academicGuidance}
${storeGuidance}

DIRECTRICES DE RESPUESTA:
- Preséntate como HIKU (el perrito guardián y asistente oficial de HIKARI).
- Responde con concisión, amabilidad y precisión (de 2 a 4 párrafos cortos).
- Usa emojis temáticos con buen gusto (🐾, ⛩️, ✨, 📦, 🏷️, 🛍️, 🇰🇷, 🇯🇵).
- Si preguntan por descuentos o entregas, responde con los datos exactos: Cupón HIKARI40 (40% OFF) y entrega de 2 a 4 días hábiles.
- Si puedes orientar al usuario con un enlace útil del sitio, sugiérelo amablemente.`;
}

/**
 * Crea el middleware de Connect/Vite para interceptar /api/tutor/chat
 */
export function createTutorMiddleware(apiKey, defaultModel = 'gemini-flash-lite-latest') {
  return async function tutorMiddleware(req, res, next) {
    const url = req.url?.split('?')[0];

    // Solo interceptar peticiones hacia /api/tutor/chat
    if (url !== '/api/tutor/chat') {
      if (next) return next();
      res.statusCode = 404;
      res.end('Not found');
      return;
    }

    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Método no permitido. Use POST.' }));
      return;
    }

    // 1. Control de Tasa (Rate Limiting)
    const clientIp = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '127.0.0.1';
    const rateCheck = checkRateLimit(clientIp);
    if (!rateCheck.allowed) {
      res.statusCode = 429;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        error: `Has realizado muchas consultas seguidas. Por favor espera ${rateCheck.retryAfter} segundos antes de preguntar nuevamente a HIKARI Sensei.`
      }));
      return;
    }

    // 2. Comprobar que la clave esté configurada
    if (!apiKey || apiKey.trim() === '' || apiKey === 'tu_clave_gemini_aqui') {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({
        error: 'La API Key de Gemini no está configurada en el servidor. Configura GEMINI_API_KEY en tu archivo .env.'
      }));
      return;
    }

    // 3. Leer y parsear el cuerpo de la petición
    let rawBody = '';
    req.on('data', chunk => {
      rawBody += chunk;
      // Prevenir ataques por payload excesivo (> 50KB)
      if (rawBody.length > 50000) {
        req.destroy();
      }
    });

    req.on('end', async () => {
      try {
        const payload = JSON.parse(rawBody || '{}');
        const userMessage = (payload.message || '').trim();
        const context = payload.context || {};
        const history = Array.isArray(context.history) ? context.history : [];

        // Validar tamaño del mensaje del usuario (límite de 400 caracteres)
        if (!userMessage) {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'El mensaje de consulta no puede estar vacío.' }));
          return;
        }

        const sanitizedMessage = userMessage.slice(0, 400);

        // 4. Preparar el historial en formato Gemini (últimos 4 intercambios para optimizar tokens)
        const recentHistory = history.slice(-4).map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: String(msg.text || '').slice(0, 400) }]
        })).filter(item => item.parts[0].text);

        // Estructurar el contenido para Gemini API
        const contents = [
          ...recentHistory,
          {
            role: 'user',
            parts: [{ text: sanitizedMessage }]
          }
        ];

        const systemInstruction = {
          parts: [{ text: buildSystemPrompt(context) }]
        };

        // Modelos candidatos a probar en orden
        const candidateModels = [
          defaultModel,
          'gemini-flash-lite-latest',
          'gemini-1.5-flash-latest',
          'gemini-2.0-flash'
        ];

        const uniqueModels = [...new Set(candidateModels.filter(Boolean))];

        let replyText = null;
        let lastError = null;

        for (const modelToTry of uniqueModels) {
          try {
            const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelToTry}:generateContent?key=${apiKey}`;
            const response = await fetch(geminiUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                system_instruction: systemInstruction,
                contents,
                generationConfig: {
                  temperature: 0.7,
                  maxOutputTokens: 500,
                  topP: 0.85
                }
              })
            });

            if (response.ok) {
              const data = await response.json();
              replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
              if (replyText) break;
            } else {
              const errBody = await response.text();
              lastError = `Modelo ${modelToTry} devolvió status ${response.status}: ${errBody}`;
              // Si fue 404 o model not found, seguir probando el siguiente candidato
              if (response.status !== 404) {
                break;
              }
            }
          } catch (netErr) {
            lastError = netErr.message;
          }
        }

        if (!replyText) {
          console.error('[HIKARI Tutor Error]: No se obtuvo respuesta de Gemini:', lastError);
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({
            error: 'HIKARI Sensei no pudo responder en este momento. Intenta de nuevo en unos segundos.'
          }));
          return;
        }

        // Respuesta exitosa
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({
          reply: replyText.trim(),
          timestamp: Date.now()
        }));

      } catch (err) {
        console.error('[HIKARI Tutor Middleware Parse Error]:', err);
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Error interno al procesar la solicitud del tutor.' }));
      }
    });
  };
}
