/**
 * =============================================================================
 * HIKARI ACADEMY — Parser de Archivos .LRC para Sincronización Musical
 * =============================================================================
 * Interpreta archivos estándar de sincronización de letras (.lrc):
 * - Etiquetas de cabecera: [ti:...], [ar:...], [al:...], [offset:+/-ms]
 * - Marcas de tiempo: [mm:ss.xx], [mm:ss.xxx], [mm:ss]
 * - Soporte para múltiples marcas por línea ([00:10.00][00:20.00] Texto)
 * - Soporte de anotaciones pedagógicas: Hangul | Romanización | Traducción
 * - Cálculo de tiempos de inicio, fin y desfase manual en milisegundos.
 */

/**
 * Parsea el contenido en texto plano de un archivo .lrc
 * @param {string} lrcContent - Contenido crudo del archivo .lrc
 * @param {number} additionalOffsetMs - Desfase adicional manual en milisegundos
 * @returns {{ metadata: Object, lines: Array }} Letras normalizadas y ordenadas
 */
export function parseLrc(lrcContent, additionalOffsetMs = 0) {
  if (!lrcContent || typeof lrcContent !== "string") {
    return { metadata: {}, lines: [] };
  }

  const metadata = {
    title: "",
    artist: "",
    album: "",
    offsetMs: 0
  };

  const rawLines = lrcContent.split(/\r?\n/);
  const parsedLines = [];

  // Expresiones regulares para metadatos y marcas de tiempo
  const metaRegex = /^\[([a-zA-Z]+):([^\]]*)\]$/;
  const timeTagRegex = /\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]/g;

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i].trim();
    if (!line) continue;

    // 1. Verificar si es una etiqueta de metadatos [tag:value]
    const metaMatch = line.match(metaRegex);
    if (metaMatch) {
      const tag = metaMatch[1].toLowerCase();
      const val = metaMatch[2].trim();
      if (tag === "ti") metadata.title = val;
      else if (tag === "ar") metadata.artist = val;
      else if (tag === "al") metadata.album = val;
      else if (tag === "offset") {
        const parsedOffset = parseInt(val, 10);
        if (!isNaN(parsedOffset)) metadata.offsetMs = parsedOffset;
      }
      continue;
    }

    // 2. Extraer todas las marcas de tiempo que contenga la línea
    const matches = [...line.matchAll(timeTagRegex)];
    if (matches.length === 0) continue;

    // El texto de la letra es todo lo que queda tras remover las marcas [mm:ss.xx]
    const cleanText = line.replace(timeTagRegex, "").trim();

    // Desglosar si viene con anotación didáctica: "Hangul | Romanización | Traducción"
    let hangul = cleanText;
    let romanization = "";
    let translation = "";

    if (cleanText.includes("|")) {
      const parts = cleanText.split("|").map((p) => p.trim());
      hangul = parts[0] || "";
      romanization = parts[1] || "";
      translation = parts[2] || "";
    }

    // Procesar cada marca de tiempo encontrada
    for (const match of matches) {
      const mins = parseInt(match[1], 10);
      const secs = parseInt(match[2], 10);
      let ms = 0;

      if (match[3]) {
        // Si tiene 2 dígitos: centésimas (*10 para ms), si tiene 3: ms directos
        ms = match[3].length === 2 ? parseInt(match[3], 10) * 10 : parseInt(match[3].padEnd(3, "0"), 10);
      }

      const totalSeconds = mins * 60 + secs + ms / 1000;

      parsedLines.push({
        time: totalSeconds,
        text: cleanText,
        hangul,
        romanization,
        translation
      });
    }
  }

  // Ordenar cronológicamente por tiempo
  parsedLines.sort((a, b) => a.time - b.time);

  // Asignar IDs estables y calcular endTime respecto a la línea siguiente
  const totalOffsetSec = (metadata.offsetMs + additionalOffsetMs) / 1000;

  const normalizedLines = parsedLines.map((item, index, arr) => {
    const nextLine = arr[index + 1];
    const duration = nextLine ? Math.max(1, nextLine.time - item.time) : 4.5;
    const adjustedTime = Math.max(0, item.time + totalOffsetSec);

    return {
      id: `lrc-${index + 1}`,
      index,
      time: parseFloat(adjustedTime.toFixed(3)),
      rawTime: parseFloat(item.time.toFixed(3)),
      endTime: parseFloat((adjustedTime + duration).toFixed(3)),
      text: item.text,
      hangul: item.hangul,
      romanization: item.romanization,
      translation: item.translation
    };
  });

  return {
    metadata,
    lines: normalizedLines
  };
}

/**
 * Encuentra el índice de la línea de letra activa para un tiempo de reproducción dado.
 * @param {Array} lines - Arreglo de líneas generado por parseLrc
 * @param {number} currentTime - Tiempo actual del audio en segundos
 * @param {number} manualOffsetMs - Ajuste manual en milisegundos (+/-)
 * @returns {number} Índice de la línea activa o -1 si aún no inicia
 */
export function findCurrentLyricIndex(lines, currentTime, manualOffsetMs = 0) {
  if (!lines || lines.length === 0) return -1;

  const effectiveTime = currentTime + manualOffsetMs / 1000;

  // Si el tiempo es anterior a la primera línea
  if (effectiveTime < lines[0].time) {
    return -1;
  }

  let activeIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].time <= effectiveTime) {
      activeIndex = i;
    } else {
      break;
    }
  }

  return activeIndex;
}

/**
 * Convierte segundos a formato estándar LRC [mm:ss.xx]
 * @param {number} seconds
 * @returns {string}
 */
export function formatLrcTimestamp(seconds) {
  if (isNaN(seconds) || seconds < 0) return "[00:00.00]";
  const mins = Math.floor(seconds / 60);
  const remainingSecs = seconds % 60;
  const secs = Math.floor(remainingSecs);
  const centis = Math.floor((remainingSecs - secs) * 100);

  const mm = mins.toString().padStart(2, "0");
  const ss = secs.toString().padStart(2, "0");
  const xx = centis.toString().padStart(2, "0");

  return `[${mm}:${ss}.${xx}]`;
}
