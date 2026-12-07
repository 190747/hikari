/**
 * =============================================================================
 * HIKARI ACADEMY — HIKARI Music Learning (Modo "Escucha y aprende")
 * =============================================================================
 * Estructura escalable de canciones oficiales de BTS, letras sincronizadas (.lrc)
 * reales y desafíos interactivos continuos tipo karaoke educativo.
 */

export const BTS_SONGS = [
  {
    id: "bts-2-0",
    catalogNumber: "Canción 1",
    title: "Canción 1: 2.0",
    songName: "2.0",
    artist: "BTS",
    // Video musical oficial y archivo de audio de respaldo
    videoPath: "/music/bts-2-0-mv.mp4",
    audioFile: "BTS - 2.0 __ (Traducida al español _ Hangul Lyrics).mp3",
    audioPath: "/music/BTS - 2.0 __ (Traducida al español _ Hangul Lyrics).mp3",
    // Archivo de sincronización LRC en public/music/
    lrcFile: "BTS - 2.0 __ (Traducida al español _ Hangul Lyrics).lrc",
    lrcPath: "/music/BTS - 2.0 __ (Traducida al español _ Hangul Lyrics).lrc",
    duration: 235, // 03:55 duración aproximada del MV
    introOffsetSeconds: 52, // El canto de Suga inicia en el segundo 52
    level: "Principiante · Ritmo y Fundamentos",
    levelBadge: "Nivel 1",
    theme: "Superación, evolución y energía BTS 2.0",
    accentColor: "#b91c1c", // Rojo HIKARI
    disclaimer: "Letras y pronunciación oficial de BTS (ARIRANG) para práctica auditiva y fonética.",

    // Transcripción educativa .lrc oficial alineada con el videoclip (Suga entra a los 52s)
    rawLrc: `[ti:2.0]
[ar:BTS]
[al:ARIRANG - HIKARI Music Learning]
[offset:0]
[00:00.00] (Intro cinematográfica - Elevador) | (Cinematic Intro) | (Intro visual del videoclip oficial)
[00:46.00] (EarDrummers · Mike WiLL Made-It) | (EarDrummers · Mike WiLL Made-It) | (Etiqueta de producción)
[00:52.00] 그래 방탄처럼 그게 말은 쉽지? (Woo) | Geurae bangtancheoreom geuge mareun swipji? (Woo) | Sí, como a prueba de balas, es más fácil decirlo que hacerlo
[00:56.50] 우린 뜀틀 누가 맨날 뛰어넘니? (Uh, yeah) | Urin ttwimteul nuga maennal ttwieoneomni? (Uh, yeah) | Somos un trampolín, ¿quién salta sobre nosotros todo el tiempo?
[01:00.50] 웃기기는 한데 사실 안 웃기지 (ayy, woo) | Utgigineun hande sasil an utgiji (ayy, woo) | Tiene gracia, pero en realidad no hace gracia
[01:04.50] 십년은 말야 어림 반 푼어치 (stop, ride) | Simnyeoneun marya eorim ban puneochi (stop, ride) | Diez años no son ni la mitad de lo que imaginas
[01:08.50] Yeah, pull up at your block | Yeah, pull up at your block | Sí, nos detenemos en tu cuadra
[01:12.00] We gon' knock, knock, knock, knock, yeah | We gon' knock, knock, knock, knock, yeah | Vamos a golpear a la puerta
[01:15.50] Had your little fun, fella? Pop, pop, pop, pop | Had your little fun, fella? Pop, pop, pop, pop | ¿Te divertiste un poco? Pop, pop, pop
[01:19.50] Came back for what's mine, we don't stop, ride | Came back for what's mine, we don't stop, ride | Regresé por lo que es mío, no nos detenemos
[01:23.50] You know how I do, do, do, do, do, do | You know how I do, do, do, do, do, do | Ya sabes cómo lo hago
[01:27.50] You know how I do, do, do, do, do | You know how I do, do, do, do, do | Ya sabes cómo lo hago
[01:31.00] 불을 붙여, brand new, 붙여, brand new | Bureul buchyeo, brand new, buchyeo, brand new | Enciéndelo, completamente nuevo, préndelo
[01:35.50] Yeah, we on that brand new, you know how we do | Yeah, we on that brand new, you know how we do | Sí, estamos en lo nuevo, ya sabes cómo lo hacemos
[01:40.00] 그래, 기분 마치 brand new (let's go) | Geurae, gibun machi brand new (let's go) | Sí, el ánimo se siente completamente nuevo
[01:44.00] Spec 다른 step, 뛰지 않는 step two | Spec dareun step, ttwiji anneun step two | Un paso con diferente nivel, paso dos
[01:48.00] Two, two point oh, update된 후 (uh-huh) | Two, two point oh, updatedoen hu (uh-huh) | Dos, dos punto cero, después de la actualización
[01:52.00] 여기저기 또 한 번 일냈네, ten out of ten | Yeogijeogi tto han beon illaenne, ten out of ten | Causando revuelo por doquier, diez de diez
[01:56.50] 이젠 버려, 못 쓸 폐품 수거하러 가 | Ijen beoryeo, mot sseul pyepum sugeohareo ga | Tira lo inservible, ve a recoger lo viejo
[02:00.50] 여유 있게 다시 수고하러 (stop, ride) | Yeoyu itge dasi sugohareo (stop, ride) | Con calma, volvemos al trabajo
[02:04.50] Yeah, pull up at your block, we gon' knock, knock | Yeah, pull up at your block, we gon' knock, knock | En tu cuadra, tocando a la puerta
[02:08.50] Pop, pop, pop, came back for what's mine | Pop, pop, pop, came back for what's mine | Regresé por lo que es mío
[02:12.50] You know how I do, do, do, do, do, do | You know how I do, do, do, do, do, do | Ya sabes cómo lo hago
[02:16.50] You know how I do, do, do, do, do | You know how I do, do, do, do, do | Ya sabes cómo lo hago
[02:20.50] 불을 붙여, brand new, 붙여, brand new | Bureul buchyeo, brand new, buchyeo, brand new | Enciéndelo, préndelo completamente nuevo
[02:25.00] Yeah, we on that brand new, you know how we do | Yeah, we on that brand new, you know how we do | Sí, estamos en lo nuevo
[02:29.00] Pop, pop, pop, pop, pop, pop, pop | Pop, pop, pop, pop, pop, pop, pop | Pop, pop, pop
[02:37.00] Baby gettin' too lit, rah, rah, rah, rah | Baby gettin' too lit, rah, rah, rah, rah | Demasiado encendido
[02:45.00] Hit 'em up like pop, hit 'em with the truth | Hit 'em up like pop, hit 'em with the truth | Dales con todo, dales con la verdad
[02:53.00] You know how I do, do, do, do, do, do | You know how I do, do, do, do, do, do | Ya sabes cómo lo hago
[03:01.00] 불을 붙여, brand new, you know how we do | Bureul buchyeo, brand new, you know how we do | Prende el fuego, ya sabes cómo lo hacemos
[03:10.00] BTS 2.0 · We don't stop, ride | BTS 2.0 · We don't stop, ride | BTS 2.0 · Nunca nos detenemos`,

    // Lista de desafíos interactivos continuos sincronizados con el canto real
    challenges: [
      {
        id: "ch-20-1",
        activationTime: 55.5, // Justo después de que Suga canta "그래 방탄처럼..."
        lineId: "lrc-3",
        targetWord: "방탄",
        romanization: "bangtan",
        meaning: "A prueba de balas / BTS",
        instruction: "Suga inicia el verso con una referencia a la identidad del grupo. Completa la frase:",
        sentence: {
          before: "그래 ",
          blank: "방탄",
          after: "처럼 그게 말은 쉽지?",
          translation: "Sí, como a prueba de balas (Bangtan), es más fácil decirlo que hacerlo."
        },
        hint: "Es el nombre propio de BTS (방탄소년단) que significa 'a prueba de balas'.",
        options: [
          { id: "opt-1", text: "방탄", romanization: "bangtan", meaning: "A prueba de balas (BTS)", isCorrect: true },
          { id: "opt-2", text: "바람", romanization: "baram", meaning: "Viento", isCorrect: false },
          { id: "opt-3", text: "태양", romanization: "taeyang", meaning: "Sol", isCorrect: false },
          { id: "opt-4", text: "친구", romanization: "chingu", meaning: "Amigo", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Excelente! 방탄 (Bangtan) significa 'a prueba de balas'. Es el nombre icónico de BTS (방탄소년단 / Bangtan Sonyeondan), donde Suga juega con la idea de que mantenerse invencible es fácil de decir pero requiere diez años de esfuerzo."
      },
      {
        id: "ch-20-2",
        activationTime: 63.5, // Al terminar el verso: "웃기기는 한데 사실 안 웃기지"
        lineId: "lrc-5",
        targetWord: "사실",
        romanization: "sasil",
        meaning: "En verdad / Realmente",
        instruction: "¿Qué palabra coreana expresa 'en realidad' o 'de hecho' en el verso de Suga?",
        sentence: {
          before: "웃기기는 한데 ",
          blank: "사실",
          after: " 안 웃기지.",
          translation: "Tiene gracia, pero en realidad no hace gracia."
        },
        hint: "Es una de las palabras más comunes en coreano para decir 'la verdad es que...' o 'en realidad'.",
        options: [
          { id: "opt-1", text: "사실", romanization: "sasil", meaning: "En verdad / En realidad", isCorrect: true },
          { id: "opt-2", text: "오늘", romanization: "oneul", meaning: "Hoy", isCorrect: false },
          { id: "opt-3", text: "내일", romanization: "naeil", meaning: "Mañana", isCorrect: false },
          { id: "opt-4", text: "어제", romanization: "eoje", meaning: "Ayer", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Muy bien! 사실 (sasil) significa 'en realidad', 'de hecho' o 'la verdad'. Compuesta por 事 (hecho) y 實 (verdadero), es indispensable en el habla cotidiana coreana."
      },
      {
        id: "ch-20-3",
        activationTime: 94.0, // En el coro potente: "불을 붙여, brand new"
        lineId: "lrc-13",
        targetWord: "불",
        romanization: "bul",
        meaning: "Fuego",
        instruction: "Escucha el coro de Jung Kook y V. ¿Qué palabra coreana significa 'fuego'?",
        sentence: {
          before: "",
          blank: "불",
          after: "을 붙여, brand new!",
          translation: "¡Enciende el fuego, completamente nuevo!"
        },
        hint: "Es una palabra de una sola sílaba que evoca llamas y ardor, un clásico de BTS (como en 'FIRE').",
        options: [
          { id: "opt-1", text: "불", romanization: "bul", meaning: "Fuego", isCorrect: true },
          { id: "opt-2", text: "물", romanization: "mul", meaning: "Agua", isCorrect: false },
          { id: "opt-3", text: "별", romanization: "byeol", meaning: "Estrella", isCorrect: false },
          { id: "opt-4", text: "달", romanization: "dal", meaning: "Luna", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Brillante! 불 (bul) significa 'fuego'. La expresión '불을 붙이다' significa encender o prender fuego, representando la energía renovada y la pasión del renacimiento de BTS."
      },
      {
        id: "ch-20-4",
        activationTime: 103.5, // En el segundo verso: "그래, 기분 마치 brand new"
        lineId: "lrc-15",
        targetWord: "기분",
        romanization: "gibun",
        meaning: "Estado de ánimo / Sensación",
        instruction: "¿Qué vocablo coreano describe el estado de ánimo o el sentimiento en este verso?",
        sentence: {
          before: "그래, ",
          blank: "기분",
          after: " 마치 brand new.",
          translation: "Sí, el ánimo se siente completamente nuevo."
        },
        hint: "Se utiliza siempre para preguntar '¿cómo te sientes?' o decir 'me siento bien' (기분이 좋다).",
        options: [
          { id: "opt-1", text: "기분", romanization: "gibun", meaning: "Estado de ánimo / Sensación", isCorrect: true },
          { id: "opt-2", text: "시간", romanization: "sigan", meaning: "Tiempo / Hora", isCorrect: false },
          { id: "opt-3", text: "마음", romanization: "maeum", meaning: "Corazón / Sentimiento", isCorrect: false },
          { id: "opt-4", text: "노래", romanization: "norae", meaning: "Canción", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Perfecto! 기분 (gibun) describe el estado de ánimo o la sensación emocional interna. '기분 좋다' es estar de buen humor, y aquí expresa la sensación fresca de volver renovados."
      }
    ]
  },
  {
    id: "bts-they-dont-know",
    catalogNumber: "Canción 2",
    title: "Canción 2: They Don't Know 'Bout Us",
    songName: "They Don't Know 'Bout Us",
    artist: "BTS",
    // Video musical oficial y archivo de audio de respaldo
    videoPath: "/music/bts-they-dont-know-mv.mp4",
    audioFile: "BTS - they don't know 'bout us __ (Traducida al español _ Hangul Lyrics).mp3",
    audioPath: "/music/BTS - they don't know 'bout us __ (Traducida al español _ Hangul Lyrics).mp3",
    // Archivo de sincronización LRC en public/music/
    lrcFile: "BTS - they don't know 'bout us __ (Traducida al español _ Hangul Lyrics).lrc",
    lrcPath: "/music/BTS - they don't know 'bout us __ (Traducida al español _ Hangul Lyrics).lrc",
    duration: 180,
    introOffsetSeconds: 15,
    level: "Intermedio · Emociones y Expresión",
    levelBadge: "Nivel 2",
    theme: "Confianza, conexión emocional y juventud",
    accentColor: "#b91c1c", // Rojo HIKARI
    disclaimer: "Letras y pronunciación oficial de BTS (ARIRANG) para práctica auditiva y fonética.",

    // Transcripción educativa .lrc oficial alineada con el videoclip
    rawLrc: `[ti:They Don't Know 'Bout Us]
[ar:BTS]
[al:ARIRANG - HIKARI Music Learning]
[offset:0]
[00:00.00] (Intro visual del videoclip oficial) | (Visual Intro) | (Escena inicial del video oficial)
[00:15.00] 대체 뭐가 달랐냐고 자꾸 물어 | daeche mwoga dallatnyago jakku mureo | Preguntan una y otra vez qué fue lo diferente
[00:19.50] 나는 대답해, 나도 몰라 | naneun daedaphae, nado molla | Y yo les respondo: ni yo mismo lo sé
[00:23.00] Everybody hears the story that they wanna | Everybody hears the story that they wanna | Cada quien escucha la historia que quiere oír
[00:27.50] 쟤넨 이거 땜에 떴어, 내가 맞어 | jyaenen igeo ttaeme tteosseo, naega majeo | "Ellos triunfaron por esto, yo tengo la razón"
[00:31.50] We just big boys, a.k.a. 촌놈 | We just big boys, a.k.a. chonnom | Solo somos chicos sencillos con grandes sueños
[00:36.00] 그냥 뭐 기세지 just shut up, shut up | geunyang mwo giseji just shut up, shut up | Es solo nuestra pasión y empuje
[00:40.00] Hold up, chill, and take a bubble bath, bae | Hold up, chill, and take a bubble bath, bae | Tranquilos, tomen un respiro con calma
[00:45.00] Do the math and go, just say what you say | Do the math and go, just say what you say | Hagan sus números y digan lo que quieran
[00:49.00] Oh it's hard and that we cannot explain | Oh it's hard and that we cannot explain | Es difícil y no lo podemos explicar
[00:54.00] They don't know 'bout us | They don't know 'bout us | Ellos no saben nada sobre nosotros
[00:59.00] They don't know 'bout us | They don't know 'bout us | Realmente no nos conocen
[01:04.00] 항상 쉬운 길만 찾기 바빠, 괜시리 | hangsang swiun gilman chatgi bappa, gwaensiri | Siempre buscando el camino fácil sin razón
[01:09.00] 오지랖들은 태평양쯤 뺀질이 | ojirapdeureun taepyeong-yangjjeum ppaenjiri | Opinando de todo sin saber la verdad
[01:13.50] 알기 쉽게 설명해 줄까 baby? | algi swipge seolmyeonghae julkka baby? | ¿Quieres que te lo explique de manera simple?
[01:18.00] 몰라도 돼, 뭘 또 굳이 알려 하니? | mollado dwae, mwol tto guji allyeo hani? | No necesitas saberlo, ¿para qué insistir tanto?
[01:23.00] 걔넨 특별해 Asian 중에 | gyaenen teukbyeolhae Asian jung-e | "Son especiales entre los asiáticos"
[01:27.00] 영웅스러운 존재, too hard to break | yeong-ungseureoun jonjae, too hard to break | "Figuras heroicas, imposibles de quebrar"
[01:31.50] Uh, we can't relate, 그냥 사람 일곱인데 | Uh, we can't relate, geunyang saram ilgobinde | No nos vemos así, solo somos siete personas normales
[01:36.50] You said we changed? We feel the same | You said we changed? We feel the same | ¿Dices que cambiamos? Seguimos sintiendo lo mismo
[01:42.00] They don't know 'bout us | They don't know 'bout us | Ellos no saben quiénes somos en realidad
[01:50.00] They don't know 'bout us | They don't know 'bout us | No conocen nuestro verdadero camino`,

    // Lista de desafíos interactivos continuos sincronizados
    challenges: [
      {
        id: "ch-tdk-1",
        activationTime: 22.0, // Al terminar: "나는 대답해, 나도 몰라"
        lineId: "lrc-2",
        targetWord: "대답해",
        romanization: "daedaphae",
        meaning: "Respondo / Contesto",
        instruction: "Completa la frase con el verbo coreano que significa 'yo respondo':",
        sentence: {
          before: "나는 ",
          blank: "대답해",
          after: ", 나도 몰라.",
          translation: "Yo respondo: ni yo mismo lo sé."
        },
        hint: "Proviene del verbo 대답하다 (responder o contestar una pregunta).",
        options: [
          { id: "opt-1", text: "대답해", romanization: "daedaphae", meaning: "Respondo / Contesto", isCorrect: true },
          { id: "opt-2", text: "생각해", romanization: "saeng-gakhae", meaning: "Pienso", isCorrect: false },
          { id: "opt-3", text: "노래해", romanization: "noraehae", meaning: "Canto", isCorrect: false },
          { id: "opt-4", text: "기억해", romanization: "gieokhae", meaning: "Recuerdo", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Correcto! 대답하다 (daedaphada) significa 'responder' o 'dar respuesta'. En forma informal es 대답해 (daedaphae)."
      },
      {
        id: "ch-tdk-2",
        activationTime: 34.0, // "We just big boys, a.k.a. 촌놈"
        lineId: "lrc-5",
        targetWord: "촌놈",
        romanization: "chonnom",
        meaning: "Chicos de pueblo / Chicos sencillos",
        instruction: "¿Con qué término coloquial y humilde se definen los miembros recordando sus orígenes?",
        sentence: {
          before: "We just big boys, a.k.a. ",
          blank: "촌놈",
          after: ".",
          translation: "Solo somos chicos grandes, también conocidos como chicos de pueblo."
        },
        hint: "Es un término tradicional coreano para personas provenientes de fuera de Seúl (del campo o provincia).",
        options: [
          { id: "opt-1", text: "촌놈", romanization: "chonnom", meaning: "Chicos de provincia / pueblo", isCorrect: true },
          { id: "opt-2", text: "영웅", romanization: "yeong-ung", meaning: "Héroe", isCorrect: false },
          { id: "opt-3", text: "스타", romanization: "seuta", meaning: "Estrella", isCorrect: false },
          { id: "opt-4", text: "선생", romanization: "seonsaeng", meaning: "Maestro", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Excelente! 촌놈 (chonnom) significa literalmente 'chico de campo o provincia'. BTS lo usa con orgullo para recordar que empezaron desde abajo fuera de las élites de la capital."
      },
      {
        id: "ch-tdk-3",
        activationTime: 76.0, // "알기 쉽게 설명해 줄까 baby?"
        lineId: "lrc-14",
        targetWord: "설명해",
        romanization: "seolmyeonghae",
        meaning: "Explicar",
        instruction: "Completa la frase con el verbo que significa 'explicar de manera sencilla':",
        sentence: {
          before: "알기 쉽게 ",
          blank: "설명해",
          after: " 줄까 baby?",
          translation: "¿Quieres que te lo explique de manera simple, baby?"
        },
        hint: "Deriva del sustantivo 설명 (explicación) + el verbo 하다 (hacer).",
        options: [
          { id: "opt-1", text: "설명해", romanization: "seolmyeonghae", meaning: "Explicar", isCorrect: true },
          { id: "opt-2", text: "보여줘", romanization: "boyeojwo", meaning: "Mostrar", isCorrect: false },
          { id: "opt-3", text: "도와줘", romanization: "dowajwo", meaning: "Ayudar", isCorrect: false },
          { id: "opt-4", text: "들려줘", romanization: "deullyeojwo", meaning: "Hacer escuchar", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Fantástico! 설명하다 (seolmyeonghada) significa 'explicar'. La expresión '알기 쉽게 설명하다' significa explicar algo claramente para que sea fácil de entender."
      },
      {
        id: "ch-tdk-4",
        activationTime: 95.0, // "Uh, we can't relate, 그냥 사람 일곱인데"
        lineId: "lrc-18",
        targetWord: "사람",
        romanization: "saram",
        meaning: "Persona / Humano",
        instruction: "¿Qué palabra coreana fundamental destaca BTS para recordar que solo son 'siete personas'?",
        sentence: {
          before: "Uh, we can't relate, 그냥 ",
          blank: "사람",
          after: " 일곱인데.",
          translation: "No nos vemos así, solo somos siete personas normales."
        },
        hint: "Es una de las palabras más importantes del idioma coreano, significa 'ser humano' o 'persona'.",
        options: [
          { id: "opt-1", text: "사람", romanization: "saram", meaning: "Persona / Humano", isCorrect: true },
          { id: "opt-2", text: "친구", romanization: "chingu", meaning: "Amigo", isCorrect: false },
          { id: "opt-3", text: "가수", romanization: "gasu", meaning: "Cantante", isCorrect: false },
          { id: "opt-4", text: "형제", romanization: "hyeongje", meaning: "Hermanos", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Muy bien! 사람 (saram) significa 'persona' o 'humano'. BTS recuerda humildemente con '그냥 사람 일곱인데' (solo somos siete personas normales) que su esencia humana sigue intacta a pesar de la fama mundial."
      }
    ]
  },
  {
    id: "ateez-bad-jp",
    catalogNumber: "Canción 3",
    title: "Canción 3: BAD (Japanese Ver.)",
    songName: "BAD (Japanese Ver.)",
    artist: "ATEEZ",
    lang: "ja",
    languageLabel: "Japonés (日本語)",
    // Video musical oficial (también sirve como pista de audio)
    videoPath: "/music/ateez-bad-jp-mv.mp4",
    audioFile: "ateez-bad-jp-mv.mp4",
    audioPath: "/music/ateez-bad-jp-mv.mp4",
    // Archivo de sincronización LRC en public/music/
    lrcFile: "ateez-bad-jp.lrc",
    lrcPath: "/music/ateez-bad-jp.lrc",
    duration: 155,
    introOffsetSeconds: 8,
    level: "Intermedio · Vocabulario Japonés y Expresión",
    levelBadge: "Nivel 3 · JP",
    theme: "Magnetismo, ritmo latino-japonés y pasión",
    accentColor: "#0f172a",
    disclaimer: "Letras y pronunciación de ATEEZ (BAD - Japanese Ver.) para práctica auditiva y fonética del idioma japonés.",

    // Transcripción educativa .lrc alineada con la pista oficial
    rawLrc: `[ti:BAD (Japanese Ver.)]
[ar:ATEEZ]
[al:HIKARI Music Learning · 日本語]
[offset:0]
[00:00.00] (Intro musical de ATEEZ) | (Intro) | (Introducción de BAD - Japanese Ver.)
[00:08.20] Your name stuck on my tongue | Your name stuck on my tongue | Tu nombre quedó en mi lengua
[00:10.14] No words but say too much | No words but say too much | Sin palabras, pero dice demasiado
[00:12.05] Every time I wanna go and get gone | Every time I wanna go and get gone | Cada vez que quiero irme y desaparecer
[00:13.81] You stop me with one touch | You stop me with one touch | Me detienes con un solo toque
[00:16.26] くらっとするその笑顔 | Kuratto suru sono egao | Esa sonrisa tuya que hace perder el equilibrio
[00:18.16] 盲目さ Stuck in your halo | Mōmoku sa Stuck in your halo | Estoy ciego, atrapado en tu halo
[00:20.15] もう僕はただ虜 | Mō boku wa tada toriko | Ya soy solamente tu cautivo
[00:21.97] I feel like if we go Latina like, like | I feel like if we go Latina like, like | Siento como si fuéramos al estilo latino
[00:23.69] Curves along her body got the people calling it photoshop | Curves along her body got the people calling it photoshop | Sus curvas hacen que todos digan que es photoshop
[00:27.43] She'll be going places wake up in Vegas nah | She'll be going places wake up in Vegas nah | Va a todos lados, despierta en Las Vegas
[00:30.37] She don't stop | She don't stop | Ella no se detiene
[00:31.62] 魅力にとろけて 我を忘れて | Miryoku ni torokete ware o wasurete | Derritiéndome por tu encanto, olvidándome de mí
[00:35.47] 君にもう溺れて 溺れて 溺れて | Kimi ni mō oborete oborete oborete | Ahogándome ya en ti, sumergido en ti
[00:38.66] She's so BAD BAD BAD BAD BAD BAD BAD | She's so BAD BAD BAD BAD BAD BAD BAD | Ella es tan irresistible
[00:42.51] She's so BAD | She's so BAD | Ella es tan intensa
[00:45.44] Run it all night solo | Run it all night solo | Toda la noche sin parar
[00:46.93] BAD BAD BAD BAD BAD BAD BAD | BAD BAD BAD BAD BAD BAD BAD | Tan intensa e imparable
[00:50.26] She's so BAD | She's so BAD | Ella es tan irresistible
[00:53.14] Run it all night solo | Run it all night solo | Toda la noche sin parar
[00:54.80] Tú me tienes loco, toda la noche, loco contigo | Tú me tienes loco, toda la noche, loco contigo | Tú me tienes loco toda la noche contigo
[00:58.50] Wild when you tease, tan lento, ritmo peligroso | Wild when you tease, tan lento, ritmo peligroso | Salvaje cuando provocas, ritmo peligroso
[01:02.20] 刺激的 brr 香り高き amiga | Shigekiteki brr kaori takaki amiga | Estimulante, amiga de fragancia exquisita
[01:05.50] Bella figura, got that peso 狂おしい Olé, mi Dios, so BAD | Bella figura, got that peso kuruoshii Olé, mi Dios, so BAD | Bella figura, enloquecedor, Dios mío
[01:09.50] She way too fine for the room, VIP member | She way too fine for the room, VIP member | Demasiado espectacular, verdadero miembro VIP
[01:13.80] I don't even smoke, classic like a Cohiba Cuban | I don't even smoke, classic like a Cohiba Cuban | Ni siquiera fumo, estilo clásico
[01:18.20] Her voice in my head, that's all I wanna hear | Her voice in my head, that's all I wanna hear | Su voz en mi cabeza es todo lo que quiero oír
[01:20.10] Got me writing poems, in my zone, Shakespeare | Got me writing poems, in my zone, Shakespeare | Me tiene escribiendo poemas como Shakespeare
[01:22.00] Caught in her web, she a spidey | Caught in her web, she a spidey | Atrapado en su red
[01:23.90] チョン・ヤン・ゴ・チュ Vibe she spicy (Fuego) | Cheongyang-gochu vibe she spicy Fuego | Vibra picante, puro fuego
[01:26.50] She's so BAD BAD BAD BAD BAD BAD BAD | She's so BAD BAD BAD BAD BAD BAD BAD | Ella es tan irresistible
[01:30.50] She's so BAD · Run it all night solo | She's so BAD · Run it all night solo | Ella es tan intensa, toda la noche sin parar
[01:33.60] BAD BAD BAD BAD BAD BAD BAD | BAD BAD BAD BAD BAD BAD BAD | Tan intensa e imparable
[01:37.60] She's so BAD · Run it all night solo | She's so BAD · Run it all night solo | Ella es tan irresistible, toda la noche sin parar
[01:41.00] Yeah, she's so used to all 'em flashes, Mona Lisa | Yeah, she's so used to all 'em flashes, Mona Lisa | Acostumbrada a todos los flashes, Mona Lisa
[01:44.70] The way she's dancing looking red hot, señorita | The way she's dancing looking red hot, señorita | Cómo baila luciendo espectacular, señorita
[01:48.20] 探し求めていた Euphoria | Sagashimotomete ita Euphoria | La euforia que tanto había buscado
[01:51.80] 捧げたい全て La Victoria | Sasagetai subete La Victoria | Quiero entregarlo todo, la victoria
[01:55.20] She's so BAD · She's so BAD · She's so BAD every day | She's so BAD · She's so BAD · She's so BAD every day | Tan irresistible todos los días
[02:01.30] Way she's moving up the tempo, switching up the pace | Way she's moving up the tempo, switching up the pace | Cómo sube el ritmo y cambia el paso
[02:05.10] Love the way she's goin' loco · I feel like if we go Latina like, like | Love the way she's goin' loco · I feel like if we go Latina like, like | Me encanta cómo se vuelve loca, estilo latino
[02:20.00] ATEEZ · BAD (Japanese Ver.) | ATEEZ · BAD (Japanese Ver.) | Práctica de japonés completada`,

    // Lista de desafíos interactivos continuos sincronizados
    challenges: [
      {
        id: "ch-bad-1",
        activationTime: 18.0, // Justo tras "くらっとするその笑顔"
        lineId: "lrc-5",
        targetWord: "笑顔",
        romanization: "egao",
        meaning: "Sonrisa / Rostro sonriente",
        instruction: "Escucha el verso en japonés. ¿Qué palabra significa 'sonrisa'?",
        sentence: {
          before: "くらっとするその",
          blank: "笑顔",
          after: "。",
          translation: "Esa sonrisa tuya que me deja mareado."
        },
        hint: "Combina los kanjis 笑 (reír/sonreír) y 顔 (rostro).",
        options: [
          { id: "opt-1", text: "笑顔", romanization: "egao", meaning: "Sonrisa", isCorrect: true },
          { id: "opt-2", text: "涙", romanization: "namida", meaning: "Lágrimas", isCorrect: false },
          { id: "opt-3", text: "夜空", romanization: "yozora", meaning: "Cielo nocturno", isCorrect: false },
          { id: "opt-4", text: "言葉", romanization: "kotoba", meaning: "Palabra", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Excelente! 笑顔 (えがお / egao) significa 'sonrisa' o 'rostro sonriente'. Es una de las palabras más expresivas del vocabulario japonés."
      },
      {
        id: "ch-bad-2",
        activationTime: 21.8, // Tras "もう僕はただ虜"
        lineId: "lrc-7",
        targetWord: "虜",
        romanization: "toriko",
        meaning: "Cautivo / Prisionero",
        instruction: "Completa la frase con el sustantivo japonés que significa 'cautivo' o 'prisionero':",
        sentence: {
          before: "もう僕はただ",
          blank: "虜",
          after: "。",
          translation: "Ya soy solamente tu cautivo."
        },
        hint: "Se pronuncia 'toriko' y se usa frecuentemente en canciones para decir 'cautivado por alguien'.",
        options: [
          { id: "opt-1", text: "虜", romanization: "toriko", meaning: "Cautivo / Prisionero", isCorrect: true },
          { id: "opt-2", text: "友達", romanization: "tomodachi", meaning: "Amigo", isCorrect: false },
          { id: "opt-3", text: "未来", romanization: "mirai", meaning: "Futuro", isCorrect: false },
          { id: "opt-4", text: "世界", romanization: "sekai", meaning: "Mundo", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Muy bien! 虜 (とりこ / toriko) significa 'prisionero' o 'cautivo'. La frase 'もう僕はただ虜' expresa quedar completamente cautivado."
      },
      {
        id: "ch-bad-3",
        activationTime: 34.5, // Tras "魅力にとろけて"
        lineId: "lrc-12",
        targetWord: "魅力",
        romanization: "miryoku",
        meaning: "Encanto / Atractivo",
        instruction: "¿Qué palabra japonesa expresa 'encanto' o 'magnetismo' en este verso?",
        sentence: {
          before: "",
          blank: "魅力",
          after: "にとろけて。",
          translation: "Derritiéndome por tu encanto."
        },
        hint: "Comienza con el kanji 魅 (fascinar/encantar) y termina con 力 (fuerza/poder).",
        options: [
          { id: "opt-1", text: "魅力", romanization: "miryoku", meaning: "Encanto / Atractivo", isCorrect: true },
          { id: "opt-2", text: "記憶", romanization: "kioku", meaning: "Memoria / Recuerdo", isCorrect: false },
          { id: "opt-3", text: "約束", romanization: "yakusoku", meaning: "Promesa", isCorrect: false },
          { id: "opt-4", text: "季節", romanization: "kisetsu", meaning: "Estación del año", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Perfecto! 魅力 (みりょく / miryoku) significa 'encanto' o 'atractivo'. Es un término muy útil tanto en la música como en conversaciones cotidianas."
      },
      {
        id: "ch-bad-4",
        activationTime: 64.5, // En "刺激的 brr · 香り高き amiga"
        lineId: "lrc-22",
        targetWord: "香り",
        romanization: "kaori",
        meaning: "Aroma / Fragancia",
        instruction: "Identifica la palabra japonesa que significa 'aroma' o 'fragancia':",
        sentence: {
          before: "刺激的 · ",
          blank: "香り",
          after: "高き amiga。",
          translation: "Estimulante · Amiga de fragancia exquisita."
        },
        hint: "Se lee 'kaori' y también es un nombre propio japonés muy conocido.",
        options: [
          { id: "opt-1", text: "香り", romanization: "kaori", meaning: "Aroma / Fragancia", isCorrect: true },
          { id: "opt-2", text: "光", romanization: "hikari", meaning: "Luz", isCorrect: false },
          { id: "opt-3", text: "風", romanization: "kaze", meaning: "Viento", isCorrect: false },
          { id: "opt-4", text: "音", romanization: "oto", meaning: "Sonido", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Fantástico! 香り (かおり / kaori) significa 'aroma' o 'fragancia'. Combinado con 高き (takaki, elevado/noble), describe un aroma elegante y memorable."
      }
    ]
  },
  {
    id: "jhope-more",
    catalogNumber: "Canción 4",
    title: "Canción 4: MORE",
    songName: "MORE",
    artist: "j-hope",
    lang: "ko",
    languageLabel: "Coreano (한국어)",
    videoPath: "/music/jhope-more-mv.mp4",
    audioFile: "jhope-more-mv.mp4",
    audioPath: "/music/jhope-more-mv.mp4",
    lrcFile: "jhope-more.lrc",
    lrcPath: "/music/jhope-more.lrc",
    duration: 237,
    introOffsetSeconds: 19,
    level: "Intermedio · Hip-Hop y Vocabulario Creativo",
    levelBadge: "Nivel 4 · KR",
    theme: "Pasión artística, aprendizaje continuo y superación",
    accentColor: "#0f172a",
    disclaimer: "Letras y pronunciación de j-hope (MORE) para práctica auditiva y fonética del idioma coreano.",

    rawLrc: `[ti:MORE]
[ar:j-hope]
[al:Jack In The Box · HIKARI Music Learning]
[offset:0]
[00:00.00] (Intro visual del videoclip oficial) | (Visual Intro) | (Escena inicial de j-hope en el videoclip oficial)
[00:19.53] Yeah, I'm thirsty | Yeah, I'm thirsty | Sí, tengo sed (de más)
[00:21.05] 필요해 비트 위 surfin' | Piryohae biteu wi surfin' | Necesito surfear sobre el ritmo
[00:23.00] 난 물 만난 물고기 | Nan mul mannan mulgogi | Soy un pez que encontró el agua
[00:25.04] Soak up the music | Soak up the music | Empapándome de la música
[00:26.96] Eenie meenie miney mo | Eenie meenie miney mo | De tin marín
[00:29.08] 춤추는 아기 flow | Chumchuneun agi flow | Flujo de un niño que baila
[00:30.93] Keep my passion, I gotta go | Keep my passion, I gotta go | Mantengo mi pasión, debo seguir
[00:33.02] I'm still (not enough) | I'm still (not enough) | Sigo sintiendo que no es suficiente
[00:37.00] 십일년째 독학 중 | Sibil-nyeonjjae dokhak jung | Once años aprendiendo de forma autodidacta
[00:38.90] 내 형광 밑줄은 배움의 미학뿐 | Nae hyeong-gwang mitjureun baeum-ui mihakppun | Mi subrayado fluorescente es la estética del aprendizaje
[00:41.50] 끝이 없는 학습 | Kkeut-i eomneun hakseup | Un aprendizaje que no tiene fin
[00:43.40] 부딪히고 넘어지며 나오는 작품 | Buditchigo neomeojimyeo naoneun jakpum | Una obra que nace tras chocar y caer
[00:46.50] 이 위치에서도 make it move | I wichieseo-do make it move | Incluso desde este lugar lo hago moverse
[00:48.80] Make it mine, make it right | Make it mine, make it right | Lo hago mío, lo hago bien
[00:50.80] 또 누군가의 favorite song, huh | Tto nugungaui favorite song, huh | La canción favorita de alguien más
[00:53.00] 그게 나의 삶의 반 삶의 이유 삶의 낙 | Geuge naui salm-ui ban salm-ui iyu salm-ui nak | Es la mitad de mi vida, mi razón y mi alegría
[00:55.50] 원동력으로 carry on | Wondongnyeog-euro carry on | Con esa fuerza motriz sigo adelante
[00:57.80] Bring it all · I'm doing it all | Bring it all · I'm doing it all | Tráiganlo todo, lo estoy haciendo todo
[01:00.50] Hah! Shout out · I say: More | Hah! Shout out · I say: More | ¡Griten! Yo digo: Más
[01:03.20] Hah! Yeah, right! 'Cause I want some more | Hah! Yeah, right! 'Cause I want some more | ¡Así es! Porque quiero aún más
[01:05.80] Hah! Shout out · I say: More | Hah! Shout out · I say: More | ¡Griten! Yo digo: Más
[01:08.00] Hah! Yeah, right! 'Cause I want some more | Hah! Yeah, right! 'Cause I want some more | ¡Así es! Porque quiero aún más
[01:10.50] 귀에 kick snare, 들림 hit that | Gwie kick snare, deullim hit that | Kick y snare en el oído, cuando suena lo golpeo
[01:13.00] 몸이 쉴 새 없이 직행, make my mixtape | Mom-i swil sae eopsi jikhaeng, make my mixtape | Sin descanso directo a crear mi mixtape
[01:15.50] 피드백 와도 get back | Pideubaek wado get back | Aunque lleguen críticas, regreso más fuerte
[01:17.50] 뭐든 달게 먹는 KitKat, 내겐 sweet 해 | Mwodeun dalge meokneun KitKat, naegen sweet hae | Lo tomo todo con dulzura, para mí es dulce
[01:20.20] 상호 관계, 참 유익해 | Sangho gwangye, cham yuikhae | Una relación mutua realmente enriquecedora
[01:22.20] 기름 주입해 주면 drive 해 또 난 beat에 | Gireum juiphae jumyeon drive hae tto nan beat-e | Si me dan combustible, conduzco sobre el beat
[01:25.00] 다들 주의해, 나 부주의해 | Dadeul juuihae, na bujuuihae | Todos tengan cuidado, voy sin frenos
[01:27.20] 예술이 배인 멋진 그림에 취해, 계속 Dali 들이대 | Yesur-i baein meotjin geurime chwihae | Embriagado por el arte, sigo creando como Dalí
[01:30.00] 원해 stadium with ma fans 아직까지도 | Wonhae stadium with ma fans ajikkkajido | Todavía quiero un estadio lleno con mis fans
[01:32.80] 쓸어 담어 모든 트로피 그래미까지도 | Sseureo dameo modeun teuropi geuraemikkajido | Barrer con todos los trofeos, hasta el Grammy
[01:35.20] 명예 부 다가 아니야, I already know it | Myeong-ye bu daga aniya, I already know it | El honor y la riqueza no lo son todo, ya lo sé
[01:38.00] My work makes me breathe, so I want MORE | My work makes me breathe, so I want MORE | Mi trabajo me hace respirar, por eso quiero MÁS
[01:40.80] Inhale inhale exhale exhale | Inhale inhale exhale exhale | Inhalo, exhalo
[01:43.20] 살아 숨 쉬는 거 같아 | Sara sum swineun geo gata | Siento que estoy vivo y respirando
[01:45.50] Bring it all · I'm doing it all | Bring it all · I'm doing it all | Tráiganlo todo, lo estoy haciendo todo
[01:48.50] Hah! Shout out · I say: More | Hah! Shout out · I say: More | ¡Griten! Yo digo: Más
[01:54.20] Hah! Shout out · I say: More | Hah! Shout out · I say: More | ¡Griten! Yo digo: Más
[02:01.00] Yeah, I'm thirsty · 필요해 비트 위 surfin' | Yeah, I'm thirsty · Piryohae biteu wi surfin' | Tengo sed, necesito surfear sobre el ritmo
[02:05.00] 난 물 만난 물고기 · Soak up the music | Nan mul mannan mulgogi · Soak up the music | Soy un pez en el agua, empapándome de música
[02:15.50] j-hope · MORE | j-hope · MORE | Práctica completada`,

    challenges: [
      {
        id: "ch-more-1",
        activationTime: 24.8,
        lineId: "lrc-3",
        targetWord: "물고기",
        romanization: "mulgogi",
        meaning: "Pez",
        instruction: "j-hope usa una expresión coreana que significa 'estar como pez en el agua'. Completa la frase:",
        sentence: {
          before: "난 물 만난 ",
          blank: "물고기",
          after: ".",
          translation: "Soy un pez que encontró el agua."
        },
        hint: "Combina 물 (agua) + 고기 (carne/criatura).",
        options: [
          { id: "opt-1", text: "물고기", romanization: "mulgogi", meaning: "Pez", isCorrect: true },
          { id: "opt-2", text: "바다", romanization: "bada", meaning: "Mar", isCorrect: false },
          { id: "opt-3", text: "하늘", romanization: "haneul", meaning: "Cielo", isCorrect: false },
          { id: "opt-4", text: "노래", romanization: "norae", meaning: "Canción", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Exacto! 물고기 (mulgogi) significa 'pez'. La expresión '물 만난 물고기' equivale a decir 'como pez en el agua', describiendo cómo j-hope fluye naturalmente sobre la música."
      },
      {
        id: "ch-more-2",
        activationTime: 43.2,
        lineId: "lrc-11",
        targetWord: "학습",
        romanization: "hakseup",
        meaning: "Aprendizaje / Estudio",
        instruction: "¿Qué palabra coreana significa 'aprendizaje' en el verso sobre estudiar sin fin?",
        sentence: {
          before: "끝이 없는 ",
          blank: "학습",
          after: ".",
          translation: "Un aprendizaje que no tiene fin."
        },
        hint: "Proviene de 學 (estudiar) y 習 (practicar).",
        options: [
          { id: "opt-1", text: "학습", romanization: "hakseup", meaning: "Aprendizaje", isCorrect: true },
          { id: "opt-2", text: "휴식", romanization: "hyusik", meaning: "Descanso", isCorrect: false },
          { id: "opt-3", text: "여행", romanization: "yeohaeng", meaning: "Viaje", isCorrect: false },
          { id: "opt-4", text: "기억", romanization: "gieok", meaning: "Recuerdo", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Muy bien! 학습 (hakseup) significa 'aprendizaje'. j-hope destaca que incluso tras más de una década de carrera sigue estudiando y perfeccionando su arte."
      },
      {
        id: "ch-more-3",
        activationTime: 46.2,
        lineId: "lrc-12",
        targetWord: "작품",
        romanization: "jakpum",
        meaning: "Obra / Creación",
        instruction: "Completa el verso con el sustantivo coreano que significa 'obra' o 'creación artística':",
        sentence: {
          before: "부딪히고 넘어지며 나오는 ",
          blank: "작품",
          after: ".",
          translation: "Una obra que nace tras chocar y caer."
        },
        hint: "Se usa para hablar de una obra de arte, música o literatura.",
        options: [
          { id: "opt-1", text: "작품", romanization: "jakpum", meaning: "Obra / Creación", isCorrect: true },
          { id: "opt-2", text: "약속", romanization: "yaksok", meaning: "Promesa", isCorrect: false },
          { id: "opt-3", text: "시간", romanization: "sigan", meaning: "Tiempo", isCorrect: false },
          { id: "opt-4", text: "마음", romanization: "maeum", meaning: "Corazón", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Brillante! 작품 (jakpum) significa 'obra' o 'pieza artística'. Expresa que los mejores resultados nacen del esfuerzo y de superar caídas."
      },
      {
        id: "ch-more-4",
        activationTime: 97.5,
        lineId: "lrc-34",
        targetWord: "명예",
        romanization: "myeong-ye",
        meaning: "Honor / Prestigio",
        instruction: "¿Qué palabra coreana significa 'honor' o 'prestigio' en la reflexión de j-hope?",
        sentence: {
          before: "",
          blank: "명예",
          after: " 부 다가 아니야, I already know it.",
          translation: "El honor y la riqueza no lo son todo, ya lo sé."
        },
        hint: "Aparece al inicio de la frase junto a 부 (riqueza).",
        options: [
          { id: "opt-1", text: "명예", romanization: "myeong-ye", meaning: "Honor / Prestigio", isCorrect: true },
          { id: "opt-2", text: "행복", romanization: "haengbok", meaning: "Felicidad", isCorrect: false },
          { id: "opt-3", text: "사랑", romanization: "sarang", meaning: "Amor", isCorrect: false },
          { id: "opt-4", text: "희망", romanization: "huimang", meaning: "Esperanza", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Excelente! 명예 (myeong-ye) significa 'honor' o 'reputación'. Aquí j-hope reafirma que su motor principal es respirar a través de su trabajo creativo."
      }
    ]
  },
  {
    id: "agust-d-haegeum",
    catalogNumber: "Canción 5",
    title: "Canción 5: 해금 (Haegeum)",
    songName: "해금 (Haegeum)",
    artist: "Agust D",
    lang: "ko",
    languageLabel: "Coreano (한국어)",
    videoPath: "/music/agust-d-haegeum-mv.mp4",
    audioFile: "agust-d-haegeum-mv.mp4",
    audioPath: "/music/agust-d-haegeum-mv.mp4",
    lrcFile: "agust-d-haegeum.lrc",
    lrcPath: "/music/agust-d-haegeum.lrc",
    duration: 275,
    introOffsetSeconds: 50,
    level: "Avanzado · Crítica Social y Fonética",
    levelBadge: "Nivel 5 · KR",
    theme: "Libertad de pensamiento, música tradicional y hip-hop",
    accentColor: "#0f172a",
    disclaimer: "Letras y pronunciación de Agust D (해금 / Haegeum) para práctica auditiva y fonética del idioma coreano.",

    rawLrc: `[ti:해금 (Haegeum)]
[ar:Agust D]
[al:D-DAY · HIKARI Music Learning]
[offset:0]
[00:00.00] (Intro cinematográfica del videoclip oficial) | (Cinematic Intro) | (Escena inicial de Agust D en el videoclip oficial)
[00:42.50] Yeah, yeah · Okay, okay · Yeah, yeah, yeah | Yeah, yeah · Okay, okay | Inicio del ritmo (Haegeum)
[00:50.00] 이 노래는 해금, yeah (uh) | I noraeneun haegeum, yeah (uh) | Esta canción es levantar la prohibición (Haegeum)
[00:53.00] 올라타 봐 지금, yeah (uh) | Ollata bwa jigeum, yeah (uh) | Súbete ahora mismo
[00:55.30] 복작대는 리듬 어쩌면 | Bokjakdaeneun rideum eojjeomyeon | Este ritmo bullicioso, tal vez
[00:57.30] 이 또한 또 다른 해금 (woo) | I ttohan tto dareun haegeum (woo) | Esto también es otro Haegeum
[00:59.30] 이 노래는 해금, yeah (uh) | I noraeneun haegeum, yeah (uh) | Esta canción es Haegeum
[01:02.00] 올라타 봐 지금, yeah (uh) | Ollata bwa jigeum, yeah (uh) | Súbete ahora mismo
[01:04.30] 복작대는 리듬 어쩌면 | Bokjakdaeneun rideum eojjeomyeon | Este ritmo bullicioso, tal vez
[01:06.30] 이 또한 또 다른 해금 (woo) | I ttohan tto dareun haegeum (woo) | Esto también es otro Haegeum
[01:08.50] 이 노래는 해금, yeah | I noraeneun haegeum, yeah | Esta canción es Haegeum
[01:11.00] 올라타 봐 지금, yeah (uh, uh) | Ollata bwa jigeum, yeah (uh, uh) | Súbete ahora
[01:13.50] 복작대는 리듬 어쩌면 | Bokjakdaeneun rideum eojjeomyeon | Este ritmo bullicioso, tal vez
[01:15.70] 이 또한 또 다른 해금, yeah (woo) | I ttohan tto dareun haegeum, yeah (woo) | Esto también es otro Haegeum
[01:18.30] 해석들은 자유, yeah (okay) | Haeseokdeureun jayu, yeah (okay) | Las interpretaciones son libres
[01:20.40] 개소리는 아웃, yeah (okay) | Gaesorineun aut, yeah (okay) | Las tonterías quedan fuera
[01:22.50] 표현들의 자유 | Pyohyeondeurui jayu | La libertad de expresión
[01:24.20] 어쩌면 누군가의 죽음 사유 (okay, okay) | Eojjeomyeon nugungaui jugeum sayu | A veces la causa de la caída de alguien
[01:27.40] 그것 또한 자유일런지 | Geugeot ttohan jayuilleonji | ¿Acaso eso también será libertad?
[01:29.80] 당신의 판단과 추측엔 확실한 신념들이 있는지 | Dangsinui pandangwa chucheugen hwaksilhan sinnyeomdeuri inneunji | ¿Hay convicciones firmes en tus juicios y suposiciones?
[01:34.40] 당신의 자유와 타인의 자유가 동일하다 믿는지 | Dangsinui jayuwa tainui jayuga dongilhada minneunji | ¿Crees que tu libertad y la libertad ajena son iguales?
[01:39.00] 그렇다면 주저 말고 올라타 봐 | Geureotamyeon jujeo malgo ollata bwa | Entonces no dudes y súbete
[01:41.70] 금지된 것들로부터의 해방 | Geumjidoen geotdeullobuteoui haebang | Liberación de todo lo que estaba prohibido
[01:44.30] 각자의 취향조차 이해들을 못 하는 불행한 | Gakjaui chwihyangjocha ihaedeureul mot haneun bulhaenghan | Infelices que ni siquiera comprenden los gustos de cada uno
[01:48.20] 이 시대를 살아가는 이들을 (woo) | I sidaereul saraganeun ideureul (woo) | Para quienes viven en esta época
[01:51.00] 위한 이 노랜 금지된 것을 푸는 것뿐이지 | Wihan i noraen geumjidoen geoseul puneun geotppuniji | Esta canción solo busca desatar lo prohibido
[01:55.50] 허나 자유와 방종의 차이쯤은 부디 구분하길 | Heona jayuwa bangjongui chaijjeumeun budi gubunhagil | Pero por favor distingue entre libertad y libertinaje
[02:00.50] 이 노래는 해금 | I noraeneun haegeum | Esta canción es Haegeum
[02:01.50] 쏟아지는 정보들은 · 상상의 자유들을 | Ssodajineun jeongbodeureun · sangsangui jayudeureul | El torrente de información · las libertades de imaginar
[02:05.70] 금지시킴과 동시에 사상의 통일성을 원해 | Geumjisikimgwa dongsie sasangui tongilseongeul wonhae | Al prohibir, buscan uniformar el pensamiento
[02:10.20] 꽤나 머리 아픈 각종 노이즈는 눈을 가리고 | Kkwaena meori apeun gakjong noijeuneun nuneul garigo | Tanto ruido agobiante nos venda los ojos
[02:14.90] 이제는 생각의 자유조차 범해 | Ijeneun saenggagui jayujocha beomhae | Ahora invaden hasta la libertad de pensar
[02:17.90] 각종 논란들은 판단들의 혼란을 | Gakjong nollan-deureun pandandeurui hollaneul | Las polémicas generan confusión en el juicio
[02:22.20] 야기시키고 또 쉴 틈 없이 생산되네, uh | Yagisikigo tto swil teum eopsi saengsandoene, uh | Se producen sin descanso
[02:27.00] 과연 우릴 금지시킨 건 무엇일까 · 어쩌면은 | Gwayeon uril geumjisikin geon mueosilkka | ¿Qué fue realmente lo que nos impuso límites?
[02:32.50] 이 노래는 해금, yeah (uh) | I noraeneun haegeum, yeah (uh) | Esta canción es Haegeum
[02:35.50] 올라타 봐 지금, yeah (uh) | Ollata bwa jigeum, yeah (uh) | Súbete ahora mismo
[02:37.70] 복작대는 리듬 어쩌면 · 이 또한 또 다른 해금 | Bokjakdaeneun rideum eojjeomyeon | Este ritmo bullicioso, otro Haegeum
[02:42.00] 이 노래는 해금, yeah (uh) | I noraeneun haegeum, yeah (uh) | Esta canción es Haegeum
[02:51.00] 이 노래는 해금, yeah · 올라타 봐 지금 | I noraeneun haegeum, yeah · ollata bwa jigeum | Esta canción es Haegeum, súbete ahora
[03:01.00] 주저 말고 올라타 봐 · 금지된 것들로부터의 해방 | Jujeo malgo ollata bwa · geumjidoen geotdeullobuteoui haebang | Súbete sin dudar, liberación de lo prohibido
[03:17.80] 허나 자유와 방종의 차이쯤은 부디 구분하길 | Heona jayuwa bangjongui chaijjeumeun budi gubunhagil | Distingue siempre entre libertad y libertinaje
[03:23.00] 이 노래는 해금 | I noraeneun haegeum | Esta canción es Haegeum`,

    challenges: [
      {
        id: "ch-hg-1",
        activationTime: 52.5,
        lineId: "lrc-2",
        targetWord: "해금",
        romanization: "haegeum",
        meaning: "Levantar una prohibición / Instrumento tradicional",
        instruction: "Agust D abre el estribillo con un juego de palabras doble. Completa la frase:",
        sentence: {
          before: "이 노래는 ",
          blank: "해금",
          after: ", yeah.",
          translation: "Esta canción es Haegeum (levantar la prohibición)."
        },
        hint: "Es el título de la canción y también el nombre del instrumento de dos cuerdas que suena en la pista.",
        options: [
          { id: "opt-1", text: "해금", romanization: "haegeum", meaning: "Haegeum / Levantar prohibición", isCorrect: true },
          { id: "opt-2", text: "노래", romanization: "norae", meaning: "Canción", isCorrect: false },
          { id: "opt-3", text: "세상", romanization: "sesang", meaning: "Mundo", isCorrect: false },
          { id: "opt-4", text: "약속", romanization: "yaksok", meaning: "Promesa", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Excelente! 해금 (haegeum) significa tanto el instrumento tradicional coreano de cuerdas como 'levantar una prohibición' (解禁), dando un doble sentido brillante al tema."
      },
      {
        id: "ch-hg-2",
        activationTime: 84.0,
        lineId: "lrc-16",
        targetWord: "자유",
        romanization: "jayu",
        meaning: "Libertad",
        instruction: "¿Qué sustantivo coreano significa 'libertad' en el verso sobre la libertad de expresión?",
        sentence: {
          before: "표현들의 ",
          blank: "자유",
          after: ".",
          translation: "La libertad de expresión."
        },
        hint: "Es uno de los conceptos centrales de todo el álbum D-DAY.",
        options: [
          { id: "opt-1", text: "자유", romanization: "jayu", meaning: "Libertad", isCorrect: true },
          { id: "opt-2", text: "진실", romanization: "jinsil", meaning: "Verdad", isCorrect: false },
          { id: "opt-3", text: "시간", romanization: "sigan", meaning: "Tiempo", isCorrect: false },
          { id: "opt-4", text: "미래", romanization: "mirai", meaning: "Futuro", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Muy bien! 자유 (jayu) significa 'libertad'. Agust D reflexiona sobre la diferencia entre la verdadera libertad (자유) y el libertinaje (방종)."
      },
      {
        id: "ch-hg-3",
        activationTime: 103.8,
        lineId: "lrc-22",
        targetWord: "해방",
        romanization: "haebang",
        meaning: "Liberación / Emancipación",
        instruction: "Completa la frase con la palabra que significa 'liberación' de lo prohibido:",
        sentence: {
          before: "금지된 것들로부터의 ",
          blank: "해방",
          after: ".",
          translation: "Liberación de todo lo que estaba prohibido."
        },
        hint: "Comienza igual que 해금 con 해 (desatar/soltar).",
        options: [
          { id: "opt-1", text: "해방", romanization: "haebang", meaning: "Liberación", isCorrect: true },
          { id: "opt-2", text: "희망", romanization: "huimang", meaning: "Esperanza", isCorrect: false },
          { id: "opt-3", text: "도전", romanization: "dojeon", meaning: "Desafío", isCorrect: false },
          { id: "opt-4", text: "선택", romanization: "seontaek", meaning: "Elección", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Perfecto! 해방 (haebang) significa 'liberación'. Se relaciona directamente con la idea de romper restricciones innecesarias."
      },
      {
        id: "ch-hg-4",
        activationTime: 124.5,
        lineId: "lrc-28",
        targetWord: "정보",
        romanization: "jeongbo",
        meaning: "Información",
        instruction: "¿Qué palabra coreana significa 'información' en la frase sobre el exceso de datos?",
        sentence: {
          before: "쏟아지는 ",
          blank: "정보",
          after: "들은 상상의 자유들을...",
          translation: "El torrente de información (limita) la libertad de imaginar..."
        },
        hint: "Se pronuncia 'jeongbo' y se usa a diario en noticias y tecnología.",
        options: [
          { id: "opt-1", text: "정보", romanization: "jeongbo", meaning: "Información", isCorrect: true },
          { id: "opt-2", text: "기억", romanization: "gieok", meaning: "Recuerdo", isCorrect: false },
          { id: "opt-3", text: "이유", romanization: "iyu", meaning: "Razón", isCorrect: false },
          { id: "opt-4", text: "질문", romanization: "jilmun", meaning: "Pregunta", isCorrect: false }
        ],
        correctAnswer: "opt-1",
        correctOptionId: "opt-1",
        xpPoints: 10,
        explanation: "¡Fantástico! 정보 (jeongbo) significa 'información'. En este verso Agust D critica cómo la saturación de información puede restringir el pensamiento propio."
      }
    ]
  }
];

// Asignar alias retrocompatible 'exercises' = 'challenges' para mantener compatibilidad con vistas previas
BTS_SONGS.forEach((song) => {
  song.exercises = song.challenges.map((ch) => ({
    ...ch,
    timestampSeconds: ch.activationTime
  }));
});

export const getSongById = (id) => BTS_SONGS.find((s) => s.id === id);
