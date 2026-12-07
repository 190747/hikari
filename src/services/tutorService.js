/**
 * =============================================================================
 * HIKARI ACADEMY — Servicio de Comunicación con el Tutor Gemini AI
 * =============================================================================
 * Se comunica de forma segura con el proxy backend (/api/tutor/chat),
 * protegiendo las credenciales y aislando la lógica pedagógica.
 */

/**
 * Empaqueta y formatea el contexto de la lección para el tutor
 */
export function construirContextoLeccion({
  lesson,
  currentStage = 'intro',
  studentName = 'Estudiante',
  history = [],
  progress = null
}) {
  return {
    languageSlug: lesson?.languageSlug || 'coreano',
    courseTitle: lesson?.courseTitle || 'HIKARI Academy',
    lessonTitle: lesson?.title || 'Lección de idiomas',
    unitId: lesson?.unitId || lesson?.unitCode || '01',
    accent: lesson?.accent || 'kr',
    currentStage,
    studentName,
    progress: progress ? {
      intentos: progress.intentos || 1,
      puntuacion: progress.puntuacion,
      estado: progress.estado
    } : null,
    history: history.slice(-4)
  };
}

/**
 * Respaldo pedagógico local inteligente para HIKU Sensei cuando no hay backend /api/tutor/chat
 */
export function responderTutorLocalmente(message, context = {}) {
  const q = (message || "").toLowerCase().trim();
  const isKorean = context.languageSlug === "coreano";
  const student = context.studentName || "Estudiante";
  const lesson = context.lessonTitle || (isKorean ? "Coreano" : "Japonés");
  const stage = context.currentStage || "intro";

  if (/pista|ayuda|ejercicio|no entiendo|duda/i.test(q) || stage === "exercises") {
    return isKorean
      ? `¡Ánimo, ${student}! En **${lesson}**, fíjate primero en la forma visual de cada consonante o vocal: las vocales verticales (ㅏ, ㅓ, ㅣ) se escriben a la derecha de la consonante, y las horizontales (ㅗ, ㅜ, ㅡ) debajo. Pronúnciala en voz alta antes de elegir tu respuesta.`
      : `¡Tú puedes, ${student}! En **${lesson}**, recuerda que cada carácter japonés representa una sílaba limpia (consonante + vocal corta). Compara los trazos curvos de Hiragana frente a los trazos rectos de Katakana antes de responder.`;
  }

  if (/pronuncia|sonido|fonetica|fonética|suena|como se dice/i.test(q)) {
    return isKorean
      ? `En **${lesson}**, el secreto del Hangul es articular sin exagerar la aspiración salvo en ㅋ, ㅌ, ㅍ, ㅊ. Por ejemplo, **안녕하세요** (*an-nyeong-ha-se-yo*, "hola") y **감사합니다** (*gam-sa-ham-ni-da*, "gracias"). ¡Usa el botón de audio 🔊 para escuchar la pronunciación nativa!`
      : `En **${lesson}**, las 5 vocales japonesas (あ a, い i, う u, え e, お o) suenan muy parecido al español, siempre cortas y claras. Por ejemplo, **こんにちは** (*konnichiwa*, "hola") y **ありがとう** (*arigatou*, "gracias"). ¡Pulsa 🔊 para escucharlo!`;
  }

  if (/ejemplo|palabra|cultura|real|cotidiana|frase/i.test(q)) {
    return isKorean
      ? `Ejemplos cotidianos de Coreano para **${lesson}**:\n• **사랑해요** (*sa-rang-hae-yo*) — Te quiero / Te amo\n• **맛있어요** (*ma-si-sseo-yo*) — Está delicioso\n• **화이팅!** (*hwaiting!*) — ¡Tú puedes! (muy usada en K-Pop)`
      : `Ejemplos cotidianos de Japonés para **${lesson}**:\n• **すごい** (*sugoi*) — ¡Increíble!\n• **おいしい** (*oishii*) — Delicioso\n• **がんばって** (*ganbatte*) — ¡Esfuérzate / Tú puedes!`;
  }

  if (/mnemotecnia|truco|recordar|memorizar|visual/i.test(q)) {
    return isKorean
      ? `Truco visual de Hangul: **ㅁ (m)** parece una *boca/marco*, **ㅇ** es un círculo silencioso al inicio (o sonido *-ng* al final), y **ㅅ (s)** parece una persona de pie o una montaña. ¡Asocia cada trazo con un objeto!`
      : `Truco visual para Hiragana: **あ (a)** parece una *A* envuelta en un lazo, **し (shi)** tiene forma de anzuelo (*fishing*), y **つ (tsu)** parece una ola (*tsunami*).`;
  }

  return isKorean
    ? `¡Excelente pregunta sobre **${lesson}**, ${student}! Te recomiendo leer cada sílaba por bloques (consonante inicial + vocal + consonante final opcional) y repasar con las tarjetas de audio 🔊. ¿Quieres un ejemplo práctico o una pista para el ejercicio?`
    : `¡Muy bien, ${student}! En **${lesson}** lo más importante es reconocer el trazo y su sílaba exacta (a, i, u, e, o). Usa el botón 🔊 para entrenar tu oído. ¿Prefieres ver ejemplos reales o un truco visual para memorizarlo?`;
}

/**
 * Envía una consulta al tutor a través del endpoint seguro con respaldo local automático
 * @param {Object} params
 * @param {string} params.message - Mensaje del estudiante (máx 400 caracteres)
 * @param {Object} params.context - Contexto de la lección generado por construirContextoLeccion
 * @param {string} params.userId - Identificador anónimo o UID del estudiante
 * @returns {Promise<string>} - Texto de respuesta de HIKU Sensei
 */
export async function enviarConsultaTutor({ message, context = {}, userId = 'anon' }) {
  if (!message || typeof message !== 'string' || !message.trim()) {
    throw new Error('Por favor escribe una consulta para HIKU Sensei.');
  }

  const payload = {
    message: message.trim().slice(0, 400),
    context,
    userId
  };

  try {
    const response = await fetch('/api/tutor/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await response.json();
        if (data?.reply) return data.reply;
      }
    }

    return responderTutorLocalmente(message, context);
  } catch (error) {
    console.warn('[HIKU Tutor Service]: usando respaldo pedagógico local:', error.message);
    return responderTutorLocalmente(message, context);
  }
}
