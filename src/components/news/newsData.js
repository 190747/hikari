// =============================================================================
// HIKARI IDOL NEWS - Datos Oficiales de Colaboraciones y Campañas
// =============================================================================

import img1Mobile from "../../assets/NEWS/1.png";
import img2Mobile from "../../assets/NEWS/2.png";
import img3Mobile from "../../assets/NEWS/3.png";
import img4Mobile from "../../assets/NEWS/4.png";
import img5Mobile from "../../assets/NEWS/5.png";
import img6Mobile from "../../assets/NEWS/6.png";

import img11Pc from "../../assets/NEWS/11.png";
import img12Pc from "../../assets/NEWS/12.png";
import img13Pc from "../../assets/NEWS/13.png";
import img44Pc from "../../assets/NEWS/44.png";
import img55Pc from "../../assets/NEWS/55.png";
import img66Pc from "../../assets/NEWS/66.png";
import img7Pc from "../../assets/NEWS/7.png";

export const IDOL_STORIES = [
  {
    id: "story-jk",
    name: "Jung Kook",
    handle: "@bts.bighitofficial",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    hasUnseen: true,
    group: "BTS",
    color: "from-amber-400 via-rose-500 to-purple-600"
  },
  {
    id: "story-jh",
    name: "j-hope",
    handle: "@uarmyhope",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    hasUnseen: true,
    group: "BTS",
    color: "from-pink-500 via-purple-500 to-indigo-500"
  },
  {
    id: "story-felix",
    name: "Felix",
    handle: "@yong.lixx",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80",
    hasUnseen: true,
    group: "Stray Kids",
    color: "from-red-500 via-yellow-500 to-pink-500"
  },
  {
    id: "story-jennie",
    name: "Jennie",
    handle: "@jennierubyjane",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80",
    hasUnseen: false,
    group: "BLACKPINK",
    color: "from-fuchsia-500 to-pink-600"
  },
  {
    id: "story-v",
    name: "V",
    handle: "@thv",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    hasUnseen: false,
    group: "BTS",
    color: "from-emerald-400 to-teal-600"
  },
  {
    id: "story-hikari",
    name: "HIKARI News",
    handle: "@hikari.official",
    avatar: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=150&q=80",
    hasUnseen: true,
    group: "Official",
    color: "from-rose-600 to-red-800"
  }
];

export const INITIAL_NEWS_POSTS = [
  {
    id: "post-jungkook-calvin-klein",
    idolName: "Jung Kook",
    koreanName: "전정국",
    group: "BTS",
    communityName: "BTS Weverse",
    artistRole: "ARTIST",
    handle: "bts.bighitofficial",
    verified: true,
    location: "Calvin Klein Global HQ · New York / Seoul",
    avatarImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    avatarText: "JK",
    avatarBg: "#111827",
    timeAgo: "Hace 2 horas",
    dateFull: "2026.11.16. 18:45",
    // Para PC: 13.png | Para Móvil: 1.png (Ambas: THE JK EFFECT / JUNG KOOK x CALVIN KLEIN)
    pcImage: img13Pc,
    mobileImage: img1Mobile,
    alt: "Jung Kook para Calvin Klein - The JK Effect",
    campaignTitle: "THE JK EFFECT · JUNG KOOK × CALVIN KLEIN",
    headline: "El fenómeno global de Jeon Jung Kook: El poder de 'The JK Effect' redefine el denim y la moda contemporánea.",
    caption: `🔥 THE JK EFFECT ES REAL. Jeon Jung Kook, el 'Golden Maknae' de BTS, se consolida como embajador global definitivo de Calvin Klein Jeans & Underwear con una campaña de impacto colosal.

📸 Fotografiado bajo una estética minimalista en blanco, negro y mezclilla de los 90, Jung Kook luce la icónica chamarra vaquera desabotonada y los jeans rectos de archivo, complementados con la clásica banda elástica elogiada en todo el mundo.

💥 El impacto comercial fue inmediato: en menos de 24 horas del lanzamiento oficial, la colección se agotó en las boutiques de Seúl, Tokio, Nueva York y Ciudad de México, generando más de 2 billones de impresiones orgánicas en redes sociales y reafirmando por qué es conocido mundialmente como el "Sold Out King".

💬 "Quería mostrar un lado sincero, libre y auténtico de mi personalidad. La mezclilla de Calvin Klein tiene esa energía atemporal que me hace sentir con plena confianza en cualquier escenario", compartió Jung Kook.`,
    hashtags: ["#JungkookXCalvinKlein", "#TheJKEffect", "#JungKook", "#BTS", "#BTSARMY", "#CalvinKlein", "#HikariIdolNews", "#KFashion"],
    initialLikes: 5420830,
    comments: [
      {
        id: "c-101",
        author: "army_seoul_core",
        authorName: "Min-ji 💜",
        text: "Nobody does it like Jeon Jungkook! The fit, the attitude, the confidence... pure perfection 🔥💜",
        timeAgo: "Hace 1 h",
        likes: 1420
      },
      {
        id: "c-102",
        author: "hikari_collector_mx",
        authorName: "Carlos R.",
        text: "¡Qué nivel de sesión! La mezclilla noventera le queda increíble. Ya quiero que llegue la mercancía a HIKARI Shop 🇲🇽✨",
        timeAgo: "Hace 45 min",
        likes: 835
      },
      {
        id: "c-103",
        author: "fashion_insider_kr",
        authorName: "K-Vogue Watch",
        text: "Calvin Klein's stock literally jumped after this announcement. He didn't just model the collection, he made history.",
        timeAgo: "Hace 20 min",
        likes: 512
      }
    ]
  },
  {
    id: "post-jhope-samsung-galaxy",
    idolName: "j-hope",
    koreanName: "정호석",
    group: "BTS",
    communityName: "BTS Weverse",
    artistRole: "ARTIST",
    handle: "uarmyhope",
    verified: true,
    location: "Samsung Galaxy Studio · Seoul Unpacked",
    avatarImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    avatarText: "JH",
    avatarBg: "#4338ca",
    timeAgo: "Hace 5 horas",
    dateFull: "2026.11.16. 15:20",
    // Para PC: 12.png | Para Móvil: 2.png (Ambas: SAMSUNG x J-HOPE / BEYOND LIMITS / LIGHT UP THE FUTURE)
    pcImage: img12Pc,
    mobileImage: img2Mobile,
    alt: "j-hope para Samsung Galaxy - Beyond Limits & Light Up the Future",
    campaignTitle: "BEYOND LIMITS · SAMSUNG × J-HOPE",
    headline: "Light Up the Future: j-hope fusiona alta tecnología plegable y streetwear futurista en Seúl.",
    caption: `✨ MÁS ALLÁ DE LOS LÍMITES. Jung Hoseok (j-hope) ilumina el futuro de la mano de Samsung Galaxy como embajador estelar de la serie de dispositivos plegables Galaxy Z.

📱 Con el tono Lavender exclusivo y un diseño ultra compacto que cabe en la palma de tu mano, j-hope demuestra la versatilidad de la cámara FlexCam manos libres, ideal para creadores de contenido, bailarines y amantes de la fotografía urbana.

🎧 El photoshoot combina texturas de cuero negro, cadenas de estilo punk y acentos carmesí que dialogan con la pantalla exterior del dispositivo: "La tecnología ya no es solo una herramienta, es una extensión de tu propio ritmo y expresión artística", declaró Hobi en la presentación de Seúl.`,
    hashtags: ["#SamsungXJHope", "#GalaxyZFlip", "#BeyondLimits", "#LightUpTheFuture", "#jhope", "#uarmyhope", "#BTS", "#HikariTech"],
    initialLikes: 4719250,
    comments: [
      {
        id: "c-201",
        author: "hobi_sunshine_94",
        authorName: "Valentina G.",
        text: "Our sunshine looking so sharp and stylish with the lavender flip! He makes everything look so effortlessly cool ☀️💜",
        timeAgo: "Hace 3 h",
        likes: 980
      },
      {
        id: "c-202",
        author: "tech_seoul_daily",
        authorName: "Seoul Tech Review",
        text: "The FlexCam synergy with j-hope's dance choreography angles was pure marketing genius. 10/10 campaign.",
        timeAgo: "Hace 2 h",
        likes: 410
      },
      {
        id: "c-203",
        author: "andrea_kpop_fan",
        authorName: "Andrea H.",
        text: "Ese look total black con el teléfono lila contrasta hermoso. ¡Hoseok siempre marcando tendencia!",
        timeAgo: "Hace 1 h",
        likes: 275
      }
    ]
  },
  {
    id: "post-felix-dior-adidas",
    idolName: "Felix",
    koreanName: "이용복",
    group: "Stray Kids",
    communityName: "Stray Kids Weverse",
    artistRole: "ARTIST",
    handle: "yong.lixx",
    verified: true,
    location: "Paris Fashion Week / Streetwear Studio · Global Icon",
    avatarImg: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80",
    avatarText: "FX",
    avatarBg: "#991b1b",
    timeAgo: "Hace 8 horas",
    dateFull: "2026.11.16. 12:10",
    // Para PC: 11.png (FELIX X DIOR / ELEGANCE HAS A NEW FACE) | Para Móvil: 3.png (FELIX X ADIDAS / OWN THE MOMENT)
    pcImage: img11Pc,
    mobileImage: img3Mobile,
    alt: "Felix (Stray Kids) - Elegance Has a New Face & Own the Moment",
    campaignTitle: "ELEGANCE HAS A NEW FACE · FELIX × DIOR & ADIDAS",
    headline: "La fascinante dualidad de Felix: De la alta sastrería botánica a la vanguardia streetwear de las tres bandas.",
    caption: `🌟 LA NUEVA ERA DE LA ELEGANCIA Y EL ESTILO URBANO. Felix Lee, el magnético integrante de Stray Kids, continúa dominando las capitales de la moda mundial gracias a su versatilidad estética sin precedentes.

🌿 En la campaña de alta costura, Felix deslumbra con un traje sastre gris de corte impoluto entre follaje de monsteras, proyectando una belleza etérea bajo el lema "Elegance has a new face". Mientras que en su faceta streetwear con Adidas Originals ("Own The Moment"), adopta la comodidad de la clásica chaqueta de tres bandas en mezclilla azul marino con café en mano y su inconfundible cabello rubio platinado.

🕊️ Críticos de París y Tokio destacan su capacidad de transitar entre la sofisticación andrógina y el estilo urbano relajado con total naturalidad: "La moda para mí no tiene reglas fijas; es simplemente divertirse y ser dueño del momento presente", expresó Felix.`,
    hashtags: ["#Felix", "#StrayKids", "#FelixXDior", "#FelixXAdidas", "#STAY", "#OwnTheMoment", "#EleganceHasANewFace", "#HikariCulture"],
    initialLikes: 4138900,
    comments: [
      {
        id: "c-301",
        author: "stay_forever_lix",
        authorName: "Camila STAY 🐥",
        text: "Felix is an actual fairy prince! How can someone be so soft and so devastatingly handsome at the same time? 😭✨",
        timeAgo: "Hace 6 h",
        likes: 1890
      },
      {
        id: "c-302",
        author: "parisfashion_observer",
        authorName: "Lucie Moreau",
        text: "His presence in Paris literally stopped traffic. Felix brings a unique fairy-tale duality that fashion has been craving.",
        timeAgo: "Hace 4 h",
        likes: 742
      },
      {
        id: "c-303",
        author: "daniela_skz_mx",
        authorName: "Dani M.",
        text: "¡La chamarra de Adidas con el cabello rubio le queda fenomenal! Orgullo STAY siempre 🥟❤️",
        timeAgo: "Hace 2 h",
        likes: 615
      }
    ]
  },
  {
    id: "post-jennie-chanel",
    idolName: "Jennie",
    koreanName: "김제니",
    group: "BLACKPINK",
    communityName: "BLACKPINK Weverse",
    artistRole: "ARTIST",
    handle: "jennierubyjane",
    verified: true,
    location: "Chanel Fashion Studio · Paris / Seoul",
    avatarImg: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80",
    avatarText: "JN",
    avatarBg: "#18181b",
    timeAgo: "Hace 10 horas",
    dateFull: "2026.11.16. 10:15",
    // Para PC: 44.png | Para Móvil: 4.png (Ambas: SIMPLY ICONIC · CHANEL X JENNIE)
    pcImage: img44Pc,
    mobileImage: img4Mobile,
    alt: "Jennie (BLACKPINK) para CHANEL - Simply Iconic",
    campaignTitle: "SIMPLY ICONIC · CHANEL × JENNIE",
    headline: "Human Chanel: Jennie Kim reafirma su estatus de ícono mundial con el bolso Chanel 22 y sastrería en tweed.",
    caption: `🖤 SIMPLY ICONIC. Jennie Kim, la estrella de BLACKPINK y referente indiscutible de la moda global, deslumbra en la nueva entrega editorial de CHANEL, reafirmando por qué el mundo la conoce como la auténtica "Human Chanel".

✨ Portando una sofisticada chaqueta de tweed en tono rosa pastel con ribetes negros y el codiciado bolso Chanel 22 acolchado en piel brillante, Jennie equilibra el legado clásico de la maison parisina con el aura fresca y rebelde de la generación K-Pop.

💎 La artista, que ha sido embajadora global de Chanel desde 2017 y musa de la alta costura, expresó durante la sesión en París: "Chanel representa una elegancia que nunca pasa de moda, pero que te permite jugar, ser audaz y proyectar quién eres con total libertad".`,
    hashtags: ["#JennieXChanel", "#HumanChanel", "#Jennie", "#BLACKPINK", "#Chanel22", "#SimplyIconic", "#HikariIdolNews", "#KFashion"],
    initialLikes: 6184200,
    comments: [
      {
        id: "c-401",
        author: "blink_jennieruby",
        authorName: "Sofía BLINK 🌸",
        text: "There will NEVER be another Jennie Kim. The pink tweed with the Chanel 22 bag is literally royal behavior 👑🖤💖",
        timeAgo: "Hace 8 h",
        likes: 2450
      },
      {
        id: "c-402",
        author: "vogue_couture_daily",
        authorName: "Haute Tribune",
        text: "Jennie's impact on Chanel's brand perception among Gen Z is unprecedented. Pure elegance and undeniable charisma.",
        timeAgo: "Hace 5 h",
        likes: 1120
      },
      {
        id: "c-403",
        author: "mariana_kpop_mex",
        authorName: "Mariana R.",
        text: "¡Ese conjunto rosa le queda pintado! Jennie siempre impone tendencia mundial. ¡Reina total! ✨🇲🇽",
        timeAgo: "Hace 3 h",
        likes: 830
      }
    ]
  },
  {
    id: "post-v-cartier",
    idolName: "V",
    koreanName: "김태형",
    group: "BTS",
    communityName: "BTS Weverse",
    artistRole: "ARTIST",
    handle: "thv",
    verified: true,
    location: "Cartier Maison · Paris / Seoul",
    avatarImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    avatarText: "TH",
    avatarBg: "#064e3b",
    timeAgo: "Hace 14 horas",
    dateFull: "2026.11.16. 06:40",
    // Para PC: 55.png | Para Móvil: 5.png (Ambas: MENOS RUIDO, MÁS IMPACTO · CARTIER X TAEHYUNG)
    pcImage: img55Pc,
    mobileImage: img5Mobile,
    alt: "Kim Taehyung (V de BTS) para Cartier - Menos Ruido, Más Impacto",
    campaignTitle: "MENOS RUIDO, MÁS IMPACTO · CARTIER × TAEHYUNG",
    headline: "Fuerza magnética y elegancia felina: Kim Taehyung encarna el espíritu salvaje de Panthère de Cartier.",
    caption: `🐆 MENOS RUIDO, MÁS IMPACTO. Kim Taehyung (V de BTS) captura todas las miradas como embajador de la legendaria línea Panthère de Cartier, fusionando la sofisticación de la alta joyería con una estética campestre y contemplativa al aire libre.

🌿 Con un suéter de punto argyle en tonos olivo y gris, contrastado con shorts veraniegos y el icónico collar colgante de la pantera en oro blanco con ojos de esmeralda, Taehyung personifica la dualidad de serenidad y fuerza salvaje que define al felino de Cartier.

✨ Arnaud Carrez, Vicepresidente Senior de Cartier, declaró: "Taehyung posee esa mirada magnética, un aura creativa inigualable y una elegancia natural que dialoga perfectamente con la energía atemporal de Panthère".`,
    hashtags: ["#CartierXTaehyung", "#VForCartier", "#KimTaehyung", "#BTSV", "#PanthereDeCartier", "#MenosRuidoMasImpacto", "#BTS", "#HikariLuxury"],
    initialLikes: 5894100,
    comments: [
      {
        id: "c-501",
        author: "taehyung_aesthetic_95",
        authorName: "Lucía Vante 🐻",
        text: "The caption says it all: 'Menos ruido, más impacto'. Taehyung doesn't need to shout to own the whole room 💚✨",
        timeAgo: "Hace 11 h",
        likes: 2980
      },
      {
        id: "c-502",
        author: "jewelry_connoisseur",
        authorName: "High Jewelry Observer",
        text: "Cartier hit the jackpot with V. The contrast between the relaxed knitwear and the exquisite Panthère pendant is masterclass styling.",
        timeAgo: "Hace 7 h",
        likes: 1340
      },
      {
        id: "c-503",
        author: "army_guadalajara",
        authorName: "Paola M.",
        text: "Taehyung con esa mirada y la joyería de Cartier... ¡es una obra de arte viviente! Borahae siempre 💜🐾",
        timeAgo: "Hace 4 h",
        likes: 915
      }
    ]
  },
  {
    id: "post-suga-valentino",
    idolName: "SUGA",
    koreanName: "민윤기",
    group: "BTS",
    communityName: "BTS Weverse",
    artistRole: "ARTIST",
    handle: "agustd",
    verified: true,
    location: "Maison Valentino Atelier · Rome / Seoul",
    avatarImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    avatarText: "SG",
    avatarBg: "#0f172a",
    timeAgo: "Hace 1 día",
    dateFull: "2026.11.15. 21:00",
    // Para PC: 66.png | Para Móvil: 6.png (Ambas: ELEGANCE · SUGA X VALENTINO)
    pcImage: img66Pc,
    mobileImage: img6Mobile,
    alt: "SUGA (Agust D) para Maison Valentino - Elegance",
    campaignTitle: "ELEGANCE · SUGA × VALENTINO",
    headline: "Elegance Reimagined: Min Yoongi (SUGA) redefine la sastrería clásica y el streetwear bajo el sello Valentino Di.Vas.",
    caption: `🖤 LA DEFINICIÓN DE LA ELEGANCIA CONTEMPORÁNEA. Min Yoongi (SUGA de BTS / Agust D) protagoniza la campaña global de Maison Valentino Essentials, explorando la intersección entre la alta costura italiana y la rebeldía del rap underground.

👔 En la versión de estudio, Yoongi viste una impecable camisa blanca con corbata en pata de gallo blanco y negro junto a joyería escultural en oro; mientras que en la faceta streetwear luce una camiseta gráfica clásica Valentino EST. 1960 acompañada de un sombrero bucket en animal print de leopardo, reflejando su carisma inquebrantable.

🎙️ "Elegancia no es conformarse con lo tradicional; es saber quién eres y proyectarlo sin disculpas", expresó SUGA sobre su colaboración con la casa de moda italiana.`,
    hashtags: ["#SUGAxValentino", "#ValentinoDiVas", "#AgustD", "#MinYoongi", "#SUGA", "#BTS", "#ValentinoEssentials", "#HikariIdolNews"],
    initialLikes: 5120300,
    comments: [
      {
        id: "c-601",
        author: "agustd_guitar_girl",
        authorName: "Fernanda Agust 🐱",
        text: "Yoongi in the leopard bucket hat and then in the sharp tie... The duality of this man is unmatched! King Min Yoongi 🔥🖤",
        timeAgo: "Hace 18 h",
        likes: 2190
      },
      {
        id: "c-602",
        author: "roma_fashion_review",
        authorName: "Marco Bellini",
        text: "SUGA gives Valentino that authentic edge. The houndstooth tie framing his hands and rings is iconic.",
        timeAgo: "Hace 14 h",
        likes: 870
      },
      {
        id: "c-603",
        author: "yoongi_marry_me_mx",
        authorName: "Karla S.",
        text: "¡Esa sesión es legendaria! El sombrero con la camiseta Valentino le queda perfecto. Qué elegancia la de Yoongi 🇲🇽✨",
        timeAgo: "Hace 9 h",
        likes: 745
      }
    ]
  },
  {
    id: "post-ateez-bad",
    idolName: "ATEEZ",
    koreanName: "에이티즈",
    group: "ATEEZ",
    communityName: "ATEEZ Weverse",
    artistRole: "ARTIST",
    handle: "ateez_official_",
    verified: true,
    location: "KQ Entertainment · Seoul / Global Tour",
    avatarImg: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=150&q=80",
    avatarText: "ATZ",
    avatarBg: "#831843",
    timeAgo: "Hace 1 día",
    dateFull: "2026.11.15. 16:30",
    // Para PC: 7.png | Para Móvil: 7.png (Ambas: BAD · ATEEZ)
    pcImage: img7Pc,
    mobileImage: img7Pc,
    alt: "ATEEZ - BAD Concept & Global Phenomenon",
    campaignTitle: "BAD · ATEEZ GLOBAL ERA",
    headline: "Fuerza, carisma y revolución sonora: ATEEZ reafirma su liderazgo mundial como los piratas del K-Pop con 'BAD'.",
    caption: `🏴‍☠️ LA ERA IMPARABLE DE ATEEZ. Hongjoong, Seonghwa, Yunho, Yeosang, San, Mingi, Wooyoung y Jongho despliegan su poderío visual y conceptual con una sesión editorial que captura el espíritu desafiante de "BAD".

🔥 Con texturas ricas de terciopelo esmeralda y vino tinto, capas bordadas con motivos barrocos, chalecos drapeados y denim deslavado noventero, los ocho miembros proyectan esa presencia escénica electrizante que los consagró como el primer boy group de K-Pop en conquistar el escenario principal de Coachella.

⚔️ Su energía imparable continúa rompiendo récords en los charts internacionales de Billboard y llenando estadios en América y Europa: "No seguimos caminos marcados, navegamos hacia donde nuestra pasión dicte", afirmaron para la comunidad global ATINY.`,
    hashtags: ["#ATEEZ", "#에이티즈", "#ATINY", "#ATEEZ_BAD", "#Hongjoong", "#San", "#Mingi", "#Seonghwa", "#HikariKpop"],
    initialLikes: 3954000,
    comments: [
      {
        id: "c-701",
        author: "atiny_world_captain",
        authorName: "Valeria ATINY 🏴‍☠️",
        text: "THE VISUALS!! ATEEZ in those velvet outfits and dark tones... Coachella was just the beginning for these kings! 🔥🏴‍☠️",
        timeAgo: "Hace 20 h",
        likes: 1820
      },
      {
        id: "c-702",
        author: "kpop_stage_critic",
        authorName: "Stage Impact Korea",
        text: "ATEEZ is synonymous with live performance excellence. The artistic direction of 'BAD' translates that raw theatrical power into high fashion.",
        timeAgo: "Hace 15 h",
        likes: 930
      },
      {
        id: "c-703",
        author: "san_shiber_fan",
        authorName: "Alejandra V.",
        text: "San y Hongjoong en esta sesión se ven fuera de este mundo. ¡Orgullo de ser ATINY desde el día uno! 🇲🇽✨",
        timeAgo: "Hace 10 h",
        likes: 670
      }
    ]
  }
];

