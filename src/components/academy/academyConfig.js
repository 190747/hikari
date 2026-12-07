// =============================================================================
// HIKARI ACADEMY - Configuración de idiomas
// Fuente única de datos de la academia. En fases posteriores, cada idioma
// recibirá sus unidades, lecciones y actividades (local o desde Firestore).
// =============================================================================

export const ACADEMY_BASE = "/academia";

// Enlaces oficiales de navegación para el ecosistema HIKARI Academy
export const ACADEMY_NAV_LINKS = [
  { to: ACADEMY_BASE, label: "Inicio Academia", icon: "🌸", desc: "Portal principal de aprendizaje" },
  { to: `${ACADEMY_BASE}/coreano`, label: "Aprender Coreano (한국어)", icon: "🇰🇷", desc: "Hangul, K-pop y K-drama" },
  { to: `${ACADEMY_BASE}/japones`, label: "Aprender Japonés (日本語)", icon: "🇯🇵", desc: "Hiragana, Anime y Cultura" },
  { to: `${ACADEMY_BASE}/musica`, label: "Music Learning", icon: "🎧", desc: "Retos con canciones de K-Pop y J-Pop" },
  { to: `${ACADEMY_BASE}/progreso`, label: "Mi Progreso", icon: "📊", desc: "Estadísticas, rachas y XP", auth: true }
];

export const LANGUAGES = [
  {
    slug: "coreano",
    path: `${ACADEMY_BASE}/coreano`,
    accent: "kr",
    lang: "ko",
    name: "Coreano",
    native: "한국어",
    romanized: "Hangugeo",
    script: "Hangul",
    glyph: "한",
    floating: ["ㄱ", "ㅏ", "ㅂ", "ㅎ", "ㅊ", "ㅜ"],
    interest: "K-pop · K-drama",
    cta: "Comenzar con Hangul",
    description:
      "Descubre el idioma detrás de tus grupos favoritos. Empieza con una introducción al coreano y aprende Hangul, uno de los alfabetos más lógicos del mundo.",
    highlights: ["Introducción al idioma", "Alfabeto Hangul", "Letras de K-pop"],
    intro:
      "El coreano usa Hangul, un alfabeto creado para ser fácil de aprender. En esta ruta pasarás de leer tus primeras sílabas a entender frases de tus canciones favoritas.",
    firstUnits: [
      {
        code: "01",
        title: "Introducción al Hangul",
        topic: "Primeros pasos con el Hangul · Vocales básicas",
        status: "available",
        lesson: {
          id: "primeros-pasos-hangul",
          title: "Primeros pasos con el Hangul",
          objective: "Identificar las seis vocales básicas del Hangul y reconocer su sonido y escritura.",
          duration: "6 min",
        },
      },
      {
        code: "02",
        title: "Hangul: vocales compuestas",
        topic: "ㅐ ㅔ ㅘ ㅝ ㅚ ㅢ",
        status: "available",
        lesson: {
          id: "vocales-compuestas-hangul",
          title: "Vocales compuestas y diptongos",
          objective: "Dominar las vocales compuestas y diptongos esenciales del Hangul.",
          duration: "7 min",
        },
      },
      {
        code: "03",
        title: "Hangul: consonantes",
        topic: "ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ",
        status: "available",
        lesson: {
          id: "consonantes-basicas-hangul",
          title: "Consonantes esenciales del Hangul",
          objective: "Aprender las 6 primeras consonantes fundamentales y formar tus primeras sílabas.",
          duration: "8 min",
        },
      },
    ],
  },
  {
    slug: "japones",
    path: `${ACADEMY_BASE}/japones`,
    accent: "jp",
    lang: "ja",
    name: "Japonés",
    native: "日本語",
    romanized: "Nihongo",
    script: "Hiragana",
    glyph: "あ",
    floating: ["あ", "い", "う", "え", "お", "か"],
    interest: "Anime · J-pop",
    cta: "Comenzar con Hiragana",
    description:
      "Entiende a tus personajes favoritos sin subtítulos. Empieza con una introducción al japonés y aprende Hiragana, la base para leer y escribir.",
    highlights: ["Introducción al idioma", "Silabario Hiragana", "Frases de anime"],
    intro:
      "El japonés combina varios sistemas de escritura y todo empieza con Hiragana. En esta ruta aprenderás a leer sus sonidos básicos y tus primeras palabras de anime.",
    firstUnits: [
      {
        code: "01",
        title: "Introducción al Hiragana",
        topic: "Primeros pasos con Hiragana · 5 vocales básicas",
        status: "available",
        lesson: {
          id: "primeros-pasos-hiragana",
          title: "Primeros pasos con Hiragana",
          objective: "Identificar las cinco vocales básicas del Hiragana y reconocer su lectura.",
          duration: "5 min",
        },
      },
      {
        code: "02",
        title: "Hiragana: か行 y さ行",
        topic: "か き く け こ · さ し す せ そ",
        status: "available",
        lesson: {
          id: "hiragana-ka-sa",
          title: "Filas K y S del Hiragana",
          objective: "Dominar las filas K (か行) y S (さ行) incluyendo el sonido especial し (shi).",
          duration: "7 min",
        },
      },
      {
        code: "03",
        title: "Hiragana: た行 y な行",
        topic: "た ち つ て と · な に ぬ ね の",
        status: "available",
        lesson: {
          id: "hiragana-ta-na",
          title: "Filas T y N del Hiragana",
          objective: "Aprender las filas T (た行) y N (な行) con sus sonidos clave ち (chi) y つ (tsu).",
          duration: "8 min",
        },
      },
    ],
  },
];

export const getLanguage = (slug) => LANGUAGES.find((l) => l.slug === slug);
