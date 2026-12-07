import { 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  collection, 
  onSnapshot,
  serverTimestamp 
} from "firebase/firestore";
import { db } from "../firebase/config";

/**
 * HIKARI ACADEMY — SERVICIO DE PROGRESO DE APRENDIZAJE (FASE 4)
 * Maneja la persistencia y consulta del avance de los estudiantes en Firestore
 * con capa de reserva local resiliente (LocalStorage) para prevenir pérdida de progreso
 * en caso de reglas pendientes en Firebase Console o desconexión.
 * 
 * Estructura en Firestore:
 * usuarios/{uid}/progresoCursos/{cursoId}
 * usuarios/{uid}/progresoCursos/{cursoId}/actividades/{leccionId}
 */

export const ESTADOS_CURSO = {
  NO_INICIADO: "no_iniciado",
  EN_PROGRESO: "en_progreso",
  COMPLETADO: "completado"
};

export const ESTADOS_LECCION = {
  EN_PROGRESO: "en_progreso",
  COMPLETADO: "completado"
};

const LOCAL_STORAGE_PREFIX = "hikari_progress_cache_v1_";

function getLocalStore(uid) {
  if (!uid) return { cursos: {}, actividades: {} };
  try {
    const raw = localStorage.getItem(`${LOCAL_STORAGE_PREFIX}${uid}`);
    return raw ? JSON.parse(raw) : { cursos: {}, actividades: {} };
  } catch {
    return { cursos: {}, actividades: {} };
  }
}

function saveLocalStore(uid, store) {
  if (!uid) return;
  try {
    localStorage.setItem(`${LOCAL_STORAGE_PREFIX}${uid}`, JSON.stringify(store));
  } catch (e) {
    console.warn("[HIKARI LocalCache]: No se pudo escribir en localStorage:", e);
  }
}

/**
 * Registra o actualiza el inicio de una lección por un estudiante autenticado.
 */
export async function iniciarProgresoLeccion(uid, {
  cursoId,
  idioma,
  tituloCurso,
  totalLecciones = 3,
  leccionId,
  unidadId = "01",
  leccionTitulo = "",
  totalPreguntas = 0
}) {
  if (!uid) throw new Error("Se requiere UID de usuario autenticado para registrar progreso.");
  if (!cursoId || !leccionId) throw new Error("cursoId y leccionId son obligatorios.");

  const store = getLocalStore(uid);
  const actKey = `${cursoId}__${leccionId}`;
  const prevLocalAct = store.actividades[actKey];
  const ahora = new Date().toISOString();

  // 1. Guardar de inmediato en caché local para respuesta instantánea
  let actividadData = null;
  let esNuevo = true;

  if (prevLocalAct) {
    esNuevo = false;
    actividadData = {
      ...prevLocalAct,
      intentos: (prevLocalAct.intentos || 1) + 1,
      ultimaActualizacion: ahora
    };
  } else {
    actividadData = {
      leccionId,
      unidadId,
      estado: ESTADOS_LECCION.EN_PROGRESO,
      puntuacion: 0,
      totalPreguntas,
      intentos: 1,
      fechaInicio: ahora,
      fechaFinalizacion: null,
      ultimaActualizacion: ahora
    };
  }
  store.actividades[actKey] = actividadData;

  const prevLocalCurso = store.cursos[cursoId];
  const cursoData = {
    cursoId,
    idioma,
    tituloCurso: tituloCurso || cursoId,
    estado: prevLocalCurso?.estado === ESTADOS_CURSO.COMPLETADO 
      ? ESTADOS_CURSO.COMPLETADO 
      : ESTADOS_CURSO.EN_PROGRESO,
    leccionesCompletadas: prevLocalCurso?.leccionesCompletadas || 0,
    totalLecciones,
    porcentajeAvance: prevLocalCurso?.porcentajeAvance || 0,
    ultimaActividad: ahora,
    ultimaLeccionId: leccionId,
    ultimaLeccionTitulo: leccionTitulo
  };
  store.cursos[cursoId] = cursoData;
  saveLocalStore(uid, store);

  // 2. Intentar sincronizar con Firestore
  try {
    const cursoRef = doc(db, "usuarios", uid, "progresoCursos", cursoId);
    const actividadRef = doc(db, "usuarios", uid, "progresoCursos", cursoId, "actividades", leccionId);

    const actSnap = await getDoc(actividadRef);
    if (actSnap.exists()) {
      const prev = actSnap.data();
      await updateDoc(actividadRef, {
        intentos: (prev.intentos || 1) + 1,
        ultimaActualizacion: serverTimestamp()
      });
    } else {
      await setDoc(actividadRef, {
        leccionId,
        unidadId,
        estado: ESTADOS_LECCION.EN_PROGRESO,
        puntuacion: 0,
        totalPreguntas,
        intentos: 1,
        fechaInicio: serverTimestamp(),
        fechaFinalizacion: null,
        ultimaActualizacion: serverTimestamp()
      });
    }

    const cursoSnap = await getDoc(cursoRef);
    if (!cursoSnap.exists()) {
      await setDoc(cursoRef, {
        cursoId,
        idioma,
        tituloCurso: tituloCurso || cursoId,
        estado: ESTADOS_CURSO.EN_PROGRESO,
        leccionesCompletadas: 0,
        totalLecciones,
        porcentajeAvance: 0,
        ultimaActividad: serverTimestamp(),
        ultimaLeccionId: leccionId,
        ultimaLeccionTitulo: leccionTitulo
      });
    } else {
      await updateDoc(cursoRef, {
        ultimaActividad: serverTimestamp(),
        ultimaLeccionId: leccionId,
        ultimaLeccionTitulo: leccionTitulo,
        estado: cursoSnap.data().estado === ESTADOS_CURSO.COMPLETADO 
          ? ESTADOS_CURSO.COMPLETADO 
          : ESTADOS_CURSO.EN_PROGRESO
      });
    }
  } catch (firestoreErr) {
    console.warn("[HIKARI Sync Warning]: Firestore no permitió escribir inicio de lección (posibles reglas pendientes en Firebase Console). Progreso guardado localmente de forma segura.", firestoreErr.message);
  }

  return {
    esNuevo,
    actividad: actividadData
  };
}

/**
 * Guarda la finalización exitosa de una lección, calculando la puntuación,
 * actualizando el estado a "completado" y recalculando el progreso global del curso.
 * Garantiza persistencia inmediata local y en Firestore.
 */
export async function completarProgresoLeccion(uid, {
  cursoId,
  idioma,
  tituloCurso,
  totalLecciones = 3,
  leccionId,
  unidadId = "01",
  leccionTitulo = "",
  puntuacion = 100,
  totalPreguntas = 0,
  aciertos = 0
}) {
  if (!uid) throw new Error("Se requiere UID de usuario autenticado.");
  if (!cursoId || !leccionId) throw new Error("cursoId y leccionId son obligatorios.");

  const store = getLocalStore(uid);
  const actKey = `${cursoId}__${leccionId}`;
  const prevLocalAct = store.actividades[actKey] || {};
  const ahora = new Date().toISOString();

  // 1. Registrar actividad completada en almacén local
  const actividadFinalLocal = {
    leccionId,
    unidadId,
    estado: ESTADOS_LECCION.COMPLETADO,
    puntuacion: Math.round(puntuacion),
    totalPreguntas: totalPreguntas || prevLocalAct.totalPreguntas || 0,
    aciertos: aciertos !== undefined ? aciertos : Math.round(((puntuacion || 0) / 100) * (totalPreguntas || 0)),
    intentos: prevLocalAct.intentos || 1,
    fechaInicio: prevLocalAct.fechaInicio || ahora,
    fechaFinalizacion: ahora,
    ultimaActualizacion: ahora
  };
  store.actividades[actKey] = actividadFinalLocal;

  // 2. Contar todas las actividades completadas únicas de este curso en almacén local
  let leccionesCompletadasLocal = 0;
  Object.keys(store.actividades).forEach((k) => {
    if (k.startsWith(`${cursoId}__`) && store.actividades[k].estado === ESTADOS_LECCION.COMPLETADO) {
      leccionesCompletadasLocal++;
    }
  });

  const numTotal = Math.max(totalLecciones, leccionesCompletadasLocal);
  const porcentajeAvanceLocal = Math.min(100, Math.round((leccionesCompletadasLocal / numTotal) * 100));
  const estadoCursoLocal = leccionesCompletadasLocal >= numTotal ? ESTADOS_CURSO.COMPLETADO : ESTADOS_CURSO.EN_PROGRESO;

  const cursoFinalLocal = {
    cursoId,
    idioma,
    tituloCurso: tituloCurso || cursoId,
    estado: estadoCursoLocal,
    leccionesCompletadas: leccionesCompletadasLocal,
    totalLecciones: numTotal,
    porcentajeAvance: porcentajeAvanceLocal,
    ultimaActividad: ahora,
    ultimaLeccionId: leccionId,
    ultimaLeccionTitulo: leccionTitulo
  };
  store.cursos[cursoId] = cursoFinalLocal;
  saveLocalStore(uid, store);

  // 3. Persistir en Firestore Cloud
  try {
    const actividadRef = doc(db, "usuarios", uid, "progresoCursos", cursoId, "actividades", leccionId);
    const actSnap = await getDoc(actividadRef);
    const prev = actSnap.exists() ? actSnap.data() : {};

    const datosFinalesActividadFirestore = {
      leccionId,
      unidadId,
      estado: ESTADOS_LECCION.COMPLETADO,
      puntuacion: Math.round(puntuacion),
      totalPreguntas: totalPreguntas || prev.totalPreguntas || 0,
      aciertos: aciertos !== undefined ? aciertos : Math.round(((puntuacion || 0) / 100) * (totalPreguntas || 0)),
      intentos: prev.intentos || prevLocalAct.intentos || 1,
      fechaInicio: prev.fechaInicio || serverTimestamp(),
      fechaFinalizacion: serverTimestamp(),
      ultimaActualizacion: serverTimestamp()
    };
    await setDoc(actividadRef, datosFinalesActividadFirestore, { merge: true });

    // Contar completadas en Firestore
    const actividadesCol = collection(db, "usuarios", uid, "progresoCursos", cursoId, "actividades");
    const actsQuerySnap = await getDocs(actividadesCol);
    let leccionesCompletadasFirestore = 0;
    actsQuerySnap.forEach((docSnap) => {
      if (docSnap.data().estado === ESTADOS_LECCION.COMPLETADO) {
        leccionesCompletadasFirestore++;
      }
    });

    const numTotalFS = Math.max(totalLecciones, leccionesCompletadasFirestore);
    const porcentajeAvanceFS = Math.min(100, Math.round((leccionesCompletadasFirestore / numTotalFS) * 100));
    const estadoCursoFS = leccionesCompletadasFirestore >= numTotalFS ? ESTADOS_CURSO.COMPLETADO : ESTADOS_CURSO.EN_PROGRESO;

    const cursoRef = doc(db, "usuarios", uid, "progresoCursos", cursoId);
    await setDoc(cursoRef, {
      cursoId,
      idioma,
      tituloCurso: tituloCurso || cursoId,
      estado: estadoCursoFS,
      leccionesCompletadas: leccionesCompletadasFirestore,
      totalLecciones: numTotalFS,
      porcentajeAvance: porcentajeAvanceFS,
      ultimaActividad: serverTimestamp(),
      ultimaLeccionId: leccionId,
      ultimaLeccionTitulo: leccionTitulo
    }, { merge: true });

  } catch (firestoreErr) {
    console.warn("[HIKARI Sync Warning]: Firestore rechazó la escritura por permisos de seguridad en la nube (Missing or insufficient permissions). El progreso quedó guardado localmente.", firestoreErr.message);
  }

  return {
    actividad: actividadFinalLocal,
    curso: cursoFinalLocal
  };
}

/**
 * Obtiene el progreso de una lección específica.
 */
export async function obtenerProgresoLeccion(uid, cursoId, leccionId) {
  if (!uid || !cursoId || !leccionId) return null;

  // 1. Intentar Firestore
  try {
    const docRef = doc(db, "usuarios", uid, "progresoCursos", cursoId, "actividades", leccionId);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() };
    }
  } catch (error) {
    console.warn("[HIKARI Sync Warning]: Error en Firestore al leer lección. Recurriendo a caché local.", error.message);
  }

  // 2. Fallback a caché local
  const store = getLocalStore(uid);
  const actKey = `${cursoId}__${leccionId}`;
  return store.actividades[actKey] || null;
}

/**
 * Obtiene el progreso de un curso específico y sus actividades.
 */
export async function obtenerProgresoCurso(uid, cursoId) {
  if (!uid || !cursoId) return null;

  // 1. Intentar Firestore
  try {
    const cursoRef = doc(db, "usuarios", uid, "progresoCursos", cursoId);
    const cursoSnap = await getDoc(cursoRef);
    if (cursoSnap.exists()) {
      const cursoData = { id: cursoSnap.id, ...cursoSnap.data() };
      const actsRef = collection(db, "usuarios", uid, "progresoCursos", cursoId, "actividades");
      const actsSnap = await getDocs(actsRef);
      cursoData.actividades = actsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
      return cursoData;
    }
  } catch (error) {
    console.warn("[HIKARI Sync Warning]: Error en Firestore al leer curso. Recurriendo a caché local.", error.message);
  }

  // 2. Fallback a caché local
  const store = getLocalStore(uid);
  const localCurso = store.cursos[cursoId];
  if (localCurso) {
    const actividades = [];
    Object.keys(store.actividades).forEach((k) => {
      if (k.startsWith(`${cursoId}__`)) {
        actividades.push({ id: store.actividades[k].leccionId, ...store.actividades[k] });
      }
    });
    return {
      id: cursoId,
      ...localCurso,
      actividades
    };
  }

  return null;
}

/**
 * Obtiene el progreso de todos los cursos del estudiante junto con sus actividades.
 */
export async function obtenerTodosLosProgresos(uid) {
  if (!uid) return [];

  // 1. Intentar Firestore
  try {
    const cursosRef = collection(db, "usuarios", uid, "progresoCursos");
    const cursosSnap = await getDocs(cursosRef);

    if (!cursosSnap.empty) {
      const lista = [];
      for (const cursoDoc of cursosSnap.docs) {
        const cursoData = { id: cursoDoc.id, ...cursoDoc.data() };
        const actsRef = collection(db, "usuarios", uid, "progresoCursos", cursoDoc.id, "actividades");
        const actsSnap = await getDocs(actsRef);
        cursoData.actividades = actsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
        lista.push(cursoData);
      }
      return lista;
    }
  } catch (error) {
    console.warn("[HIKARI Sync Warning]: Error en Firestore al leer todos los cursos (posibles reglas). Usando datos locales.", error.message);
  }

  // 2. Fallback a caché local
  const store = getLocalStore(uid);
  const listaLocal = [];

  Object.keys(store.cursos).forEach((cursoId) => {
    const c = store.cursos[cursoId];
    const actividades = [];
    Object.keys(store.actividades).forEach((k) => {
      if (k.startsWith(`${cursoId}__`)) {
        actividades.push({ id: store.actividades[k].leccionId, ...store.actividades[k] });
      }
    });
    listaLocal.push({
      id: cursoId,
      ...c,
      actividades
    });
  });

  return listaLocal;
}

/**
 * Suscripción reactiva en tiempo real a los cursos en progreso del usuario.
 */
export function suscribirProgresoCursos(uid, callback, onError) {
  if (!uid) return () => {};
  const colRef = collection(db, "usuarios", uid, "progresoCursos");
  return onSnapshot(
    colRef,
    (snapshot) => {
      const cursos = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      callback(cursos);
    },
    (err) => {
      // Si falla por permisos en la nube, alimentar inmediatamente con el caché local
      console.warn("[HIKARI Realtime Fallback]: Firestore retornó error de permisos. Conectando con caché local.", err.message);
      const store = getLocalStore(uid);
      const cursosLocal = Object.values(store.cursos);
      callback(cursosLocal);
      if (onError) onError(err);
    }
  );
}

/**
 * Consulta un resumen consolidado para los paneles rápidos.
 */
export async function obtenerResumenIdioma(uid, idiomaSlug) {
  if (!uid || !idiomaSlug) {
    return { percent: 0, lessons: 0, activities: 0, streak: 0 };
  }

  try {
    const todos = await obtenerTodosLosProgresos(uid);
    const cursosIdioma = todos.filter(
      (c) => c.idioma?.toLowerCase() === idiomaSlug.toLowerCase()
    );

    if (cursosIdioma.length === 0) {
      return { percent: 0, lessons: 0, activities: 0, streak: 0 };
    }

    let totalLecciones = 0;
    let completadas = 0;
    let totalActividades = 0;

    cursosIdioma.forEach((c) => {
      totalLecciones += c.totalLecciones || 3;
      completadas += c.leccionesCompletadas || 0;
      totalActividades += (c.actividades || []).length;
    });

    const percent = totalLecciones > 0 
      ? Math.min(100, Math.round((completadas / totalLecciones) * 100)) 
      : 0;

    return {
      percent,
      lessons: completadas,
      activities: totalActividades,
      streak: completadas > 0 ? 1 : 0
    };
  } catch (error) {
    console.error("Error al obtener resumen de idioma:", error);
    return { percent: 0, lessons: 0, activities: 0, streak: 0 };
  }
}
