import { useState, useRef, useEffect, useCallback } from "react";
import { speakText } from "./lesson/speechUtils";
import hangulWorkbookPdf from "../../assets/Alfabeto-coreano-Cuadernillo-basico (3).pdf";
import "./HangulPracticeLab.css";

const HANGUL_GROUPS = [
  {
    id: "consonantes-simples",
    label: "Consonantes Simples (14)",
    items: [
      { char: "ㄱ", name: "기역 (gi-yeok)", initial: "/g/ suave (gato)", final: "/k/ (rock)", stroke: "1. Horizontal de izquierda a derecha · 2. Baja recto.", pos: "Consonante inicial o final (batchim)", words: [{ w: "가구", r: "ga-gu", m: "Mueble" }, { w: "국가", r: "guk-kka", m: "Nación" }] },
      { char: "ㄴ", name: "니은 (ni-eun)", initial: "/n/ (no)", final: "/n/ (pan)", stroke: "1. Baja recto · 2. Gira a la derecha.", pos: "Consonante inicial o final", words: [{ w: "언니", r: "eon-ni", m: "Hermana mayor (mujer)" }, { w: "누나", r: "nu-na", m: "Hermana mayor (hombre)" }] },
      { char: "ㄷ", name: "디귿 (di-geut)", initial: "/d/ suave (duda)", final: "/t/ seca", stroke: "1. Arriba a la derecha · 2. Baja · 3. Base a la derecha.", pos: "Consonante inicial o final", words: [{ w: "닫다", r: "dat-tta", m: "Cerrar" }, { w: "듣다", r: "deut-tta", m: "Escuchar" }] },
      { char: "ㄹ", name: "리을 (ri-eul)", initial: "/r/ suave (ramen)", final: "/l/ (canal)", stroke: "Trazo en zigzag de arriba abajo y de izquierda a derecha.", pos: "Consonante inicial o final", words: [{ w: "달력", r: "dal-lyeok", m: "Calendario" }, { w: "나라", r: "na-ra", m: "País" }] },
      { char: "ㅁ", name: "미음 (mi-eum)", initial: "/m/ (mano)", final: "/m/ (álbum)", stroke: "1. Baja · 2. Arriba derecha · 3. Baja derecha · 4. Cierra abajo.", pos: "Consonante inicial o final", words: [{ w: "마음", r: "ma-eum", m: "Corazón / Sentimiento" }, { w: "모래", r: "mo-re", m: "Arena" }] },
      { char: "ㅂ", name: "비읍 (bi-eup)", initial: "/b/ (bebida)", final: "/p/ seca", stroke: "1. Baja izq · 2. Baja der · 3. Centro derecha · 4. Base derecha.", pos: "Consonante inicial o final", words: [{ w: "방법", r: "bang-beop", m: "Manera / Método" }, { w: "부분", r: "bu-bun", m: "Parte, porción" }] },
      { char: "ㅅ", name: "시옷 (si-ot)", initial: "/s/ suave", final: "/t/ seca", stroke: "1. Diagonal hacia abajo izq · 2. Apoya y baja hacia der.", pos: "Consonante inicial o final", words: [{ w: "사실", r: "sa-sil", m: "Hecho / Realidad" }, { w: "손짓", r: "son-jjit", m: "Gesto de mano" }] },
      { char: "ㅇ", name: "이응 (i-eung)", initial: "Muda (solo acompaña vocal)", final: "/ng/ (camping)", stroke: "Un solo trazo circular continuo en sentido antihorario.", pos: "Muda al inicio · Nasal /ng/ al final", words: [{ w: "우유", r: "u-yu", m: "Leche" }, { w: "공원", r: "gong-won", m: "Parque" }] },
      { char: "ㅈ", name: "지읒 (ji-eut)", initial: "/j/ suave (Inglés)", final: "/t/ seca", stroke: "1. Horizontal arriba · 2. Baja curvo izq · 3. Baja der.", pos: "Consonante inicial o final", words: [{ w: "주제", r: "ju-je", m: "Tema" }, { w: "낮잠", r: "nat-jjam", m: "Siesta" }] },
      { char: "ㅊ", name: "치읓 (chi-eut)", initial: "/ch/ aspirada (leche)", final: "/t/ seca", stroke: "1. Trazo superior corto · 2. Horizontal · 3 y 4. Patas curvas.", pos: "Consonante aspirada (con aire)", words: [{ w: "추천", r: "chu-cheon", m: "Recomendación" }, { w: "빛", r: "bit", m: "Luz (¡Hikari!)" }] },
      { char: "ㅋ", name: "키읔 (ki-euk)", initial: "/k/ fuerte aspirada", final: "/k/ (rock)", stroke: "Igual que ㄱ pero con barra horizontal intermedia.", pos: "Consonante aspirada", words: [{ w: "쿠키", r: "ku-ki", m: "Galleta" }, { w: "부엌", r: "bu-eok", m: "Cocina" }] },
      { char: "ㅌ", name: "티읕 (ti-eut)", initial: "/t/ fuerte aspirada", final: "/t/ seca", stroke: "Como una E: 1. Arriba · 2. Baja · 3. Centro · 4. Base.", pos: "Consonante aspirada", words: [{ w: "보통", r: "bo-tong", m: "Por lo general" }, { w: "토마토", r: "to-ma-to", m: "Tomate" }] },
      { char: "ㅍ", name: "피읖 (pi-eup)", initial: "/p/ fuerte aspirada", final: "/p/ seca", stroke: "1. Arriba · 2. Baja izq · 3. Baja der · 4. Base derecha.", pos: "Consonante aspirada", words: [{ w: "깊이", r: "gi-pi", m: "Profundidad" }, { w: "폭풍", r: "pok-pung", m: "Tormenta" }] },
      { char: "ㅎ", name: "히읗 (hi-eut)", initial: "/j/ suave aspirada (jugo)", final: "/t/ o muda", stroke: "1. Tope corto · 2. Horizontal · 3. Círculo abajo.", pos: "Consonante aspirada", words: [{ w: "후회", r: "hu-hoe", m: "Arrepentimiento" }, { w: "좋다", r: "jo-ta", m: "Ser bueno" }] }
    ]
  },
  {
    id: "consonantes-dobles",
    label: "Consonantes Dobles (5)",
    items: [
      { char: "ㄲ", name: "쌍기역 (ssang-gi-yeok)", initial: "/kk/ tensa y firme", final: "/k/ seca", stroke: "Dos ㄱ juntas escritas de izquierda a derecha.", pos: "Sonido tenso sin aire", words: [{ w: "꿀벌", r: "kkul-beol", m: "Abeja melífera" }, { w: "깎다", r: "kkak-tta", m: "Pelar / Recortar" }] },
      { char: "ㄸ", name: "쌍디귿 (ssang-di-geut)", initial: "/tt/ tensa y firme", final: "No se usa como final", stroke: "Dos ㄷ juntas de izquierda a derecha.", pos: "Solo consonante inicial", words: [{ w: "떼다", r: "tte-da", m: "Despegar" }, { w: "뛰다", r: "ttwi-da", m: "Correr / Saltar" }] },
      { char: "ㅃ", name: "쌍비읍 (ssang-bi-eup)", initial: "/pp/ tensa y firme", final: "No se usa como final", stroke: "Dos ㅂ juntas de izquierda a derecha.", pos: "Solo consonante inicial", words: [{ w: "아빠", r: "a-ppa", m: "Papá" }, { w: "빵집", r: "ppang-jip", m: "Panadería" }] },
      { char: "ㅆ", name: "쌍시옷 (ssang-si-ot)", initial: "/ss/ fuerte y clara", final: "/t/ seca", stroke: "Dos ㅅ juntas de izquierda a derecha.", pos: "Inicial y muy común al final", words: [{ w: "쓰기", r: "sseu-gi", m: "Escritura" }, { w: "있다", r: "it-tta", m: "Estar / Tener" }] },
      { char: "ㅉ", name: "쌍지읒 (ssang-ji-eut)", initial: "/jj/ tensa (como 'zz' en pizza)", final: "No se usa como final", stroke: "Dos ㅈ juntas de izquierda a derecha.", pos: "Solo consonante inicial", words: [{ w: "진짜", r: "jin-jja", m: "Verdadero / En serio" }, { w: "가짜", r: "ga-jja", m: "Falso" }] }
    ]
  },
  {
    id: "vocales-basicas",
    label: "Vocales Simples (10)",
    items: [
      { char: "ㅏ", name: "아 (a)", initial: "/a/ clara", final: "-", stroke: "1. Vertical hacia abajo · 2. Corto a la derecha.", pos: "A la DERECHA de la consonante inicial", words: [{ w: "바닷가", r: "ba-dat-kka", m: "Playa, costa" }, { w: "만나다", r: "man-na-da", m: "Encontrarse" }] },
      { char: "ㅑ", name: "야 (ya)", initial: "/ia/ (ya)", final: "-", stroke: "1. Vertical abajo · 2 y 3. Dos trazos a la derecha.", pos: "A la DERECHA de la consonante inicial", words: [{ w: "달걀", r: "dal-gyal", m: "Huevo" }, { w: "샴푸", r: "syam-pu", m: "Shampoo" }] },
      { char: "ㅓ", name: "어 (eo)", initial: "/eo/ (o abierta)", final: "-", stroke: "1. Corto a la derecha · 2. Vertical largo abajo.", pos: "A la DERECHA de la consonante inicial", words: [{ w: "어머니", r: "eo-meo-ni", m: "Madre" }, { w: "더럽다", r: "deo-reop-tta", m: "Sucio" }] },
      { char: "ㅕ", name: "여 (yeo)", initial: "/ieo/ (yeo)", final: "-", stroke: "1 y 2. Dos cortos a la derecha · 3. Vertical abajo.", pos: "A la DERECHA de la consonante inicial", words: [{ w: "여자", r: "yeo-ja", m: "Mujer" }, { w: "어렵다", r: "eo-ryeop-tta", m: "Difícil" }] },
      { char: "ㅗ", name: "오 (o)", initial: "/o/ cerrada", final: "-", stroke: "1. Vertical corto abajo · 2. Horizontal largo derecha.", pos: "DEBAJO de la consonante inicial", words: [{ w: "포도", r: "po-do", m: "Uva" }, { w: "초콜릿", r: "cho-kol-lit", m: "Chocolate" }] },
      { char: "ㅛ", name: "요 (yo)", initial: "/io/ (yo)", final: "-", stroke: "1 y 2. Dos cortos abajo · 3. Horizontal derecha.", pos: "DEBAJO de la consonante inicial", words: [{ w: "요리사", r: "yo-ri-sa", m: "Cocinero/a" }, { w: "학교", r: "hak-kkyo", m: "Escuela" }] },
      { char: "ㅜ", name: "우 (u)", initial: "/u/ pura", final: "-", stroke: "1. Horizontal largo derecha · 2. Vertical corto abajo.", pos: "DEBAJO de la consonante inicial", words: [{ w: "우주선", r: "u-ju-seon", m: "Nave espacial" }, { w: "축구", r: "chuk-kku", m: "Fútbol" }] },
      { char: "ㅠ", name: "유 (yu)", initial: "/iu/ (yu)", final: "-", stroke: "1. Horizontal derecha · 2 y 3. Dos cortos abajo.", pos: "DEBAJO de la consonante inicial", words: [{ w: "규율", r: "gyu-yul", m: "Disciplina" }, { w: "유리병", r: "yu-ri-byeong", m: "Botella de vidrio" }] },
      { char: "ㅡ", name: "으 (eu)", initial: "/eu/ plana", final: "-", stroke: "Un solo trazo horizontal de izquierda a derecha.", pos: "DEBAJO de la consonante inicial", words: [{ w: "드라마", r: "deu-ra-ma", m: "Drama / Novela" }, { w: "그릇", r: "geu-reut", m: "Recipiente" }] },
      { char: "ㅣ", name: "이 (i)", initial: "/i/ clara", final: "-", stroke: "Un solo trazo vertical de arriba hacia abajo.", pos: "A la DERECHA de la consonante inicial", words: [{ w: "비행기", r: "bi-haeng-gi", m: "Avión" }, { w: "일요일", r: "i-ryo-il", m: "Domingo" }] }
    ]
  },
  {
    id: "vocales-compuestas",
    label: "Vocales Compuestas (11)",
    items: [
      { char: "ㅐ", name: "애 (ae)", initial: "/e/ clara", final: "-", stroke: "1. Baja · 2. Centro derecha · 3. Baja derecha.", pos: "A la DERECHA de la consonante", words: [{ w: "패배", r: "pae-bae", m: "Derrota" }, { w: "냉장고", r: "naeng-jang-go", m: "Refrigerador" }] },
      { char: "ㅔ", name: "에 (e)", initial: "/e/ directa", final: "-", stroke: "1. Corto izq · 2. Baja · 3. Baja derecha.", pos: "A la DERECHA de la consonante", words: [{ w: "데우다", r: "de-u-da", m: "Recalentar" }, { w: "오렌지", r: "o-ren-ji", m: "Naranja" }] },
      { char: "ㅒ", name: "얘 (yae)", initial: "/ie/ (ye)", final: "-", stroke: "1. Baja · 2 y 3. Dos centros · 4. Baja derecha.", pos: "A la DERECHA de la consonante", words: [{ w: "얘기", r: "yae-gi", m: "Cuento / Diálogo" }, { w: "쟤", r: "jyae", m: "Aquel chico/a" }] },
      { char: "ㅖ", name: "예 (ye)", initial: "/ie/ (ye)", final: "-", stroke: "1 y 2. Dos cortos · 3. Baja · 4. Baja derecha.", pos: "A la DERECHA de la consonante", words: [{ w: "세계", r: "se-gye", m: "Mundo" }, { w: "혜성", r: "hye-seong", m: "Cometa" }] },
      { char: "ㅘ", name: "와 (wa)", initial: "/wa/", final: "-", stroke: "ㅗ debajo + ㅏ a la derecha.", pos: "Rodea abajo y derecha", words: [{ w: "도서관", r: "do-seo-gwan", m: "Biblioteca" }, { w: "주황색", r: "ju-hwang-saek", m: "Color naranja" }] },
      { char: "ㅙ", name: "왜 (wae)", initial: "/we/", final: "-", stroke: "ㅗ debajo + ㅐ a la derecha.", pos: "Rodea abajo y derecha", words: [{ w: "폐쇄", r: "pye-swae", m: "Clausura" }, { w: "왜냐하면", r: "wae-nya-ha-myeon", m: "Porque..." }] },
      { char: "ㅚ", name: "외 (oe)", initial: "/we/", final: "-", stroke: "ㅗ debajo + ㅣ a la derecha.", pos: "Rodea abajo y derecha", words: [{ w: "왼손", r: "oen-son", m: "Mano izquierda" }, { w: "최근", r: "choe-geun", m: "Reciente" }] },
      { char: "ㅝ", name: "워 (wo)", initial: "/wo/", final: "-", stroke: "ㅜ debajo + ㅓ a la derecha.", pos: "Rodea abajo y derecha", words: [{ w: "원숭이", r: "won-sung-i", m: "Mono" }, { w: "권하다", r: "gwon-ha-da", m: "Sugerir" }] },
      { char: "ㅞ", name: "웨 (we)", initial: "/we/", final: "-", stroke: "ㅜ debajo + ㅔ a la derecha.", pos: "Rodea abajo y derecha", words: [{ w: "웬만큼", r: "wen-man-keum", m: "Bastante" }, { w: "훼손", r: "hwe-son", m: "Daño" }] },
      { char: "ㅟ", name: "위 (wi)", initial: "/wi/", final: "-", stroke: "ㅜ debajo + ㅣ a la derecha.", pos: "Rodea abajo y derecha", words: [{ w: "취소", r: "chwi-so", m: "Cancelación" }, { w: "다람쥐", r: "da-ram-jwi", m: "Ardilla" }] },
      { char: "ㅢ", name: "의 (ui)", initial: "/ui/", final: "-", stroke: "ㅡ debajo + ㅣ a la derecha.", pos: "Rodea abajo y derecha", words: [{ w: "의자", r: "ui-ja", m: "Silla" }, { w: "희망", r: "hui-mang", m: "Esperanza" }] }
    ]
  }
];

export default function HangulPracticeLab() {
  const [groupIdx, setGroupIdx] = useState(0);
  const [itemIdx, setItemIdx] = useState(0);
  const [practiceMode, setPracticeMode] = useState("char"); // 'char' | 'word0' | 'word1'
  const [showGuide, setShowGuide] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);

  const currentGroup = HANGUL_GROUPS[groupIdx];
  const currentItem = currentGroup.items[itemIdx] || currentGroup.items[0];
  const traceText =
    practiceMode === "word0"
      ? currentItem.words[0]?.w
      : practiceMode === "word1"
      ? currentItem.words[1]?.w
      : currentItem.char;

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, []);

  // Limpiar lienzo al cambiar de carácter o modo
  useEffect(() => {
    clearCanvas();
  }, [groupIdx, itemIdx, practiceMode, clearCanvas]);

  const getCoordinates = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    const ctx = canvas.getContext("2d");
    const { x, y } = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    isDrawingRef.current = true;
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const { x, y } = getCoordinates(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const handleSpeak = (text) => {
    setIsSpeaking(true);
    speakText(text, "ko").finally(() => setIsSpeaking(false));
  };

  return (
    <section className="ac-panel ac-reveal hpl-section" aria-labelledby="hpl-title">
      <div className="ac-panel-head">
        <div>
          <span className="hpl-kicker">✍️ CUADERNO INTERACTIVO DE ESCRITURA HANGUL</span>
          <h2 id="hpl-title">Practica Trazos, Nombre y Pronunciación</h2>
        </div>
        <div className="hpl-head-actions">
          <a
            href={hangulWorkbookPdf}
            target="_blank"
            rel="noopener noreferrer"
            download="Cuadernillo-Hangul-HIKARI.pdf"
            className="hpl-pdf-btn"
            title="Abrir o descargar cuadernillo completo en PDF (42 páginas)"
          >
            <span>📄</span>
            <span>Cuadernillo PDF</span>
          </a>
          <span className="ac-badge">40 Caracteres</span>
        </div>
      </div>

      {/* Pestañas de Grupos (Consonantes Simples, Dobles, Vocales) */}
      <div className="hpl-tabs" role="tablist" aria-label="Categorías del alfabeto Hangul">
        {HANGUL_GROUPS.map((grp, idx) => (
          <button
            key={grp.id}
            type="button"
            role="tab"
            aria-selected={groupIdx === idx}
            className={`hpl-tab-btn ${groupIdx === idx ? "active" : ""}`}
            onClick={() => {
              setGroupIdx(idx);
              setItemIdx(0);
              setPracticeMode("char");
            }}
          >
            {grp.label}
          </button>
        ))}
      </div>

      {/* Selector Rápido de Caracteres */}
      <div className="hpl-chars-strip" aria-label="Selector de carácter">
        {currentGroup.items.map((it, idx) => (
          <button
            key={it.char}
            type="button"
            className={`hpl-char-chip ${itemIdx === idx ? "active" : ""}`}
            onClick={() => {
              setItemIdx(idx);
              setPracticeMode("char");
            }}
          >
            <span lang="ko">{it.char}</span>
          </button>
        ))}
      </div>

      {/* Área Principal: Información Fonética + Pizarrón Interactivo */}
      <div className="hpl-workspace">
        {/* Columna Izquierda: Ficha Pedagógica del Carácter */}
        <div className="hpl-info-card">
          <div className="hpl-info-top">
            <div className="hpl-big-glyph" lang="ko">{currentItem.char}</div>
            <div className="hpl-info-meta">
              <div className="hpl-char-name">{currentItem.name}</div>
              <span className="hpl-pos-tag">{currentItem.pos}</span>
            </div>
            <button
              type="button"
              className={`hpl-speak-btn ${isSpeaking ? "is-playing" : ""}`}
              onClick={() => handleSpeak(currentItem.char)}
              title={`Escuchar ${currentItem.char}`}
              aria-label={`Escuchar pronunciación de ${currentItem.char}`}
            >
              🔊
            </button>
          </div>

          <div className="hpl-rules-grid">
            <div className="hpl-rule-box">
              <span className="hpl-rule-lbl">Sonido Inicial</span>
              <strong>{currentItem.initial}</strong>
            </div>
            {currentItem.final !== "-" && (
              <div className="hpl-rule-box">
                <span className="hpl-rule-lbl">Sonido Final (Batchim)</span>
                <strong>{currentItem.final}</strong>
              </div>
            )}
          </div>

          <div className="hpl-stroke-guide">
            <span className="hpl-rule-lbl">✏️ Orden de Trazos (Izquierda → Derecha · Arriba → Abajo)</span>
            <p>{currentItem.stroke}</p>
          </div>

          <div className="hpl-words-box">
            <span className="hpl-rule-lbl">📖 Palabras de Práctica (Toca para trazar o escuchar)</span>
            <div className="hpl-words-list">
              {currentItem.words.map((wd, i) => (
                <div key={wd.w} className={`hpl-word-row ${practiceMode === `word${i}` ? "is-selected" : ""}`}>
                  <button
                    type="button"
                    className="hpl-word-select-btn"
                    onClick={() => setPracticeMode(`word${i}`)}
                  >
                    <span className="hpl-word-kr" lang="ko">{wd.w}</span>
                    <span className="hpl-word-roman">/{wd.r}/</span>
                    <span className="hpl-word-meaning">{wd.m}</span>
                  </button>
                  <button
                    type="button"
                    className="hpl-word-audio"
                    onClick={() => handleSpeak(wd.w)}
                    title={`Escuchar ${wd.w}`}
                    aria-label={`Escuchar ${wd.w}`}
                  >
                    🔊
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Columna Derecha: Pizarrón de Caligrafía Táctil */}
        <div className="hpl-board-card">
          <div className="hpl-board-toolbar">
            <div className="hpl-mode-pills">
              <button
                type="button"
                className={`hpl-mode-btn ${practiceMode === "char" ? "active" : ""}`}
                onClick={() => setPracticeMode("char")}
              >
                Letra ({currentItem.char})
              </button>
              {currentItem.words.map((wd, i) => (
                <button
                  key={wd.w}
                  type="button"
                  className={`hpl-mode-btn ${practiceMode === `word${i}` ? "active" : ""}`}
                  onClick={() => setPracticeMode(`word${i}`)}
                >
                  {wd.w}
                </button>
              ))}
            </div>

            <div className="hpl-board-actions">
              <button
                type="button"
                className="hpl-tool-btn"
                onClick={() => setShowGuide((g) => !g)}
              >
                {showGuide ? "👁️ Ocultar guía" : "👁️ Ver guía"}
              </button>
              <button
                type="button"
                className="hpl-tool-btn hpl-tool-clear"
                onClick={clearCanvas}
              >
                🧹 Limpiar
              </button>
            </div>
          </div>

          <div className="hpl-canvas-box">
            {/* Guías punteadas de caligrafía */}
            <div className="hpl-grid-lines" aria-hidden="true">
              <div className="hpl-grid-v" />
              <div className="hpl-grid-h" />
            </div>

            {/* Carácter o palabra guía en gris tenue para calcar encima */}
            {showGuide && (
              <div
                className={`hpl-trace-watermark ${practiceMode !== "char" ? "is-word" : ""}`}
                lang="ko"
                aria-hidden="true"
              >
                {traceText}
              </div>
            )}

            <canvas
              ref={canvasRef}
              width={560}
              height={340}
              className="hpl-canvas"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              aria-label={`Área de dibujo para practicar ${traceText}`}
            />
          </div>

          <p className="hpl-board-hint">
            ✍️ Traza con el dedo o mouse encima de la guía respetando el orden de izquierda a derecha y de arriba hacia abajo.
          </p>
        </div>
      </div>
    </section>
  );
}
