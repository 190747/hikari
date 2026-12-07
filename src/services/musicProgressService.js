import { doc, getDoc, setDoc, getDocs, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";

/**
 * =============================================================================
 * HIKARI ACADEMY — Servicio de Progreso y Puntos XP para Música (K-pop)
 * =============================================================================
 * Registra en Firebase Firestore y en LocalStorage resiliente:
 * - Canción practicada
 * - Ejercicios completados
 * - Aciertos (1er intento: +10 XP, 2do intento: +5 XP) y Fallos (0 XP)
 * - Racha máxima de aciertos
 * - XP obtenido
 * - Fecha de actividad
 * 
 * Previene la duplicación de recompensas al repetir actividades.
 */

const LOCAL_MUSIC_PREFIX = "hikari_music_listen_v2_";

function getLocalStore(uid) {
  if (!uid) return { canciones: {}, totalXP: 0 };
  try {
    const raw = localStorage.getItem(`${LOCAL_MUSIC_PREFIX}${uid}`);
    return raw ? JSON.parse(raw) : { canciones: {}, totalXP: 0 };
  } catch {
    return { canciones: {}, totalXP: 0 };
  }
}

function saveLocalStore(uid, data) {
  if (!uid) return;
  try {
    localStorage.setItem(`${LOCAL_MUSIC_PREFIX}${uid}`, JSON.stringify(data));
  } catch (e) {
    console.warn("[HIKARI Music Cache]: Error al guardar en localStorage:", e);
  }
}

/**
 * Consulta el progreso previo de una canción para un usuario
 */
export async function obtenerProgresoCancion(uid, songId) {
  if (!uid || !songId) return null;

  // 1. Intentar Firestore
  try {
    const songDocRef = doc(db, "usuarios", uid, "progresoMusica", songId);
    const snap = await getDoc(songDocRef);
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() };
    }
  } catch (err) {
    console.warn("[HIKARI Music Sync Warning]: Fallback a almacenamiento local:", err.message);
  }

  // 2. Fallback a LocalStorage
  const store = getLocalStore(uid);
  return store.canciones[songId] || null;
}

/**
 * Guarda los resultados de la sesión "Escucha y aprende"
 * @param {string} uid - ID del estudiante autenticado
 * @param {Object} sessionData
 */
export async function guardarProgresoCancion(uid, {
  songId,
  songTitle,
  ejerciciosCompletados = 0,
  totalEjercicios = 3,
  aciertosPrimerIntento = 0,
  aciertosSegundoIntento = 0,
  fallos = 0,
  rachaMaxima = 0,
  xpGanados = 0,
  scorePercentage = 0
}) {
  if (!uid || !songId) {
    return { nuevoXP: 0, xpGanados: 0, totalXP: 0, yaReclamado: false };
  }

  // Comprobar si ya se había completado previamente para evitar otorgar recompensas duplicadas
  const progresoPrevio = await obtenerProgresoCancion(uid, songId);
  const yaHabiaCompletado = progresoPrevio?.completado === true;

  // Si ya se reclamó antes, los XP nuevos a sumar en el total son 0 (se conserva el registro didáctico)
  const xpEfectivosASumar = yaHabiaCompletado ? 0 : xpGanados;

  const store = getLocalStore(uid);
  const totalPrevio = store.totalXP || 0;
  const nuevoTotalXP = totalPrevio + xpEfectivosASumar;

  const datosCancion = {
    songId,
    songTitle,
    ejerciciosCompletados,
    totalEjercicios,
    aciertosPrimerIntento,
    aciertosSegundoIntento,
    aciertosTotales: aciertosPrimerIntento + aciertosSegundoIntento,
    fallos,
    rachaMaxima,
    scorePercentage,
    xpObtenidoEnSesion: xpGanados,
    xpAcumulados: yaHabiaCompletado ? (progresoPrevio.xpAcumulados || xpGanados) : xpGanados,
    completado: true,
    intentosTotales: (progresoPrevio?.intentosTotales || 0) + 1,
    fechaActividad: new Date().toISOString()
  };

  // Guardar en LocalStorage
  store.canciones[songId] = datosCancion;
  store.totalXP = nuevoTotalXP;
  saveLocalStore(uid, store);

  // Guardar en Firestore: usuarios/{uid}/progresoMusica/{songId}
  try {
    const songDocRef = doc(db, "usuarios", uid, "progresoMusica", songId);
    await setDoc(songDocRef, {
      ...datosCancion,
      ultimaActualizacionServer: serverTimestamp()
    }, { merge: true });
  } catch (err) {
    console.warn("[HIKARI Music Firestore Warning]: No se pudo escribir en Firestore (usando caché local):", err.message);
  }

  return {
    nuevoXP: xpEfectivosASumar,
    xpGanados,
    totalXP: nuevoTotalXP,
    yaReclamado: yaHabiaCompletado
  };
}

/**
 * Consulta el total de puntos XP acumulados en música por el usuario
 */
export async function obtenerTotalXPUsuario(uid) {
  if (!uid) return 0;

  // 1. Intentar Firestore
  try {
    const colRef = collection(db, "usuarios", uid, "progresoMusica");
    const snap = await getDocs(colRef);
    if (!snap.empty) {
      let total = 0;
      snap.docs.forEach((d) => {
        const data = d.data();
        total += Number(data.xpAcumulados || 0);
      });
      return total;
    }
  } catch (err) {
    console.warn("[HIKARI Music]: Fallback a LocalStorage para total de XP:", err.message);
  }

  // 2. Fallback a LocalStorage
  const store = getLocalStore(uid);
  return store.totalXP || 0;
}
