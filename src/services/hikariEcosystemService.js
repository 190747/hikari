import mangaImg from "../assets/MANGA.jpg";
import strayKidsImg from "../assets/STRY KIDS.jpg";
import zoroImg from "../assets/ZORO.jpg";
import btsArirangImg from "../assets/bts ARIRANG.png";
import ropa1Img from "../assets/ropa/1.jpg";
import ropa2Img from "../assets/ropa/2.jpg";
import ropa3Img from "../assets/ropa/3.webp";
import ropa4Img from "../assets/ropa/4.webp";
import ropa5Img from "../assets/ropa/5.png";
import ropa6Img from "../assets/ropa/6.jpg";
import ropa7Img from "../assets/ropa/7.jpg";
import ropa8Img from "../assets/ropa/8.webp";
import stagePhotobookImg from "../assets/ropa/STAGE.webp";
import luffyImg from "../assets/anime/Monkey D. Luffy Gear Fourth.jfif";
import namiImg from "../assets/anime/Nami.jfif";
import aceImg from "../assets/anime/Portgas D. Ace.jfif";
import zoroAnimeImg from "../assets/anime/ZoroRoronoa.jfif";
import dragonBallMangaImg from "../assets/anime/Dragon Ball Super.jfif";
import narutoMangaImg from "../assets/anime/Naruto.jfif";
import sakuraMangaImg from "../assets/anime/Cardcaptor Sakura.jfif";
import blueLockMangaImg from "../assets/anime/Blue Lock Omnibus.jfif";
import onePieceMangaImg from "../assets/anime/One Piece.jfif";
import tarjetaImg from "../assets/tarjeta.png";
import agustDVinylImg from "../assets/k-pop/Agust D - D-Day (Vinyl).jpg";
import btsArmyBombImg from "../assets/k-pop/ARMY bomb Hintergrund 💜.jpg";
import ateezLightstickImg from "../assets/k-pop/ATEEZ - Barra de luz, Negro -, Talla única.jpg";
import btsProofVinylImg from "../assets/k-pop/bts.jpg";
import jhopeHopeStreetImg from "../assets/k-pop/descarga (17).jpg";
import strayKidsThisAndThatImg from "../assets/k-pop/this and that.jpg";
import buldakSauceImg from "../assets/comida/6127VcUM0UL._AC_SL1500_.avif";
import pockyImg from "../assets/comida/619p+DyKhoL._AC_SL1000_.avif";
import sojuJinroImg from "../assets/comida/61IYJaLpiqL._AC_SX342_SY445_QL70_ML2_AIweblab1392912,T1_.jpg";
import oreoBtsImg from "../assets/comida/81VJ1nhvGXL._AC_SY300_SX300_QL70_ML2_AIweblab1392912,T1_.jpg";
import mochiImg from "../assets/comida/🍡 Mochi Moti Japonês_ Você Já Conhece Essa Fofura_ 😍.jpg";
import milkCandyImg from "../assets/comida/milk.webp";
import kanchoGalletasImg from "../assets/comida/galletas.webp";
import peachAloeImg from "../assets/comida/peach.webp";
import cantabileCoffeeImg from "../assets/comida/coffe.jpg";
import jinroVImg from "../assets/comida/JIN.jpg";
import bt21BucketHatImg from "../assets/accesorios/bt21-bucket-hat.jpg";
import bt21PlushImg from "../assets/accesorios/descarga (17).jpg";
import skzooKeyringImg from "../assets/accesorios/Portes clés stray kids 💙.jpg";
import bt21KeyringImg from "../assets/accesorios/Redirecting___.jpg";

// =============================================================================
// HIKARI ECOSYSTEM SERVICE
// Mock & Persistence Service for Tienda, Academia, Contenido Cultural y Auditoría
// =============================================================================

const STORAGE_KEYS = {
  PRODUCTS: "hikari_admin_products_v15",
  ORDERS: "hikari_admin_orders_v1",
  COURSES: "hikari_admin_courses_v1",
  STUDENTS: "hikari_admin_students_v1",
  ARTICLES: "hikari_admin_articles_v1",
  ARTISTS: "hikari_admin_artists_v1",
  ANIMES: "hikari_admin_animes_v1",
  BANNERS: "hikari_admin_banners_v1",
  AUDIT_LOGS: "hikari_admin_audit_v1",
  ACCESS_LOGS: "hikari_admin_access_v1",
  PERMISSIONS: "hikari_admin_permissions_v1",
  COUPONS: "hikari_admin_coupons_v1",
  IDOL_NEWS_FEED: "hikari_admin_idol_news_v1"
};

const INITIAL_COUPONS = [
  { id: "cup-1", code: "HIKARI40", discountPercent: 40, label: "40% OFF Nuevo Usuario", activo: true },
  { id: "cup-2", code: "HIKARI10", discountPercent: 10, label: "10% OFF Bono Academia (150 XP)", activo: true },
  { id: "cup-3", code: "HIKARI15", discountPercent: 15, label: "15% OFF Bono Academia (300 XP)", activo: true },
  { id: "cup-4", code: "HIKARI25", discountPercent: 25, label: "25% OFF Bono Academia (500 XP)", activo: true }
];

// -----------------------------------------------------------------------------
// INITIAL SEED DATA
// -----------------------------------------------------------------------------

const INITIAL_PRODUCTS = [
  // ===========================================================================
  // SECCIÓN ROPA & K-FASHION (Colección Oficial HIKARI)
  // ===========================================================================
  {
    id: "ropa-001",
    sku: "CEW-VNT-001",
    nombre: "Cha Eun-woo (차은우) – Vintage 90s Bootleg Graphic Tee",
    artista: "Cha Eun-woo (ASTRO)",
    categoria: "ropa",
    subcategoria: "Playeras",
    precio: 449.00,
    precioAnterior: 549.00,
    stock: 25,
    stockMinimo: 5,
    ventas: 215,
    destacado: true,
    novedad: true,
    tallas: ["S", "M", "L", "XL"],
    color: "Negro",
    material: "100% algodón de gramaje medio/alto (suave y transpirable)",
    corte: "Oversized / corte recto unisex de manga corta",
    tecnica: "Serigrafía digital / DTF (Direct to Film) de alta resolución",
    imagen: ropa1Img,
    descripcion: "Playera / camiseta de cuello redondo de estilo vintage bootleg 90s graphic tee inspirada en Cha Eun-woo (차은우) de ASTRO. Confeccionada en 100% algodón de gramaje medio/alto en color negro, con estampado frontal collage con cuatro retratos fotográficos profesionales, texto vertical en hangul con la letra de «Love So Fine» (OST de True Beauty), destello gráfico STAY y bloque de texto conmemorativo.",
    especificaciones: [
      "100% algodón de gramaje medio/alto suave y transpirable",
      "Serigrafía digital DTF de alta resolución en el frontal",
      "Corte oversized unisex con cuello redondo reforzado",
      "Detalles tipográficos y letra en hangul de «Love So Fine» (OST True Beauty)"
    ]
  },

  {
    id: "ropa-002",
    sku: "BTS-ARI-001",
    nombre: "BTS ARIRANG – Washed Black Zip Hoodie (Chamarra)",
    artista: "BTS (방탄소년단)",
    coleccion: "ARIRANG Collection",
    categoria: "ropa",
    subcategoria: "Chamarras & Hoodies",
    precio: 1299.00,
    precioAnterior: 1499.00,
    stock: 15,
    stockMinimo: 4,
    ventas: 340,
    destacado: true,
    novedad: true,
    tallas: ["S", "M", "L", "XL"],
    color: "Negro lavado (Washed Black)",
    material: "Mezcla pesada de algodón y poliéster con forro térmico",
    corte: "Oversize / Unisex con efecto distressed vintage",
    imagen: ropa2Img,
    descripcion: "Lleva el estilo de BTS a otro nivel con la chamarra ARIRANG, una pieza de estética streetwear que combina el estilo urbano coreano con un acabado vintage. Su diseño oversize en negro desgastado, detalles de efecto distressed, bolsillos frontales tipo canguro, cremallera frontal completa y estampado posterior ARIRANG World Tour la convierten en una prenda ideal para ARMY.",
    especificaciones: [
      "Mezcla de algodón y poliéster con tacto térmico suave",
      "Cierre frontal de cremallera metálica resistente",
      "Capucha doble con cordones ajustables",
      "Diseño posterior con gráfico exclusivo ARIRANG World Tour",
      "Bolsillos frontales tipo canguro y efecto desgastado en costuras"
    ]
  },

  {
    id: "ropa-003",
    sku: "ATZ-SAN-001",
    nombre: "ATEEZ – Choi San Photo Collage T-Shirt",
    artista: "Choi San (ATEEZ)",
    coleccion: "Photo Collage Edition",
    categoria: "ropa",
    subcategoria: "Playeras",
    precio: 449.00,
    precioAnterior: 520.00,
    stock: 28,
    stockMinimo: 6,
    ventas: 165,
    destacado: true,
    novedad: true,
    tallas: ["S", "M", "L", "XL"],
    color: "Negro",
    material: "100% algodón hilado en anillo",
    corte: "Unisex / Regular Fit",
    imagen: ropa3Img,
    descripcion: "Demuestra tu amor por ATEEZ con esta playera inspirada en Choi San, uno de los integrantes más icónicos del grupo. Su diseño presenta un collage de cuatro fotografías en blanco y negro, acompañado del nombre del artista, su fecha de nacimiento y detalles tipográficos que reflejan una estética moderna y minimalista. Una prenda perfecta para ATINY.",
    especificaciones: [
      "100% algodón de alta calidad y tacto suave",
      "Corte regular fit unisex de cuello redondo y manga corta",
      "Estampado frontal Photo Collage en blanco y negro de alta definición",
      "Diseñado para uso casual, diario y conciertos"
    ]
  },

  {
    id: "ropa-004",
    sku: "BP-KTL-001",
    nombre: "BLACKPINK – Kill This Love Graphic T-Shirt",
    artista: "BLACKPINK (블랙핑크)",
    coleccion: "Kill This Love Edition",
    categoria: "ropa",
    subcategoria: "Playeras",
    precio: 449.00,
    precioAnterior: 520.00,
    stock: 35,
    stockMinimo: 8,
    ventas: 310,
    destacado: true,
    novedad: true,
    tallas: ["S", "M", "L", "XL"],
    color: "Negro con detalles rosas y blancos",
    material: "100% algodón peinado",
    corte: "Unisex / Regular Fit",
    imagen: ropa4Img,
    descripcion: "¡BLACKPINK in your area! 🖤🩷 Lleva contigo el estilo y poderío de Jisoo, Jennie, Rosé y Lisa con esta playera inspirada en Kill This Love. Su diseño combina el logotipo clásico frontal en contraste rosa y negro con el impresionante gráfico posterior de zarpazos con las integrantes y tipografía moderna.",
    especificaciones: [
      "100% algodón peinado de tacto ultra suave",
      "Estampado doble cara: logotipo frontal y arte Kill This Love en espalda",
      "Gráfico de zarpazos con retratos de Jisoo, Jennie, Rosé y Lisa",
      "Corte unisex regular fit para crear outfits casuales con toda la actitud"
    ]
  },

  {
    id: "ropa-005",
    sku: "ANM-HARA-001",
    nombre: "Anime Girl Aesthetic – Kawaii Harajuku Streetwear Outfit (Set Completo)",
    coleccion: "Anime Aesthetic / Harajuku Edition",
    categoria: "ropa",
    subcategoria: "Conjuntos & Streetwear",
    precio: 1499.00,
    precioAnterior: 1799.00,
    stock: 12,
    stockMinimo: 3,
    ventas: 110,
    destacado: true,
    novedad: true,
    tallas: ["S", "M", "L", "XL"],
    color: "Blanco, negro y gris desgastado",
    material: "Top: Algodón con elastano / Pantalón: Mezclilla ligera con paneles manga",
    corte: "Harajuku Streetwear / Pantalón baggy pierna ancha + Crop top",
    imagen: ropa5Img,
    descripcion: "¡Lleva la estética del anime a tu guardarropa! 🖤 Descubre este conjunto inspirado en la moda japonesa Harajuku, que combina el encanto kawaii con la actitud del streetwear y la estética Y2K. El outfit destaca por su crop top blanco con ilustración de una chica anime, acompañado de un pantalón baggy negro con estampados estilo manga japonesa en pierna ancha.",
    especificaciones: [
      "Set completo 2 piezas: Crop top anime + Pantalón baggy manga",
      "Crop top blanco de manga corta, cuello redondo y algodón elástico",
      "Pantalón corte baggy de pierna ancha, cintura elástica y parches manga",
      "Estética Kawaii, Harajuku, Y2K y Streetwear alternativo japonés"
    ]
  },

  {
    id: "ropa-006",
    sku: "BTS-JH-HM-001",
    nombre: "BTS j-hope × Human Made – 'HUMAN HOPE' Graphic T-Shirt",
    artista: "j-hope (BTS) × Human Made",
    coleccion: "Human Hope Official Drop",
    categoria: "ropa",
    subcategoria: "Playeras",
    precio: 489.00,
    precioAnterior: 580.00,
    stock: 40,
    stockMinimo: 8,
    ventas: 345,
    destacado: true,
    novedad: true,
    tallas: ["S", "M", "L", "XL"],
    color: "Negro con corazón verde y ardillas",
    material: "100% algodón japonés hilado en anillo de alto gramaje",
    corte: "Boxy / Streetwear Fit japonés",
    imagen: ropa6Img,
    descripcion: "¡Lo nuevo que llegó a la tienda HIKARI! 🔥 La codiciada playera oficial 'HUMAN HOPE' de j-hope (BTS) en colaboración con la icónica marca japonesa Human Made de NIGO. Con corte boxy relajado de inspiración urbana tokiota y el emblemático gráfico con dos ardillas custodiando el corazón verde 'HUMAN HOPE'. Una pieza imprescindible para ARMY y amantes del streetwear internacional.",
    especificaciones: [
      "100% algodón japonés de alto gramaje con acabado suave al tacto",
      "Estampado serigráfico de alta definición Human Made × Human Hope",
      "Etiqueta dorada de edición especial en cuello interior",
      "Corte streetwear unisex relajado de máxima durabilidad"
    ]
  },

  {
    id: "ropa-007",
    sku: "BTS-JH-HM-002",
    nombre: "BTS j-hope × Human Made – 'HUMAN HOPE' Squirrel Hoodie",
    artista: "j-hope (BTS) × Human Made",
    coleccion: "Human Hope Official Drop",
    categoria: "ropa",
    subcategoria: "Sudaderas & Hoodies",
    precio: 1299.00,
    precioAnterior: 1499.00,
    stock: 25,
    stockMinimo: 5,
    ventas: 280,
    destacado: true,
    novedad: true,
    tallas: ["S", "M", "L", "XL"],
    color: "Blanco Marfil / Off-White",
    material: "Algodón prémium con forro interior de felpa térmica",
    corte: "Oversized Hoodie con capucha doble",
    imagen: ropa7Img,
    descripcion: "Sudadera hoodie prémium de la colección j-hope × Human Made 'HUMAN HOPE'. Confeccionada en algodón perchado ultra suave tono blanco marfil, presenta al frente el tierno gráfico de la ardilla voladora con el texto 'HUMAN MADE / HUMAN HOPE' y el parche de corazón bordado en el puño de la manga izquierda. Perfecta para un look casual, abrigador y auténticamente K-Pop.",
    especificaciones: [
      "Interior con forro polar suave térmico anti-pilling",
      "Bolsillo canguro delantero amplio y costuras reforzadas",
      "Detalle de mini corazón verde bordado en el puño izquierdo",
      "Capucha envolvente con cordones ajustables"
    ]
  },

  {
    id: "ropa-008",
    sku: "NK-AF1-KST-001",
    nombre: "Nike Air Force 1 Low – K-Streetwear Earth Edition",
    artista: "Nike · K-Fashion Streetwear",
    coleccion: "Seoul Streetwear Footwear",
    categoria: "ropa",
    subcategoria: "Calzado",
    precio: 2799.00,
    precioAnterior: 3199.00,
    stock: 18,
    stockMinimo: 4,
    ventas: 195,
    destacado: true,
    novedad: true,
    tallas: ["24.0 MX", "25.0 MX", "26.0 MX", "27.0 MX", "28.0 MX"],
    color: "Terracota, caramelo y blanco marfil con detalles turquesa",
    material: "Cuero vacuno prémium encerado y suela con unidad Nike Air",
    corte: "Sneakers urbanos Low-top",
    imagen: ropa8Img,
    descripcion: "Los sneakers definitivos para elevar tus outfits K-Fashion. Los legendarios Nike Air Force 1 Low se reinventan en una edición especial con bloques de color tierra, terracota encerado, agujetas trenzadas bicolor y acentos turquesa en la talonera. Con amortiguación encapsulada Nike Air para máxima comodidad en cualquier ocasión.",
    especificaciones: [
      "Piel prémium encerada resistente con puntera perforada transpirable",
      "Agujetas tubulares bicolor trenzadas de alta durabilidad",
      "Amortiguación Nike Air en la entresuela para soporte continuo",
      "Suela exterior de caucho con patrón circular de pivote clásico AF1"
    ]
  },

  // ===========================================================================
  // SECCIÓN ANIME Y MANGA (Figuras Coleccionables & Mangas Oficiales)
  // ===========================================================================
  {
    id: "anime-001",
    sku: "OP-LUF-G4-001",
    nombre: "One Piece – Figura Monkey D. Luffy Gear Fourth (Bounce-man)",
    artista: "One Piece · Eiichiro Oda",
    categoria: "anime-manga",
    subcategoria: "Figuras",
    precio: 1199.00,
    precioAnterior: 1399.00,
    stock: 12,
    stockMinimo: 3,
    ventas: 240,
    destacado: true,
    novedad: true,
    imagen: luffyImg,
    descripcion: "Impresionante figura de Monkey D. Luffy en su forma de combate Bounce-man (Gear 4) de One Piece. Presenta a Luffy con torso musculoso cubierto de Haki de armamento (Busoshoku Haki) en tono negro profundo, con volutas de vapor y humo blanco translúcido flotando dinámicamente alrededor de sus brazos angulares listos para el impacto. Incluye base texturizada que simula terreno rocoso y nube densa de rebote.",
    especificaciones: [
      "Altura aproximada: 26 cm (Ancho: 22 cm / Profundidad: 16 cm / Peso: 450 g)",
      "Material: PVC y ABS de alta calidad y resistencia",
      "Pose dinámica Bounce-man con brazos elásticos en ángulo de ataque",
      "Efectos de humo y vapor en resina translúcida esculpida",
      "Base temática texturizada de impacto rocoso"
    ]
  },

  {
    id: "anime-002",
    sku: "OP-NAM-WNO-002",
    nombre: "One Piece – Figura Nami Wano Kuni (Bandai Spirits Figuarts ZERO)",
    artista: "One Piece · Bandai Spirits",
    categoria: "anime-manga",
    subcategoria: "Figuras",
    precio: 1299.00,
    precioAnterior: 1499.00,
    stock: 10,
    stockMinimo: 2,
    ventas: 185,
    destacado: true,
    novedad: true,
    imagen: namiImg,
    descripcion: "Figura original de Nami en su atuendo kunoichi de Wano Kuni de One Piece, fabricada por Bandai Spirits dentro de la prestigiosa línea Figuarts ZERO. Captura a la navegante en una pose dinámica empuñando su Clima-Tact en lo alto, del cual emana una espectacular descarga eléctrica translúcida en tono amarillo intenso con ramificaciones dentadas. Se asienta sobre una base texturizada con una pila de tesoros dorados, joyas y un barril de madera.",
    especificaciones: [
      "Altura aproximada: 28 cm (Ancho: 18 cm / Profundidad: 15 cm / Peso: 410 g)",
      "Línea oficial: Bandai Spirits – Figuarts ZERO",
      "Vestuario kunoichi tradicional de Wano (azul, rosa y dorado)",
      "Efecto de rayo y descarga eléctrica Clima-Tact en pieza translúcida",
      "Base temática con pila de monedas de oro, copas y barril pirata"
    ]
  },

  {
    id: "anime-003",
    sku: "OP-ZOR-ENM-003",
    nombre: "One Piece – Figura Roronoa Zoro Enma (Santoryu Haki Púrpura)",
    artista: "One Piece · Eiichiro Oda",
    categoria: "anime-manga",
    subcategoria: "Figuras",
    precio: 899.00,
    precioAnterior: 1050.00,
    stock: 14,
    stockMinimo: 4,
    ventas: 310,
    destacado: true,
    novedad: true,
    imagen: zoroAnimeImg,
    descripcion: "Figura de combate de Roronoa Zoro desatando el poder de la espada Enma con el estilo de tres espadas (Santoryu) de One Piece. Zoro está posicionado en un ataque rasante dinámico con una katana en la boca y dos en sus manos, envuelto en efectos especiales translúcidos de color púrpura que simulan el flujo masivo de su Haki avanzado. Se sostiene sobre una base oscura de terreno rocoso con caracteres japoneses tradicionales en relieve.",
    especificaciones: [
      "Dimensiones: 13 cm alto × 19 cm ancho × 10 cm profundidad (Peso: 360 g)",
      "Material: PVC y ABS resistente a la deformación",
      "Estilo de Tres Espadas (Santoryu) en pose de corte a ras de suelo",
      "Efectos especiales de energía Haki púrpura translúcidos",
      "Base temática con caracteres kanji japoneses en relieve"
    ]
  },

  {
    id: "anime-004",
    sku: "OP-ACE-FIR-004",
    nombre: "One Piece – Figura de Acción Articulada Portgas D. Ace",
    artista: "One Piece · Eiichiro Oda",
    categoria: "anime-manga",
    subcategoria: "Figuras",
    precio: 949.00,
    precioAnterior: 1100.00,
    stock: 16,
    stockMinimo: 4,
    ventas: 220,
    destacado: true,
    novedad: true,
    imagen: aceImg,
    descripcion: "Figura de acción totalmente articulada de Portgas D. Ace, comandante de la segunda división de los Piratas de Barbablanca en One Piece. Incluye su emblemático sombrero naranja con insignias sonriente y triste, collar de cuentas rojas, pistolera con cuchillo, cinto con la hebilla de la 'A' y puntos de articulación en hombros, codos, rodillas y tobillos para recrear sus icónicas poses de combate Puño de Fuego (Hiken).",
    especificaciones: [
      "Altura aproximada: 18 cm con articulaciones dinámicas",
      "Material: PVC y ABS de alta durabilidad",
      "Accesorios icónicos: Sombrero de vaquero naranja, collar de cuentas y cantimplora",
      "Múltiples puntos de articulación para poses de combate",
      "Pintura y esculpido detallado de musculatura y tatuaje de Barbablanca"
    ]
  },

  {
    id: "prod-001",
    nombre: "Jujutsu Kaisen Manga Vol. 1",
    categoria: "anime-manga",
    subcategoria: "Manga",
    precio: 149.00,
    stock: 35,
    stockMinimo: 8,
    ventas: 210,
    destacado: true,
    novedad: false,
    imagen: mangaImg,
    descripcion: "Tomo 1 del manga Jujutsu Kaisen de Gege Akutami. Edición en español de colección.",
    especificaciones: [
      "Editorial oficial con traducción al español",
      "Formato tankobon con sobrecubierta a color",
      "Papel de alta opacidad y encuadernación reforzada"
    ]
  },

  {
    id: "manga-002",
    sku: "MNG-DBS-018",
    nombre: "Dragon Ball Super — Volumen 18",
    artista: "Akira Toriyama & Toyotarō",
    categoria: "anime-manga",
    subcategoria: "Manga",
    precio: 159.00,
    precioAnterior: 189.00,
    stock: 28,
    stockMinimo: 6,
    ventas: 180,
    destacado: true,
    novedad: true,
    imagen: dragonBallMangaImg,
    descripcion: "Dragon Ball Super Vol. 18 («La historia de Granolah: Pasado y Presente» / «Encuentro en el pasado: Goku vs Granolah»). Incluye los capítulos del 77 al 80 donde se revela parte del pasado del planeta Cereal y el papel de Bardock en él.",
    especificaciones: [
      "Título original: Dragon Ball Super Vol. 18",
      "Historia original: Akira Toriyama · Arte: Toyotarō",
      "Capítulos incluidos: 77 al 80 (Saga del Superviviente Granolah)",
      "Formato: Tomo Tankobon oficial con sobrecubierta a color",
      "Páginas de alta calidad y traducción oficial al español"
    ]
  },

  {
    id: "manga-003",
    sku: "MNG-NAR-007",
    nombre: "Naruto — Volumen 7 («¡¡El camino a seguir...!!»)",
    artista: "Masashi Kishimoto",
    categoria: "anime-manga",
    subcategoria: "Manga",
    precio: 149.00,
    precioAnterior: 179.00,
    stock: 30,
    stockMinimo: 5,
    ventas: 245,
    destacado: true,
    novedad: false,
    imagen: narutoMangaImg,
    descripcion: "Naruto Vol. 7 («¡¡El camino a seguir...!!» / 卷ノ七). Incluye los capítulos del 54 al 62, abarcando el clímax de la segunda prueba de los Exámenes Chūnin en el Bosque de la Muerte, el enfrentamiento directo contra Orochimaru y la aparición del sello maldito en Sasuke.",
    especificaciones: [
      "Título original: Naruto Vol. 7 (卷ノ七)",
      "Autor: Masashi Kishimoto",
      "Capítulos incluidos: 54 al 62 (Exámenes Chūnin - Bosque de la Muerte)",
      "Formato: Tomo coleccionista Tankobon con sobrecubierta",
      "Encuadernación rústica cosida y papel de alta opacidad"
    ]
  },

  {
    id: "manga-004",
    sku: "MNG-CCS-002",
    nombre: "Cardcaptor Sakura — Volumen 2 (Edición Clásica)",
    artista: "CLAMP",
    categoria: "anime-manga",
    subcategoria: "Manga",
    precio: 159.00,
    precioAnterior: 189.00,
    stock: 22,
    stockMinimo: 4,
    ventas: 195,
    destacado: true,
    novedad: false,
    imagen: sakuraMangaImg,
    descripcion: "Cardcaptor Sakura Vol. 2 (Edición en español / Editorial Toukan - 2 fantasma). Incluye los capítulos iniciales donde Sakura Kinomoto continúa su búsqueda de las Cartas Clow, enfrentándose a nuevas cartas mágicas con la ayuda de Keroberos y Tomoyo, y la primera aparición de Shaoran Li.",
    especificaciones: [
      "Título: Cardcaptor Sakura Vol. 2",
      "Autores: Grupo creativo de mangakas CLAMP",
      "Edición: Edición coleccionista vintage en español",
      "Trama: Búsqueda de Cartas Clow y primera aparición de Shaoran Li",
      "Acabado de portada laminado brillante"
    ]
  },

  {
    id: "manga-005",
    sku: "MNG-BLK-001",
    nombre: "Blue Lock Omnibus — Volumen 1 (Edición Especial 3-en-1)",
    artista: "Muneyuki Kaneshiro & Yusuke Nomura",
    categoria: "anime-manga",
    subcategoria: "Manga",
    precio: 369.00,
    precioAnterior: 429.00,
    stock: 20,
    stockMinimo: 5,
    ventas: 310,
    destacado: true,
    novedad: true,
    imagen: blueLockMangaImg,
    descripcion: "Blue Lock Omnibus Vol. 1 (Recopila los volúmenes 1 al 3). Abarca el inicio del radical proyecto 'Blue Lock' creado por Jinpachi Ego, donde 300 jóvenes delanteros compiten en un centro de alta intensidad para convertirse en el delantero egoísta definitivo que lleve a Japón a ganar la Copa del Mundo.",
    especificaciones: [
      "Edición: Omnibus Recopilatoria 3-en-1 (Volumes 1 to 3)",
      "Historia: Muneyuki Kaneshiro · Arte: Yusuke Nomura",
      "Volumen extendido con más de 550 páginas de arte deportivo de alto impacto",
      "Formato de lomo ancho reforzado",
      "Idioma: Edición oficial con traducción de alta calidad"
    ]
  },

  {
    id: "manga-006",
    sku: "MNG-OP-104",
    nombre: "One Piece — Volumen 104 («El general de Wano, Kozuki Momonosuke»)",
    artista: "Eiichiro Oda",
    categoria: "anime-manga",
    subcategoria: "Manga",
    precio: 159.00,
    precioAnterior: 189.00,
    stock: 34,
    stockMinimo: 8,
    ventas: 380,
    destacado: true,
    novedad: true,
    imagen: onePieceMangaImg,
    descripcion: "One Piece Vol. 104 (卷百四 'ワノ国将軍光月モモの助' / 'El general de Wano, Kozuki Momonosuke'). Incluye los capítulos del 1047 al 1055, abarcando el clímax y el desenlace de la intensa batalla en Onigashima con la victoria de Luffy en Gear 5 (Nika) sobre Kaido y la liberación de Wano.",
    especificaciones: [
      "Título original: One Piece Vol. 104 (卷百四)",
      "Autor: Eiichiro Oda",
      "Capítulos incluidos: 1047 al 1055 (Clímax de Wano Kuni y despertar Gear 5)",
      "Formato: Tomo Tankobon de colección con sobrecubierta a color",
      "Papel premium de importación y traducción oficial"
    ]
  },

  // ===========================================================================
  // SECCIÓN K-POP OFICIAL (Álbumes, Vinilos Coleccionista y Lightsticks)
  // ===========================================================================
  {
    id: "kpop-001",
    sku: "KPOP-AGU-DDAY-01",
    nombre: "Agust D (SUGA) – 'D-DAY' Limited Edition Vinyl LP",
    artista: "Agust D (SUGA de BTS)",
    categoria: "k-pop",
    subcategoria: "Álbumes & Vinilos",
    precio: 1199.00,
    precioAnterior: 1350.00,
    stock: 22,
    stockMinimo: 5,
    ventas: 410,
    destacado: true,
    novedad: true,
    imagen: agustDVinylImg,
    descripcion: "Edición conmemorativa limitada en vinilo negro de 12 pulgadas del aclamado álbum en solitario 'D-DAY' de Agust D (SUGA de BTS). Portada rígida texturizada con grabado en bajo relieve de alta costura, folleto exclusivo con letras y prensado audiófilo de alta fidelidad.",
    especificaciones: [
      "Formato: Vinilo LP de 12 pulgadas (Prensado para audiófilos)",
      "Portada: Cubierta rígida texturizada con diseño grabado en relieve mate",
      "Incluye folleto lírico oficial de gran formato y funda protectora",
      "Tracklist completo incluyendo 'Haegeum', 'People Pt.2', 'AMYGDALA'",
      "Producto 100% oficial Big Hit Music / HYBE"
    ]
  },
  {
    id: "kpop-002",
    sku: "KPOP-BTS-ABSE-02",
    nombre: "BTS Official Lightstick Special Edition (ARMY Bomb SE)",
    artista: "BTS (방탄소년단)",
    categoria: "k-pop",
    subcategoria: "Lightsticks",
    precio: 1299.00,
    precioAnterior: 1450.00,
    stock: 35,
    stockMinimo: 8,
    ventas: 680,
    destacado: true,
    novedad: true,
    imagen: btsArmyBombImg,
    descripcion: "Vara luminosa oficial de BTS (ARMY Bomb Edición Especial Map of the Soul). Cuenta con tecnología de sincronización inalámbrica Bluetooth para conciertos, modo aurora multicolor, correa conmemorativa tejida y estuche oficial con set de photocards de los 7 miembros.",
    especificaciones: [
      "Modos LED: Sincronización Bluetooth para conciertos, Flash, Aurora y Luz Constante",
      "Accesorios incluidos: Correa de mano oficial, bolsa guardapolvo y caja protectora",
      "Contenido especial: Set completo de 7 photocards exclusivas de los integrantes",
      "Alimentación: 3 baterías AAA (no incluidas)",
      "Sello holográfico de autenticidad oficial Big Hit Music"
    ]
  },
  {
    id: "kpop-003",
    sku: "KPOP-ATZ-LGT1-03",
    nombre: "ATEEZ Official Lightstick (LIGHTINY Ver. 1 / Compass)",
    artista: "ATEEZ (에이티즈)",
    categoria: "k-pop",
    subcategoria: "Lightsticks",
    precio: 1249.00,
    precioAnterior: 1399.00,
    stock: 19,
    stockMinimo: 4,
    ventas: 340,
    destacado: true,
    novedad: true,
    imagen: ateezLightstickImg,
    descripcion: "Vara luminosa oficial de ATEEZ (LIGHTINY). Distintivo diseño náutico con globo esférico transparente que contiene un reloj de arena giratorio en 360°, anillo cobrizo de brújula y mango ergonómico. Incluye estuche temático de mapa del tesoro y correa oficial.",
    especificaciones: [
      "Globo con reloj de arena giratorio interno 360° y aro orbital",
      "Conectividad Bluetooth compatible con la aplicación oficial KQ",
      "Varios patrones de luz LED programables",
      "Empaque rígido coleccionable estilo mapa cartográfico antiguo",
      "Producto 100% original KQ Entertainment"
    ]
  },
  {
    id: "kpop-004",
    sku: "KPOP-BTS-PRF-04",
    nombre: "BTS – 'Proof' Collector's Edition Color Vinyl LP Series",
    artista: "BTS (방탄소년단)",
    categoria: "k-pop",
    subcategoria: "Álbumes & Vinilos",
    precio: 1099.00,
    precioAnterior: 1280.00,
    stock: 28,
    stockMinimo: 6,
    ventas: 520,
    destacado: true,
    novedad: true,
    imagen: btsProofVinylImg,
    descripcion: "Serie exclusiva de vinilos antológicos 'Proof' de BTS para coleccionistas. Presenta portadas individuales de gran formato para cada miembro y portada grupal, con prensado en vinilos de colores personalizados (rojo escarlata, púrpura, humo y blanco translúcido) y photobook oficial.",
    especificaciones: [
      "Prensado en vinilo de color personalizado translúcido de 12 pulgadas",
      "Fotolibro antológico con imágenes de estudio de alta definición",
      "Póster oficial desplegable y letras completas en coreano e inglés",
      "Audio masterizado especialmente para formato analógico",
      "Edición conmemorativa de celebración de trayectoria BTS"
    ]
  },
  {
    id: "kpop-005",
    sku: "KPOP-JHP-HOS-05",
    nombre: "J-Hope – 'HOPE ON THE STREET VOL.1' (Exclusive Orange Vinyl LP)",
    artista: "J-Hope (제이홉 de BTS)",
    categoria: "k-pop",
    subcategoria: "Álbumes & Vinilos",
    precio: 1149.00,
    precioAnterior: 1299.00,
    stock: 24,
    stockMinimo: 5,
    ventas: 390,
    destacado: true,
    novedad: true,
    imagen: jhopeHopeStreetImg,
    descripcion: "Edición especial limitada en vinilo translúcido naranja de 'HOPE ON THE STREET VOL.1' de J-Hope (BTS). Un homenaje musical a sus raíces de baile callejero y hip-hop con temas como 'NEURON', 'i wonder...' y colaboraciones estelares, acompañado de zine fotográfico urbano.",
    especificaciones: [
      "Vinilo LP de 12 pulgadas en acabado naranja translúcido especial",
      "Cubierta Gatefold de alta calidad con acabados plateados",
      "Zine fotográfico de 12 páginas con fotos exclusivas del proyecto",
      "Póster oficial y funda interior impresa con créditos",
      "Producto oficial Big Hit Music / HYBE"
    ]
  },
  {
    id: "kpop-006",
    sku: "KPOP-SKZ-TNT-06",
    nombre: "Stray Kids – 'THIS & THAT' Special Collector's Box Set",
    artista: "Stray Kids (스트레이 키즈)",
    categoria: "k-pop",
    subcategoria: "Álbumes & Photobooks",
    precio: 849.00,
    precioAnterior: 999.00,
    stock: 30,
    stockMinimo: 6,
    ventas: 470,
    destacado: true,
    novedad: true,
    imagen: strayKidsThisAndThatImg,
    descripcion: "Caja de colección especial 'THIS & THAT' de Stray Kids. Incluye estuche rígido doble deslizante (edición naranja y negra), photobook de 160 páginas a todo color con sesiones fotográficas de concepto urbano y alta costura, set de 8 photocards holográficas y planilla de stickers.",
    especificaciones: [
      "Caja rígida doble protectora 'THIS & THAT' de alta densidad",
      "Photobook editorial de lujo de 160 páginas en papel couché",
      "Set completo de 8 photocards holográficas exclusivas",
      "Planilla de pegatinas troqueladas con diseño de cabina telefónica",
      "Póster oficial doblado incluido dentro del set",
      "Producto oficial JYP Entertainment"
    ]
  },
  {
    id: "kpop-007",
    sku: "BTS-JH-STG-001",
    nombre: "BTS j-hope – HOPE ON THE STAGE: The Original (Outbox & Photobook)",
    artista: "j-hope (BTS)",
    coleccion: "Hope On The Stage Tour Official",
    categoria: "k-pop",
    subcategoria: "Photobooks & Álbumes",
    precio: 899.00,
    precioAnterior: 1050.00,
    stock: 30,
    stockMinimo: 6,
    ventas: 410,
    destacado: true,
    novedad: true,
    color: "Rojo y Negro Damero",
    imagen: stagePhotobookImg,
    descripcion: "Paquete de colección oficial 'HOPE ON THE STAGE: The Original'. Incluye outbox rígida de diseño ajedrezado rojo y negro (165.5×229.5×45 mm), photobook exclusivo de 160 páginas con tomas inéditas en vivo de su gira mundial, ensayos y vestuarios de alta costura, además de photocards y memorabilia de edición limitada para ARMY.",
    especificaciones: [
      "Outbox protectora rígida con acabado mate de lujo (165.5 × 229.5 × 45 mm)",
      "Photobook oficial de 160 páginas en papel fotográfico satinado",
      "Fotografías exclusivas de la gira en vivo y detrás de cámaras",
      "Artículo 100% oficial importado de Corea del Sur"
    ]
  },
  {
    id: "prod-002",
    nombre: "Stray Kids Official Lightstick Ver. 2",
    categoria: "k-pop",
    subcategoria: "Lightsticks",
    precio: 1199.00,
    stock: 18,
    stockMinimo: 5,
    ventas: 345,
    destacado: true,
    novedad: true,
    imagen: strayKidsImg,
    descripcion: "Varita luminosa oficial Stray Kids con sincronización Bluetooth para conciertos."
  },
  {
    id: "prod-004",
    nombre: "BTS - Arirang Special Edition (Vinilo / Álbum)",
    categoria: "k-pop",
    subcategoria: "Álbumes",
    precio: 899.00,
    stock: 25,
    stockMinimo: 6,
    ventas: 280,
    destacado: true,
    novedad: true,
    imagen: btsArirangImg,
    descripcion: "Edición conmemorativa especial de BTS interpretando Arirang en formato vinilo de colección."
  },
  {
    id: "prod-006",
    nombre: "NewJeans 'Get Up' 2nd EP (Bunny Beach Bag Ver.)",
    categoria: "k-pop",
    subcategoria: "Álbumes",
    precio: 649.00,
    stock: 45,
    stockMinimo: 15,
    ventas: 312,
    destacado: false,
    novedad: false,
    imagen: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&q=80",
    descripcion: "Edición especial limitada con bolsa de playa, photobook de 84 páginas y set de photocards."
  },
  // ===========================================================================
  // SECCIÓN ACCESORIOS & REGALOS OFICIALES
  // ===========================================================================
  {
    id: "hikari-card-001",
    sku: "HKR-CRD-GIFT-01",
    nombre: "Tarjeta de Recarga Oficial HIKARI (Gift Card)",
    artista: "HIKARI 光 Oficial",
    categoria: "accesorios",
    subcategoria: "Gift Cards",
    precio: 500.00,
    precioAnterior: null,
    stock: 150,
    stockMinimo: 10,
    ventas: 520,
    destacado: true,
    novedad: true,
    imagen: tarjetaImg,
    descripcion: "Tarjeta de Recarga Oficial HIKARI con tecnología contactless digital y arte tradicional japonés de las mascotas oficiales sobre olas Seigaiha. Recarga saldo para comprar ropa K-Fashion, figuras de anime, mangas, álbumes K-Pop y dulces, o regálasela a alguien especial.",
    especificaciones: [
      "Disponible en montos: $200 MXN, $500 MXN y $1,000 MXN",
      "Válida en toda la tienda oficial HIKARI (Ropa, K-Pop, Anime, Manga, Dulces y Accesorios)",
      "Formato físico de colección con troquelado o código digital instantáneo",
      "Sin comisiones por manejo de cuenta ni fecha de expiración",
      "Compatible con todas las promociones y descuentos activos"
    ]
  },
  {
    id: "acc-001",
    sku: "ACC-BT21-BKT-01",
    nombre: "BT21 Official Reversible Bucket Hat (Gorro Pescador Doble Vista)",
    artista: "BT21 · Line Friends",
    categoria: "accesorios",
    subcategoria: "Gorros & Sombreros",
    precio: 349.00,
    precioAnterior: 399.00,
    stock: 35,
    stockMinimo: 8,
    ventas: 410,
    destacado: true,
    novedad: true,
    imagen: bt21BucketHatImg,
    descripcion: "Sombrero pescador (bucket hat) reversible de BT21. Dos estilos en uno: lado exterior en negro sobrio con parche bordado de BT21 y lado interior en blanco con divertido patrón doodle all-over de todos los personajes (Tata, Chimmy, Cooky, Koya, RJ, Mang, Shooky). Confeccionado en 100% algodón transpirable.",
    especificaciones: [
      "Diseño reversible 2 en 1: Lado A negro minimalista con parche bordado / Lado B blanco estampado doodle",
      "Material: 100% algodón premium transpirable de alta densidad",
      "Talla única universal para adultos y jóvenes (circunferencia 56-58 cm)",
      "Visera envolvente con protección solar UV ligera",
      "Producto oficial con licencia Line Friends / BT21"
    ]
  },
  {
    id: "acc-002",
    sku: "ACC-BT21-PLS-02",
    nombre: "BT21 Baby Sitting Series – Peluche Coleccionable de Felpa",
    artista: "BT21 · Line Friends",
    categoria: "accesorios",
    subcategoria: "Peluches & Coleccionables",
    precio: 289.00,
    precioAnterior: 340.00,
    stock: 45,
    stockMinimo: 10,
    ventas: 580,
    destacado: true,
    novedad: true,
    imagen: bt21PlushImg,
    descripcion: "Adorables peluches oficiales de BT21 en su aclamada versión Baby sentados. Fabricados en felpa ultrasuave con relleno hipoalergénico y bordados faciales de alta precisión. Disponibles con los entrañables personajes creados por BTS: Tata, Chimmy, Cooky, RJ, Koya, Mang y Shooky.",
    especificaciones: [
      "Altura aproximada: 18 - 20 cm en posición sentada",
      "Material: Felpa extra suave al tacto y fibra de poliéster hipoalergénica",
      "Detalles bordados de alta definición (ojos, mejillas y accesorios de tela)",
      "Etiqueta holográfica oficial de autenticidad Line Friends",
      "Ideal para decorar dormitorios, escritorios o acompañarte en tus conciertos"
    ]
  },
  {
    id: "acc-003",
    sku: "ACC-SKZ-KEY-03",
    nombre: "Stray Kids SKZOO – Llaveros de Felpa Coleccionables (Face Keyring)",
    artista: "Stray Kids (JYP Entertainment)",
    categoria: "accesorios",
    subcategoria: "Llaveros & Accesorios",
    precio: 199.00,
    precioAnterior: 249.00,
    stock: 60,
    stockMinimo: 12,
    ventas: 720,
    destacado: true,
    novedad: true,
    imagen: skzooKeyringImg,
    descripcion: "Llaveros oficiales de felpa de las mascotas SKZOO de Stray Kids. Cuentan con cabeza tridimensional acolchada de microfelpa suave, bordados precisos y mosquetón metálico con cierre de seguridad. Personajes disponibles: Wolf Chan, Leebit, Dwaekki, Jiniret, HAN QUOKKA, BbokAri, PuppyM y FoxI.Ny.",
    especificaciones: [
      "Medidas: 10 cm de alto aprox. con mosquetón metálico inoxidable plateado",
      "Mascotas oficiales SKZOO: Wolf Chan, Leebit, Dwaekki, Jiniret, Quokka, BbokAri, PuppyM, FoxI.Ny",
      "Material: Felpa suave de pelo corto y relleno elástico resistente",
      "Gancho fácil de acoplar a mochilas, bolsos, carteras o lightsticks",
      "Producto oficial con licencia JYP Entertainment"
    ]
  },
  {
    id: "acc-004",
    sku: "ACC-BT21-AKY-04",
    nombre: "BT21 Signature Acrylic Keychain – Llavero Acrílico Colección",
    artista: "BT21 · Line Friends",
    categoria: "accesorios",
    subcategoria: "Llaveros & Accesorios",
    precio: 119.00,
    precioAnterior: 149.00,
    stock: 55,
    stockMinimo: 10,
    ventas: 640,
    destacado: true,
    novedad: true,
    imagen: bt21KeyringImg,
    descripcion: "Llaveros de acrílico cristalino de doble capa con los personajes originales de BT21. Impresión UV de alta resolución encapsulada para evitar desgaste o rayones, con aro y cadena de aleación pulida. Colecciona a Van, RJ, Tata, Cooky, Shooky, Chimmy, Koya y Mang.",
    especificaciones: [
      "Acrílico transparente de grado óptico con 3 mm de grosor y corte láser pulido",
      "Impresión HD a dos caras protegida contra rayones y decoloración",
      "Aro metálico reforzado de 30 mm con cadena de eslabones",
      "Personajes: Tata, Chimmy, Cooky, Koya, RJ, Mang, Shooky y Van",
      "Ideal para llaves, estuches de audífonos, mochilas y carpetas de photocards"
    ]
  },
  // ===========================================================================
  // SECCIÓN DULCES & SNACKS ASIÁTICOS (Comida, Bebidas y Repostería)
  // ===========================================================================
  {
    id: "snack-001",
    sku: "SNK-SAM-CRB-01",
    nombre: "Samyang Buldak Hot Sauce – Carbonara Edition (200g)",
    artista: "Samyang Foods (Corea del Sur)",
    categoria: "dulces",
    subcategoria: "Salsas & Condimentos",
    precio: 169.00,
    precioAnterior: 199.00,
    stock: 40,
    stockMinimo: 8,
    ventas: 380,
    destacado: true,
    novedad: true,
    imagen: buldakSauceImg,
    descripcion: "La legendaria salsa picante coreana Samyang Buldak en su aclamada versión Carbonara. Combina el fuego característico del pollo picante con un toque suave y cremoso de queso y crema. Perfecta para acompañar ramen, pollo frito, alitas, pizza o cualquier platillo.",
    especificaciones: [
      "Contenido neto: 200 g (7.05 oz) en botella dosificadora",
      "Sabor: Pollo picante coreano con crema Carbonara y queso",
      "Nivel de picante: Medio-Alto cremoso",
      "Certificación Halal KMF y producto 100% original importado de Corea del Sur",
      "Sugerencia de uso: Agitar bien antes de abrir y refrigerar después de abrir"
    ]
  },
  {
    id: "snack-002",
    sku: "SNK-GLC-PCK-02",
    nombre: "Glico Pocky Sticks – Variety Pack (Chocolate, Fresa y Cookies)",
    artista: "Ezaki Glico (Japón)",
    categoria: "dulces",
    subcategoria: "Snacks Dulces",
    precio: 189.00,
    precioAnterior: 220.00,
    stock: 50,
    stockMinimo: 10,
    ventas: 520,
    destacado: true,
    novedad: true,
    imagen: pockyImg,
    descripcion: "Pack surtido con el snack dulce más popular de Japón. Incluye cajas de crujientes palitos de galleta horneada cubiertos con generosa crema de Chocolate con leche, Fresa dulce japonesa y galleta Oreo Cookies & Cream. Ideal para compartir o disfrutar mientras ves tu anime favorito.",
    especificaciones: [
      "Contenido: Pack surtido variado de cajas Pocky (40 g c/u)",
      "Sabores incluidos: Chocolate Clásico, Fresa Dulce y Cookies & Cream",
      "Textura crujiente con cobertura suave y dulce",
      "Fabricado bajo estándares oficiales de Ezaki Glico Japón",
      "Snack perfecto para convenciones, reuniones y maratones de anime"
    ]
  },
  {
    id: "snack-003",
    sku: "SNK-JNR-SOJ-03",
    nombre: "Jinro Chamisul Soju Coreano – Pack Variedad Frutal (4 Sabores)",
    artista: "HiteJinro (Corea del Sur)",
    categoria: "dulces",
    subcategoria: "Bebidas Tradicionales",
    precio: 489.00,
    precioAnterior: 560.00,
    stock: 25,
    stockMinimo: 5,
    ventas: 410,
    destacado: true,
    novedad: true,
    imagen: sojuJinroImg,
    descripcion: "Pack de colección con los sabores más representativos del destilado coreano número uno: Jinro Chamisul. Incluye botellas de Chamisul Fresh, Uva Verde (Green Grape), Clásico Original y Toronja fresca (Grapefruit). Destilado de arroz con 4 filtraciones en carbón de bambú.",
    especificaciones: [
      "Contenido: Set de botellas de vidrio de 360 ml cada una",
      "Sabores incluidos: Fresh tradicional, Uva verde (청포도), Original y Toronja (자몽)",
      "Graduación alcohólica: 13% - 16.9% Alc. Vol.",
      "Filtrado cuádruple en carbón de bambú para máxima pureza",
      "Bebida emblemática de la cultura y gastronomía de Corea del Sur"
    ]
  },
  {
    id: "snack-004",
    sku: "SNK-ORO-BTS-04",
    nombre: "Oreo x BTS Special Edition – Brown Sugar Pancake (Hotteok)",
    artista: "Oreo x BTS (Big Hit Music)",
    categoria: "dulces",
    subcategoria: "Snacks Dulces",
    precio: 149.00,
    precioAnterior: 179.00,
    stock: 45,
    stockMinimo: 8,
    ventas: 690,
    destacado: true,
    novedad: true,
    imagen: oreoBtsImg,
    descripcion: "Edición especial limitada de colección Oreo en colaboración con BTS. Galletas de relieve púrpura con el emblema de BTS grabado y delicioso relleno cremoso inspirado en el Hotteok tradicional coreano (panqueque callejero de azúcar morena y canela). ¡Artículo de colección para ARMY!",
    especificaciones: [
      "Edición exclusiva de importación oficial con arte BTS",
      "Galleta crujiente color púrpura con grabado del logo BTS / OREO",
      "Sabor de relleno: Hotteok coreano (azúcar morena, miel y canela)",
      "Presentación en paquete sellado coleccionable con acabado metalizado",
      "Colaboración oficial Mondelez x Big Hit Music"
    ]
  },
  {
    id: "snack-005",
    sku: "SNK-MCH-DAI-05",
    nombre: "Daifuku Mochi Japonés Tradicional – Surtido Frutas (220g)",
    artista: "Tradición Repostera Japonesa",
    categoria: "dulces",
    subcategoria: "Repostería Japonesa & Mochi",
    precio: 159.00,
    precioAnterior: 189.00,
    stock: 35,
    stockMinimo: 6,
    ventas: 460,
    destacado: true,
    novedad: true,
    imagen: mochiImg,
    descripcion: "Tradicionales pastelillos japoneses Daifuku Mochi elaborados con masa de arroz glutinoso mochigome de textura suave, elástica y esponjosa. Vienen rellenos de un exquisito centro de jalea de fruta natural (fresa japonesa, uva moscatel, arándano silvestre y plátano/lychee).",
    especificaciones: [
      "Peso neto: 220 g (Charola protectora con compartimentos individuales)",
      "Textura elástica y suave característica del auténtico mochi artesanal",
      "Sabores surtidos: Fresa, Uva Moscatel, Mora Azul y Plátano / Lychee",
      "Elaborado con arroz glutinoso de primera calidad",
      "Postre tradicional japonés para acompañar con té verde o matcha"
    ]
  },
  {
    id: "snack-006",
    sku: "SNK-LOT-MLK-06",
    nombre: "Lotte Malang Cow (말랑카우) – Caramelos Suaves de Leche Coreanos (158g)",
    artista: "Lotte Confectionery (Corea del Sur)",
    categoria: "dulces",
    subcategoria: "Snacks Dulces",
    precio: 129.00,
    precioAnterior: 155.00,
    stock: 45,
    stockMinimo: 8,
    ventas: 320,
    destacado: true,
    novedad: true,
    imagen: milkCandyImg,
    descripcion: "Los famosos caramelos masticables esponjosos 'Malang Cow' de Lotte. Elaborados con auténtica leche fresca y un toque de queso crema danés, tienen una textura suave tipo nube que se derrite en la boca. Cada dulce viene envuelto individualmente con adorables frases e ilustraciones.",
    especificaciones: [
      "Contenido neto: 158 g (Empaques individuales higiénicos)",
      "Sabor cremoso original a leche fresca (Milk)",
      "Textura esponjosa única (Chewy & Fluffy Candy)",
      "Producto importado de Corea del Sur (Lotte Upgrade Project)"
    ]
  },
  {
    id: "snack-007",
    sku: "SNK-LOT-KNC-07",
    nombre: "Lotte Kancho Choco (칸쵸) – Galletas Rellenas de Chocolate (196g)",
    artista: "Lotte Confectionery (Corea del Sur)",
    categoria: "dulces",
    subcategoria: "Snacks Dulces",
    precio: 139.00,
    precioAnterior: 169.00,
    stock: 40,
    stockMinimo: 8,
    ventas: 295,
    destacado: true,
    novedad: true,
    imagen: kanchoGalletasImg,
    descripcion: "Icónicas galletas crujientes en forma de bolita rellenas de suave crema de chocolate y cacao. Cada galleta lleva impresos los divertidos personajes Kani y Choni en diferentes expresiones. El snack favorito de infancia en Corea del Sur y perfecto para acompañar con leche o café.",
    especificaciones: [
      "Caja familiar de 196 g con bolsitas individuales",
      "Galleta horneada crujiente con centro cremoso de cacao",
      "Estampado coleccionable de personajes Kani & Choni en cada pieza",
      "Producto oficial Lotte Corea del Sur"
    ]
  },
  {
    id: "snack-008",
    sku: "SNK-OKF-PCH-08",
    nombre: "OKF Pink Peach with Aloe Vera – Bebida Coreana de Durazno (500ml)",
    artista: "OKF Corporation (Corea del Sur)",
    categoria: "dulces",
    subcategoria: "Bebidas Tradicionales",
    precio: 79.00,
    precioAnterior: 95.00,
    stock: 60,
    stockMinimo: 10,
    ventas: 410,
    destacado: true,
    novedad: true,
    imagen: peachAloeImg,
    descripcion: "Refrescante bebida coreana OKF sabor durazno rosa dulce con auténticos trozos masticables de gel de aloe vera orgánico y jugo real de durazno. Ideal para disfrutar bien fría en días cálidos o acompañando tus snacks asiáticos favoritos.",
    especificaciones: [
      "Botella de 500 ml lista para beber",
      "Contiene trozos reales masticables de pulpa de aloe vera",
      "Elaborada con jugo natural de durazno dulce",
      "Marca líder mundial en bebidas funcionales de Corea del Sur"
    ]
  },
  {
    id: "snack-009",
    sku: "SNK-CNT-COF-09",
    nombre: "Cantabile Vanilla Flavor Americano – Café Coreano en Bolsa (Pack × 3)",
    artista: "Cantabile · Pengsoo Edition (Corea del Sur)",
    categoria: "dulces",
    subcategoria: "Bebidas Tradicionales",
    precio: 189.00,
    precioAnterior: 229.00,
    stock: 35,
    stockMinimo: 6,
    ventas: 360,
    destacado: true,
    novedad: true,
    imagen: cantabileCoffeeImg,
    descripcion: "El clásico café coreano de tienda de conveniencia (Pouch Coffee) en colaboración con el carismático pingüino Pengsoo. Café Americano suave con delicioso aroma a vainilla listo para servir directamente sobre un vaso con hielo, tal como en las calles de Seúl.",
    especificaciones: [
      "Pack de 3 bolsas (pouches) de 230 ml cada una (690 ml totales)",
      "Café Americano ligeramente endulzado con toque aromático de vainilla",
      "Empaque edición especial Pengsoo (펭수)",
      "Listo para tomar frío con hielo (Iced Coffee estilo Seúl)"
    ]
  },
  {
    id: "snack-010",
    sku: "SNK-JNR-VTG-10",
    nombre: "Jinro Green Grape Soju – Edición Especial 'My Favorite JINRO' × V",
    artista: "HiteJinro × V (Kim Taehyung de BTS)",
    categoria: "dulces",
    subcategoria: "Bebidas Tradicionales",
    precio: 165.00,
    precioAnterior: 199.00,
    stock: 30,
    stockMinimo: 6,
    ventas: 520,
    destacado: true,
    novedad: true,
    imagen: jinroVImg,
    descripcion: "Botella de Soju Jinro sabor Uva Verde (Green Grape / 청포도에이슬), protagonizado por Kim Taehyung (V de BTS) en la campaña mundial 'My Favorite JINRO'. Destaca por su sabor dulce, fresco y afrutado a uva verde con final limpio y suave.",
    especificaciones: [
      "Botella oficial de vidrio de 360 ml (13% Alc. Vol.)",
      "Sabor Uva Verde refrescante (Cheongpodo)",
      "Venta exclusiva para mayores de 18 años",
      "Producto original importado de Corea del Sur (HiteJinro)"
    ]
  }
];

const INITIAL_ORDERS = [
  {
    id: "ORD-9401",
    cliente: "Sofía Méndez",
    correo: "sofia.m@gmail.com",
    fecha: "2026-10-20 12:45",
    total: 94.98,
    estado: "pendiente",
    pago: "pagado",
    envio: "preparando",
    articulos: "NewJeans 'Get Up' + Stray Kids Lightstick"
  },
  {
    id: "ORD-9400",
    cliente: "Carlos Hinata",
    correo: "carlos.h@outlook.com",
    fecha: "2026-10-19 18:20",
    total: 129.50,
    estado: "completado",
    pago: "pagado",
    envio: "enviado",
    articulos: "Figura Satoru Gojo 1/7"
  },
  {
    id: "ORD-9399",
    cliente: "Alejandra Kim",
    correo: "ale.kim@gmail.com",
    fecha: "2026-10-18 15:10",
    total: 110.00,
    estado: "completado",
    pago: "pagado",
    envio: "entregado",
    articulos: "Chainsaw Man Box Set"
  },
  {
    id: "ORD-9398",
    cliente: "Diego Rojas",
    correo: "diego.r@yahoo.com",
    fecha: "2026-10-17 09:30",
    total: 42.00,
    estado: "cancelado",
    pago: "reembolsado",
    envio: "devuelto",
    articulos: "Haori Kamado Tanjiro"
  }
];

const INITIAL_COURSES = [
  {
    id: "crs-jp-01",
    titulo: "Japonés Integral: Hiragana, Katakana & Gramática Básica",
    idioma: "Japonés",
    nivel: "Básico N5",
    unidades: 8,
    lecciones: 32,
    alumnosActivos: 184,
    completadas: 89,
    calificacionPromedio: 4.9,
    estado: "publicado",
    descripcion: "Aprende los dos silabarios japoneses con nemotecnias de anime y oraciones cotidianas."
  },
  {
    id: "crs-kr-01",
    titulo: "Coreano Esencial: Hangul y Pronunciación con Letras de K-pop",
    idioma: "Coreano",
    nivel: "Básico TOPIK I",
    unidades: 6,
    lecciones: 24,
    alumnosActivos: 240,
    completadas: 135,
    calificacionPromedio: 4.95,
    estado: "publicado",
    descripcion: "Domina el alfabeto coreano en 7 días analizando versos reales de BTS, NewJeans y Stray Kids."
  },
  {
    id: "crs-jp-02",
    titulo: "Kanji Dinámico con Diálogos de Anime Shonen",
    idioma: "Japonés",
    nivel: "Intermedio N4-N3",
    unidades: 12,
    lecciones: 48,
    alumnosActivos: 95,
    completadas: 42,
    calificacionPromedio: 4.8,
    estado: "publicado",
    descripcion: "Aprende los 300 kanjis más frecuentes mediante subtítulos y diálogos icónicos."
  },
  {
    id: "crs-kr-02",
    titulo: "Conversación Fluida & Cultura Coreana para K-Dramas",
    idioma: "Coreano",
    nivel: "Intermedio TOPIK II",
    unidades: 10,
    lecciones: 40,
    alumnosActivos: 110,
    completadas: 60,
    calificacionPromedio: 4.85,
    estado: "publicado",
    descripcion: "Patrones verbales y expresiones honoríficas comunes en series y programas de variedades."
  }
];

const INITIAL_SONG_ACTIVITIES = [
  {
    id: "act-01",
    cancion: "Hype Boy",
    artista: "NewJeans",
    tipo: "K-pop",
    idioma: "Coreano",
    temaGramatical: "Forma imperativa y vocabulario de emociones",
    participantes: 310,
    activo: true
  },
  {
    id: "act-02",
    cancion: "Idol (アイドル)",
    artista: "YOASOBI",
    tipo: "Anime (Oshi no Ko)",
    idioma: "Japonés",
    temaGramatical: "Tiempos compuestos y adjetivos en ~i y ~na",
    participantes: 280,
    activo: true
  },
  {
    id: "act-03",
    cancion: "God's Menu (神メニュー)",
    artista: "Stray Kids",
    tipo: "K-pop",
    idioma: "Coreano",
    temaGramatical: "Slang moderno y partículas de objeto",
    participantes: 230,
    activo: true
  },
  {
    id: "act-04",
    cancion: "Gurenge (紅蓮華)",
    artista: "LiSA",
    tipo: "Anime (Demon Slayer)",
    idioma: "Japonés",
    temaGramatical: "Voz pasiva y kanjis poéticos",
    participantes: 195,
    activo: true
  }
];

const INITIAL_ARTICLES = [
  {
    id: "art-01",
    titulo: "Guía completa para entender los comebacks en el K-pop este 2026",
    categoria: "K-pop",
    autor: "Equipo Editorial HIKARI",
    fecha: "2026-10-18",
    vistas: 1420,
    estado: "publicado",
    destacado: true
  },
  {
    id: "art-02",
    titulo: "Los 5 festivales tradicionales de Japón que inspiraron tus animes favoritos",
    categoria: "Cultura",
    autor: "Kenji Sato",
    fecha: "2026-10-15",
    vistas: 980,
    estado: "publicado",
    destacado: true
  },
  {
    id: "art-03",
    titulo: "Nuevas temporadas de Anime de Otoño 2026: Calendario de estrenos",
    categoria: "Anime",
    autor: "Ana Gómez",
    fecha: "2026-10-12",
    vistas: 2150,
    estado: "publicado",
    destacado: false
  }
];

const INITIAL_ARTISTS = [
  {
    id: "art-grp-01",
    nombre: "NewJeans (뉴진스)",
    agencia: "ADOR / HYBE",
    debut: "2022",
    miembros: "Minji, Hanni, Danielle, Haerin, Hyein",
    fandom: "Bunnies (Tokki)",
    activo: true
  },
  {
    id: "art-grp-02",
    nombre: "Stray Kids (스트레이 키즈)",
    agencia: "JYP Entertainment",
    debut: "2018",
    miembros: "Bang Chan, Lee Know, Changbin, Hyunjin, Han, Felix, Seungmin, I.N",
    fandom: "STAY",
    activo: true
  },
  {
    id: "art-grp-03",
    nombre: "YOASOBI",
    agencia: "Sony Music Entertainment Japan",
    debut: "2019",
    miembros: "Ayase (productor), Ikura (vocalista)",
    fandom: "Club YOASOBI",
    activo: true
  }
];

const INITIAL_ANIMES = [
  {
    id: "ani-01",
    titulo: "Jujutsu Kaisen (呪術廻戦)",
    estudio: "MAPPA",
    genero: "Acción, Sobrenatural, Fantasía Oscura",
    episodios: "47+",
    temporada: "Otoño 2023 - 2026",
    destacado: true
  },
  {
    id: "ani-02",
    titulo: "Demon Slayer: Kimetsu no Yaiba (鬼滅の刃)",
    estudio: "ufotable",
    genero: "Acción, Histórico, Shonen",
    episodios: "55+",
    temporada: "Trilogía Castillo Infinito",
    destacado: true
  },
  {
    id: "ani-03",
    titulo: "Oshi no Ko (【推しの子】)",
    estudio: "Doga Kobo",
    genero: "Drama, Música, Misterio",
    episodios: "24+",
    temporada: "Temporada 2 & 3",
    destacado: true
  }
];

const INITIAL_AUDIT_LOGS = [
  {
    id: "aud-109",
    usuario: "Miriam (SU)",
    rol: "superadmin",
    accion: "Edición de Precio",
    entidad: "Producto: NewJeans Get Up EP",
    detalle: "Precio actualizado de $32.99 a $34.99",
    fecha: "2026-10-20 14:10"
  },
  {
    id: "aud-108",
    usuario: "Miriam (SU)",
    rol: "superadmin",
    accion: "Asignación de Rol",
    entidad: "Usuario: @takeshi",
    detalle: "Rol modificado de cliente a administrador",
    fecha: "2026-10-20 13:45"
  },
  {
    id: "aud-107",
    usuario: "Carlos Admin",
    rol: "administrador",
    accion: "Publicación de Curso",
    entidad: "Academia: Coreano Esencial TOPIK I",
    detalle: "Unidad 6 habilitada con video y ejercicio de audio",
    fecha: "2026-10-20 11:20"
  },
  {
    id: "aud-106",
    usuario: "Sistema HIKARI",
    rol: "sistema",
    accion: "Alerta de Inventario",
    entidad: "Inventario: Figura Satoru Gojo",
    detalle: "Stock bajó de 10 a 4 unidades disponibles",
    fecha: "2026-10-19 18:22"
  }
];

const INITIAL_ACCESS_LOGS = [
  {
    id: "acc-501",
    usuario: "Miriam",
    correo: "miriamrosiles112@gmail.com",
    rol: "superadmin",
    ip: "189.214.45.12",
    dispositivo: "Chrome / Windows 11 (Desktop)",
    estado: "exitoso",
    fecha: "2026-10-20 14:33"
  },
  {
    id: "acc-500",
    usuario: "Miriam",
    correo: "miriamrosiles04@gmail.com",
    rol: "superadmin",
    ip: "189.214.45.12",
    dispositivo: "Chrome / Windows 11 (Desktop)",
    estado: "exitoso",
    fecha: "2026-10-16 19:15"
  },
  {
    id: "acc-499",
    usuario: "Carlos Admin",
    correo: "carlos.admin@hikari.com",
    rol: "administrador",
    ip: "201.144.20.88",
    dispositivo: "Safari / Mac OS (Laptop)",
    estado: "exitoso",
    fecha: "2026-10-15 11:04"
  }
];

const INITIAL_PERMISSIONS = {
  superadmin: {
    nombre: "Superusuario (SU)",
    descripcion: "Acceso total a todos los módulos, base de datos, roles, auditoría y tienda.",
    usuarios: { ver: true, crear: true, editar: true, eliminar: true, cambiarRol: true },
    tienda: { ver: true, crear: true, editar: true, eliminar: true, envios: true },
    academia: { ver: true, crear: true, editar: true, eliminar: true },
    contenido: { ver: true, crear: true, editar: true, eliminar: true },
    seguridad: { ver: true, auditar: true, modificarPermisos: true }
  },
  administrador: {
    nombre: "Administrador",
    descripcion: "Gestión operativa de cursos, contenido, catálogo y pedidos sin acceso a cambio de roles SU.",
    usuarios: { ver: true, crear: true, editar: true, eliminar: false, cambiarRol: false },
    tienda: { ver: true, crear: true, editar: true, eliminar: true, envios: true },
    academia: { ver: true, crear: true, editar: true, eliminar: true },
    contenido: { ver: true, crear: true, editar: true, eliminar: true },
    seguridad: { ver: true, auditar: true, modificarPermisos: false }
  },
  cliente: {
    nombre: "Cliente",
    descripcion: "Acceso como usuario final a cursos, tienda y lecturas culturales.",
    usuarios: { ver: false, crear: false, editar: false, eliminar: false, cambiarRol: false },
    tienda: { ver: false, crear: false, editar: false, eliminar: false, envios: false },
    academia: { ver: false, crear: false, editar: false, eliminar: false },
    contenido: { ver: false, crear: false, editar: false, eliminar: false },
    seguridad: { ver: false, auditar: false, modificarPermisos: false }
  }
};

// -----------------------------------------------------------------------------
// HELPER STORAGE FUNCTIONS
// -----------------------------------------------------------------------------

function loadFromStorage(key, fallback) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (err) {
    console.warn(`Error al leer ${key} de localStorage:`, err);
    return fallback;
  }
}

function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.warn(`Error al guardar ${key} en localStorage:`, err);
  }
}

// -----------------------------------------------------------------------------
// EXPORTED SERVICES
// -----------------------------------------------------------------------------

export const EcosystemService = {
  // --- TIENDA (PRODUCTOS) ---
  getProductos: () => {
    const raw = loadFromStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    const seen = new Set();
    const clean = [];
    for (const item of (Array.isArray(raw) ? raw : INITIAL_PRODUCTS)) {
      if (item && item.id && !seen.has(item.id)) {
        seen.add(item.id);
        clean.push(item);
      }
    }
    return clean;
  },
  guardarProducto: (prod) => {
    const productos = EcosystemService.getProductos();
    let updated;
    if (prod.id) {
      updated = productos.map((p) => (p.id === prod.id ? { ...p, ...prod } : p));
    } else {
      const nuevo = { ...prod, id: `prod-${Date.now()}`, ventas: 0 };
      updated = [nuevo, ...productos];
    }
    saveToStorage(STORAGE_KEYS.PRODUCTS, updated);
    return updated;
  },
  eliminarProducto: (id) => {
    const productos = EcosystemService.getProductos();
    const updated = productos.filter((p) => p.id !== id);
    saveToStorage(STORAGE_KEYS.PRODUCTS, updated);
    return updated;
  },

  // --- TIENDA (PEDIDOS) ---
  getPedidos: () => loadFromStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS),
  // Crea un pedido desde la tienda (cliente): valida stock, descuenta inventario
  // y suma ventas. Devuelve el pedido creado o lanza un Error si no hay stock.
  crearPedido: ({ items, cliente, correo, uid, direccion, metodoPago, envioCosto = 0 }) => {
    const productos = EcosystemService.getProductos();

    for (const it of items) {
      const p = productos.find((x) => x.id === it.id);
      if (!p) throw new Error(`El producto "${it.nombre}" ya no está disponible.`);
      if (p.stock < it.cantidad) {
        throw new Error(`Solo quedan ${p.stock} unidades de "${p.nombre}".`);
      }
    }

    const productosActualizados = productos.map((p) => {
      const it = items.find((x) => x.id === p.id);
      return it
        ? { ...p, stock: p.stock - it.cantidad, ventas: (p.ventas || 0) + it.cantidad }
        : p;
    });
    saveToStorage(STORAGE_KEYS.PRODUCTS, productosActualizados);

    const now = new Date();
    const fecha = `${now.toISOString().split("T")[0]} ${now.toTimeString().substring(0, 5)}`;
    const subtotal = items.reduce((s, it) => s + it.precio * it.cantidad, 0);
    const total = subtotal + envioCosto;

    const pedido = {
      id: `ORD-${String(Date.now()).slice(-6)}`,
      uid,
      cliente,
      correo,
      fecha,
      subtotal: Math.round(subtotal * 100) / 100,
      envioCosto,
      total: Math.round(total * 100) / 100,
      estado: "pendiente",
      pago: "pagado",
      envio: "preparando",
      metodoPago,
      direccion,
      items: items.map(({ id, nombre, precio, cantidad, imagen }) => ({ id, nombre, precio, cantidad, imagen })),
      articulos: items.map((it) => `${it.nombre} x${it.cantidad}`).join(" + ")
    };

    saveToStorage(STORAGE_KEYS.ORDERS, [pedido, ...EcosystemService.getPedidos()]);
    return pedido;
  },
  getPedidosPorUsuario: (uid) => EcosystemService.getPedidos().filter((p) => p.uid === uid),
  actualizarEstadoPedido: (id, nuevoEstado, nuevoEnvio) => {
    const pedidos = EcosystemService.getPedidos();
    const updated = pedidos.map((p) => {
      if (p.id === id) {
        return {
          ...p,
          estado: nuevoEstado || p.estado,
          envio: nuevoEnvio || p.envio
        };
      }
      return p;
    });
    saveToStorage(STORAGE_KEYS.ORDERS, updated);
    return updated;
  },

  // --- ACADEMIA (CURSOS) ---
  getCursos: () => loadFromStorage(STORAGE_KEYS.COURSES, INITIAL_COURSES),
  guardarCurso: (curso) => {
    const cursos = EcosystemService.getCursos();
    let updated;
    if (curso.id) {
      updated = cursos.map((c) => (c.id === curso.id ? { ...c, ...curso } : c));
    } else {
      const nuevo = {
        ...curso,
        id: `crs-${Date.now()}`,
        alumnosActivos: 0,
        completadas: 0,
        calificacionPromedio: 5.0
      };
      updated = [nuevo, ...cursos];
    }
    saveToStorage(STORAGE_KEYS.COURSES, updated);
    return updated;
  },
  eliminarCurso: (id) => {
    const cursos = EcosystemService.getCursos();
    const updated = cursos.filter((c) => c.id !== id);
    saveToStorage(STORAGE_KEYS.COURSES, updated);
    return updated;
  },

  // --- ACADEMIA (ACTIVIDADES MUSICALES K-POP / ANIME) ---
  getActividadesCanciones: () => loadFromStorage("hikari_song_act", INITIAL_SONG_ACTIVITIES),
  guardarActividadCancion: (act) => {
    const acts = EcosystemService.getActividadesCanciones();
    let updated;
    if (act.id) {
      updated = acts.map((a) => (a.id === act.id ? { ...a, ...act } : a));
    } else {
      updated = [{ ...act, id: `act-${Date.now()}`, participantes: 0 }, ...acts];
    }
    saveToStorage("hikari_song_act", updated);
    return updated;
  },

  // --- CONTENIDO CULTURAL (NOTICIAS / ARTICULOS) ---
  getArticulos: () => loadFromStorage(STORAGE_KEYS.ARTICLES, INITIAL_ARTICLES),
  guardarArticulo: (art) => {
    const articulos = EcosystemService.getArticulos();
    let updated;
    if (art.id) {
      updated = articulos.map((a) => (a.id === art.id ? { ...a, ...art } : a));
    } else {
      const nuevo = {
        ...art,
        id: `art-${Date.now()}`,
        vistas: 0,
        fecha: new Date().toISOString().split("T")[0]
      };
      updated = [nuevo, ...articulos];
    }
    saveToStorage(STORAGE_KEYS.ARTICLES, updated);
    return updated;
  },
  eliminarArticulo: (id) => {
    const articulos = EcosystemService.getArticulos();
    const updated = articulos.filter((a) => a.id !== id);
    saveToStorage(STORAGE_KEYS.ARTICLES, updated);
    return updated;
  },

  // --- CONTENIDO CULTURAL (ARTISTAS K-POP) ---
  getArtistas: () => loadFromStorage(STORAGE_KEYS.ARTISTS, INITIAL_ARTISTS),
  guardarArtista: (art) => {
    const artistas = EcosystemService.getArtistas();
    let updated;
    if (art.id) {
      updated = artistas.map((a) => (a.id === art.id ? { ...a, ...art } : a));
    } else {
      updated = [{ ...art, id: `art-grp-${Date.now()}` }, ...artistas];
    }
    saveToStorage(STORAGE_KEYS.ARTISTS, updated);
    return updated;
  },

  // --- CONTENIDO CULTURAL (ANIMES) ---
  getAnimes: () => loadFromStorage(STORAGE_KEYS.ANIMES, INITIAL_ANIMES),
  guardarAnime: (ani) => {
    const animes = EcosystemService.getAnimes();
    let updated;
    if (ani.id) {
      updated = animes.map((a) => (a.id === ani.id ? { ...a, ...ani } : a));
    } else {
      updated = [{ ...ani, id: `ani-${Date.now()}` }, ...animes];
    }
    saveToStorage(STORAGE_KEYS.ANIMES, updated);
    return updated;
  },

  // --- AUDITORÍA Y SEGURIDAD ---
  getAuditLogs: () => loadFromStorage(STORAGE_KEYS.AUDIT_LOGS, INITIAL_AUDIT_LOGS),
  agregarAuditLog: (entry) => {
    const logs = EcosystemService.getAuditLogs();
    const now = new Date();
    const fecha = `${now.toISOString().split("T")[0]} ${now.toTimeString().substring(0, 5)}`;
    const nuevo = { id: `aud-${Date.now()}`, fecha, ...entry };
    const updated = [nuevo, ...logs].slice(0, 50);
    saveToStorage(STORAGE_KEYS.AUDIT_LOGS, updated);
    return updated;
  },
  getAccessLogs: () => loadFromStorage(STORAGE_KEYS.ACCESS_LOGS, INITIAL_ACCESS_LOGS),

  // --- PERMISOS POR ROL ---
  getPermisos: () => loadFromStorage(STORAGE_KEYS.PERMISSIONS, INITIAL_PERMISSIONS),
  guardarPermisos: (matriz) => {
    saveToStorage(STORAGE_KEYS.PERMISSIONS, matriz);
    return matriz;
  },

  // --- CUPONES DE DESCUENTO (CONECTADOS A TIENDA / CARRITO) ---
  getCupones: () => loadFromStorage(STORAGE_KEYS.COUPONS, INITIAL_COUPONS),
  guardarCupon: (cupon) => {
    const cupones = EcosystemService.getCupones();
    const cleanCode = (cupon.code || "").trim().toUpperCase();
    let updated;
    if (cupon.id) {
      updated = cupones.map((c) => (c.id === cupon.id ? { ...c, ...cupon, code: cleanCode } : c));
    } else {
      const nuevo = {
        ...cupon,
        id: `cup-${Date.now()}`,
        code: cleanCode,
        discountPercent: Math.min(90, Math.max(1, Number(cupon.discountPercent) || 10)),
        activo: cupon.activo !== false
      };
      updated = [nuevo, ...cupones];
    }
    saveToStorage(STORAGE_KEYS.COUPONS, updated);
    return updated;
  },
  eliminarCupon: (id) => {
    const updated = EcosystemService.getCupones().filter((c) => c.id !== id);
    saveToStorage(STORAGE_KEYS.COUPONS, updated);
    return updated;
  },

  // --- PUBLICACIONES EN VIVO PARA IDOLS NEWS (/noticias) ---
  getNoticiasFeed: () => loadFromStorage(STORAGE_KEYS.IDOL_NEWS_FEED, []),
  guardarNoticiaFeed: (post) => {
    const posts = EcosystemService.getNoticiasFeed();
    const now = new Date();
    const dateFull = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")}. ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    let updated;
    if (post.id) {
      updated = posts.map((p) => (p.id === post.id ? { ...p, ...post } : p));
    } else {
      const nuevo = {
        id: `post-admin-${Date.now()}`,
        idolName: post.idolName || "HIKARI Editorial",
        koreanName: post.koreanName || "히카리 뉴스",
        group: post.group || "HIKARI",
        communityName: post.communityName || `${post.group || "HIKARI"} Community`,
        artistRole: post.artistRole || "OFICIAL",
        handle: (post.handle || "hikari.oficial").replace(/^@/, ""),
        verified: true,
        location: post.location || "Seúl / Ciudad de México",
        avatarImg: post.avatarImg || post.pcImage || "",
        avatarText: (post.idolName || "HK").slice(0, 2).toUpperCase(),
        avatarBg: "#ba1c1c",
        timeAgo: "Recién publicado",
        dateFull,
        pcImage: post.pcImage || "",
        mobileImage: post.pcImage || "",
        alt: post.headline || post.idolName || "Publicación HIKARI",
        campaignTitle: post.campaignTitle || `${post.group || "HIKARI"} · NOTICIA OFICIAL`,
        headline: post.headline || "",
        caption: post.caption || "",
        hashtags: Array.isArray(post.hashtags)
          ? post.hashtags
          : String(post.hashtags || "#HikariIdolNews #KPop")
              .split(/[\s,]+/)
              .filter(Boolean)
              .map((t) => (t.startsWith("#") ? t : `#${t}`)),
        initialLikes: Number(post.initialLikes) || 120,
        comments: post.comments || []
      };
      updated = [nuevo, ...posts];
    }
    saveToStorage(STORAGE_KEYS.IDOL_NEWS_FEED, updated);
    return updated;
  },
  eliminarNoticiaFeed: (id) => {
    const updated = EcosystemService.getNoticiasFeed().filter((p) => p.id !== id);
    saveToStorage(STORAGE_KEYS.IDOL_NEWS_FEED, updated);
    return updated;
  }
};
