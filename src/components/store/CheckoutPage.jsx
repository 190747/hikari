import { useState, useRef } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { EcosystemService } from "../../services/hikariEcosystemService";
import { STORE_BASE, calcularEnvio, fmtPrice } from "./storeConfig";
import InteractivePaymentCard from "./InteractivePaymentCard";
import tarjetaImg from "../../assets/tarjeta.png";
import { actualizarPerfilUsuario } from "../../services/userService";

export default function CheckoutPage() {
  const { currentUser, userProfile } = useAuth();
  const { items, subtotal, coupon, discountAmount, subtotalConDescuento, clearCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  const orderCompletedRef = useRef(false);

  // Recuperar dirección guardada previamente en la cuenta
  const getInitialSavedAddress = () => {
    if (!currentUser) return null;
    try {
      const stored = localStorage.getItem(`hikari_saved_address_${currentUser.uid}`);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.calle && parsed.ciudad && parsed.cp) return parsed;
      }
    } catch {}

    if (userProfile?.direccion?.calle && userProfile?.direccion?.cp) {
      return userProfile.direccion;
    }

    const userOrders = EcosystemService.getPedidosPorUsuario(currentUser.uid);
    if (userOrders.length > 0 && userOrders[0].direccion?.calle) {
      return userOrders[0].direccion;
    }
    return null;
  };

  const initialSaved = getInitialSavedAddress();
  const [savedAddress, setSavedAddress] = useState(initialSaved);
  const [addressMode, setAddressMode] = useState(initialSaved ? "saved" : "new");
  const [saveForFuture, setSaveForFuture] = useState(true);

  const [form, setForm] = useState({
    nombre: userProfile?.nombre || "",
    correo: userProfile?.correo || currentUser?.email || "",
    telefono: initialSaved?.telefono || "",
    calle: initialSaved?.calle || "",
    ciudad: initialSaved?.ciudad || "",
    estado: initialSaved?.estado || "",
    cp: initialSaved?.cp || "",
    metodoPago: "tarjeta"
  });

  // Estado interactivo de la tarjeta de débito/crédito
  const [cardData, setCardData] = useState({
    number: "",
    name: userProfile?.nombre || "",
    expiry: "",
    cvc: ""
  });
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHikariFlipped, setIsHikariFlipped] = useState(false);

  // Estado del pago con Tarjeta Oficial HIKARI
  const [hikariCardData, setHikariCardData] = useState({
    code: "HKR-9821-4470-8812",
    pin: "4092",
    saldo: 1500.00
  });

  // Estado interactivo de PayPal (simulado)
  const [paypalData, setPaypalData] = useState({
    email: userProfile?.correo || currentUser?.email || "",
    authorizing: false,
    authorized: false
  });

  // Estado interactivo de OXXO Pay (referencia de 14 dígitos + código de barras)
  const generateOxxoRef = () => {
    const digits = Array.from({ length: 14 }, () => Math.floor(Math.random() * 10)).join("");
    return `${digits.slice(0, 4)} ${digits.slice(4, 8)} ${digits.slice(8, 12)} ${digits.slice(12, 14)}`;
  };
  const [oxxoReference, setOxxoReference] = useState(() => generateOxxoRef());
  const [oxxoCopied, setOxxoCopied] = useState(false);

  const handleAuthorizePaypal = () => {
    const cleanEmail = paypalData.email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Por favor ingresa un correo electrónico válido de PayPal.");
      return;
    }
    setError("");
    setPaypalData((prev) => ({ ...prev, authorizing: true }));
    setTimeout(() => {
      setPaypalData((prev) => ({ ...prev, authorizing: false, authorized: true }));
    }, 650);
  };

  const handleCopyOxxoRef = () => {
    const cleanRef = oxxoReference.replace(/\s+/g, "");
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(cleanRef).catch(() => {});
    }
    setOxxoCopied(true);
    setTimeout(() => setOxxoCopied(false), 2000);
  };

  // El pago requiere sesión: al iniciar sesión, App regresa a esta ruta
  if (!currentUser) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }
  if (items.length === 0 && !orderCompletedRef.current) {
    return <Navigate to={`${STORE_BASE}/carrito`} replace />;
  }

  const envio = calcularEnvio(subtotal);
  const total = (subtotalConDescuento ?? subtotal) + envio;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // Detección automática de la franquicia bancaria (Visa, Mastercard, AMEX)
  const detectCardBrand = (num) => {
    const clean = (num || "").replace(/\s/g, "");
    if (/^4/.test(clean)) return "visa";
    if (/^(5[1-5]|2[2-7])/.test(clean)) return "mastercard";
    if (/^3[47]/.test(clean)) return "amex";
    return "generic";
  };

  // Formateo del número de tarjeta de débito
  const handleCardNumberChange = (e) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 16);
    const formatted = val.replace(/(\d{4})/g, "$1 ").trim();
    setCardData((prev) => ({ ...prev, number: formatted }));
  };

  // Formato MM/AA para expiración
  const handleExpiryChange = (e) => {
    let val = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (val.length >= 2) {
      val = val.slice(0, 2) + "/" + val.slice(2);
    }
    setCardData((prev) => ({ ...prev, expiry: val }));
  };

  // Código de seguridad CVC
  const handleCvcChange = (e) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 4);
    setCardData((prev) => ({ ...prev, cvc: val }));
  };

  const handleCardNameChange = (e) => {
    setCardData((prev) => ({ ...prev, name: e.target.value }));
  };

  // Manejador del código de Tarjeta HIKARI (HKR-XXXX-XXXX-XXXX)
  const handleHikariCodeChange = (e) => {
    const raw = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 15);
    let formatted = raw;
    if (raw.length > 3) formatted = raw.slice(0, 3) + "-" + raw.slice(3);
    if (raw.length > 7) formatted = formatted.slice(0, 8) + "-" + formatted.slice(8);
    if (raw.length > 11) formatted = formatted.slice(0, 13) + "-" + formatted.slice(13);
    setHikariCardData((prev) => ({ ...prev, code: formatted }));
  };

  const handleHikariPinChange = (e) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 4);
    setHikariCardData((prev) => ({ ...prev, pin: val }));
  };

  // Métodos de pago oficiales estructurados (sin emojis, con iconos vectoriales limpios)
  const METODOS_PAGO = [
    {
      id: "tarjeta",
      titulo: "Tarjeta de Débito o Crédito",
      desc: "Visa, Mastercard, American Express",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" />
        </svg>
      )
    },
    {
      id: "tarjeta_hikari",
      titulo: "Tarjeta Oficial HIKARI",
      desc: "Saldo precargado, Gift Card o Recompensa",
      isHikari: true,
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="5" width="20" height="14" rx="3" />
          <path d="M7 15h2" />
          <path d="M15 15h2" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )
    },
    {
      id: "paypal",
      titulo: "PayPal",
      desc: "Transacción rápida y protegida",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 3.72a.79.79 0 0 1 .78-.66h6.721c2.222 0 3.974.49 5.094 1.417 1.134.938 1.637 2.298 1.455 3.935-.373 3.355-2.617 5.253-6.49 5.253H9.49l-1.42 6.848a.952.952 0 0 1-.994.824z" />
        </svg>
      )
    },
    {
      id: "oxxo",
      titulo: "OXXO Pay",
      desc: "Pago en efectivo en tiendas de conveniencia",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      )
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Determinar y validar la dirección de entrega según el modo seleccionado
    let finalDireccion;
    if (addressMode === "saved" && savedAddress) {
      finalDireccion = {
        telefono: savedAddress.telefono || form.telefono,
        calle: savedAddress.calle,
        ciudad: savedAddress.ciudad,
        estado: savedAddress.estado,
        cp: savedAddress.cp
      };
    } else {
      if (!form.calle.trim()) {
        setError("Por favor ingresa la calle y número para la entrega.");
        return;
      }
      if (!form.ciudad.trim() || !form.estado.trim()) {
        setError("Por favor completa la ciudad y el estado de entrega.");
        return;
      }
      if (!/^\d{5}$/.test(form.cp)) {
        setError("El código postal debe tener exactamente 5 dígitos numéricos.");
        return;
      }

      finalDireccion = {
        telefono: form.telefono,
        calle: form.calle,
        ciudad: form.ciudad,
        estado: form.estado,
        cp: form.cp
      };

      // Si el usuario marcó guardar esta dirección para futuras compras
      if (saveForFuture) {
        try {
          localStorage.setItem(`hikari_saved_address_${currentUser.uid}`, JSON.stringify(finalDireccion));
          setSavedAddress(finalDireccion);
          actualizarPerfilUsuario(currentUser.uid, { direccion: finalDireccion }).catch(() => {});
        } catch (err) {
          console.warn("No se pudo guardar la dirección en la cuenta:", err);
        }
      }
    }

    // Validación de tarjeta de débito/crédito
    if (form.metodoPago === "tarjeta") {
      const cleanNum = cardData.number.replace(/\s/g, "");
      if (cleanNum.length < 15) {
        setError("Por favor ingresa un número de tarjeta válido (15 o 16 dígitos).");
        return;
      }
      if (!cardData.name.trim()) {
        setError("Por favor ingresa el nombre del titular de la tarjeta.");
        return;
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardData.expiry)) {
        setError("Ingresa una fecha de expiración válida en formato MM/AA.");
        return;
      }
      if (cardData.cvc.length < 3) {
        setError("Ingresa el código CVC de seguridad (3 o 4 dígitos).");
        return;
      }
    }

    // Validación de Tarjeta Oficial HIKARI
    if (form.metodoPago === "tarjeta_hikari") {
      if (!hikariCardData.code.trim() || hikariCardData.code.length < 8) {
        setError("Por favor ingresa un código de Tarjeta HIKARI válido.");
        return;
      }
      if (hikariCardData.pin.length !== 4) {
        setError("Por favor ingresa el PIN de 4 dígitos de tu Tarjeta HIKARI.");
        return;
      }
      if (hikariCardData.saldo < total) {
        setError("El saldo de tu Tarjeta HIKARI es insuficiente para completar esta orden.");
        return;
      }
    }

    // Validación de PayPal
    if (form.metodoPago === "paypal") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(paypalData.email.trim())) {
        setError("Por favor ingresa un correo electrónico válido de PayPal.");
        return;
      }
      if (!paypalData.authorized) {
        setError("Por favor haz clic en 'Conectar y autorizar PayPal' antes de finalizar tu compra.");
        return;
      }
    }

    setEnviando(true);
    try {
      let metodoPagoLabel = form.metodoPago;
      if (form.metodoPago === "tarjeta") {
        metodoPagoLabel = `Tarjeta Débito/Crédito ${detectCardBrand(cardData.number).toUpperCase()} (•••• ${cardData.number.slice(-4)})`;
      } else if (form.metodoPago === "tarjeta_hikari") {
        metodoPagoLabel = `Tarjeta Oficial HIKARI (${hikariCardData.code})`;
      } else if (form.metodoPago === "paypal") {
        metodoPagoLabel = `PayPal (${paypalData.email.trim()})`;
      } else if (form.metodoPago === "oxxo") {
        metodoPagoLabel = `OXXO Pay (Ref. ${oxxoReference})`;
      }

      const pedido = EcosystemService.crearPedido({
        items,
        uid: currentUser.uid,
        cliente: form.nombre,
        correo: form.correo,
        metodoPago: metodoPagoLabel,
        envioCosto: envio,
        direccion: finalDireccion
      });
      orderCompletedRef.current = true;
      navigate(`${STORE_BASE}/pedido/${pedido.id}`, { replace: true, state: { pedido } });
      clearCart();
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  return (
    <section className="st-section">
      <Link to={`${STORE_BASE}/carrito`} className="st-back">← Volver al carrito</Link>
      <h1 className="st-title">Finalizar compra <small>お会計</small></h1>

      <form className="st-cart-layout" onSubmit={handleSubmit}>
        <div className="st-form">
          <fieldset>
            <legend>Datos de contacto</legend>
            <label>Nombre completo<input className="st-input" required value={form.nombre} onChange={set("nombre")} /></label>
            <div className="st-form-row">
              <label>Correo<input className="st-input" type="email" required value={form.correo} onChange={set("correo")} /></label>
              <label>Teléfono<input className="st-input" type="tel" required value={form.telefono} onChange={set("telefono")} /></label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Dirección de entrega</legend>

            {/* SELECCIÓN DE DIRECCIÓN: GUARDADA DE LA CUENTA O AGREGAR OTRA */}
            {savedAddress && (
              <div className="st-address-mode-selector">
                <label className={`st-address-card ${addressMode === "saved" ? "is-selected" : ""}`}>
                  <input
                    type="radio"
                    name="addressMode"
                    value="saved"
                    checked={addressMode === "saved"}
                    onChange={() => setAddressMode("saved")}
                  />
                  <div className="st-address-card-header">
                    <div className="st-address-pin-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <span className="st-address-badge">DIRECCIÓN GUARDADA DE TU CUENTA</span>
                    <span className="st-pay-radio-indicator" aria-hidden="true" />
                  </div>

                  <div className="st-address-details">
                    <strong className="st-address-street">{savedAddress.calle}</strong>
                    <span className="st-address-city">
                      {savedAddress.ciudad}, {savedAddress.estado} · C.P. {savedAddress.cp}
                    </span>
                    {savedAddress.telefono && (
                      <span className="st-address-tel">Teléfono de contacto: {savedAddress.telefono}</span>
                    )}
                  </div>
                </label>

                <div className="st-address-alternate-actions">
                  {addressMode === "saved" ? (
                    <button
                      type="button"
                      className="st-btn-use-other-address"
                      onClick={() => setAddressMode("new")}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                      + Agregar / Usar otra dirección de entrega
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="st-btn-use-other-address is-back"
                      onClick={() => setAddressMode("saved")}
                    >
                      ← Volver a mi dirección guardada
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* FORMULARIO PARA NUEVA DIRECCIÓN (Si no hay guardada o si eligió 'new') */}
            {(!savedAddress || addressMode === "new") && (
              <div className="st-new-address-box">
                {savedAddress && (
                  <div className="st-new-address-notice">
                    <span>Ingresa los datos del nuevo domicilio para este pedido:</span>
                  </div>
                )}

                <label>
                  Calle y número
                  <input
                    className="st-input"
                    required
                    placeholder="Ej. Av. Paseo de la Reforma 450, Int. 302"
                    value={form.calle}
                    onChange={set("calle")}
                  />
                </label>

                <div className="st-form-row">
                  <label>
                    Ciudad
                    <input
                      className="st-input"
                      required
                      placeholder="Ej. Cuauhtémoc, CDMX"
                      value={form.ciudad}
                      onChange={set("ciudad")}
                    />
                  </label>
                  <label>
                    Estado
                    <input
                      className="st-input"
                      required
                      placeholder="Ej. Ciudad de México"
                      value={form.estado}
                      onChange={set("estado")}
                    />
                  </label>
                  <label>
                    Código Postal
                    <input
                      className="st-input"
                      required
                      inputMode="numeric"
                      maxLength={5}
                      placeholder="06600"
                      value={form.cp}
                      onChange={set("cp")}
                    />
                  </label>
                </div>

                <label className="st-save-address-checkbox">
                  <input
                    type="checkbox"
                    checked={saveForFuture}
                    onChange={(e) => setSaveForFuture(e.target.checked)}
                  />
                  <span>Guardar esta dirección en mi cuenta para futuras compras</span>
                </label>
              </div>
            )}
          </fieldset>

          <fieldset>
            <legend>Método de pago</legend>
            
            {/* SELECTOR DE MÉTODOS DE PAGO: BOTONES GRANDES & FORMALES SIN EMOJIS */}
            <div className="st-pay-options">
              {METODOS_PAGO.map((m) => {
                const isActive = form.metodoPago === m.id;
                return (
                  <label key={m.id} className={`st-pay ${isActive ? "is-active" : ""}`}>
                    <input
                      type="radio"
                      name="pago"
                      value={m.id}
                      checked={isActive}
                      onChange={set("metodoPago")}
                    />
                    <div className={`st-pay-icon-box ${m.isHikari ? "hikari-card-icon" : ""}`}>
                      {m.icon}
                    </div>
                    <div className="st-pay-info">
                      <span className="st-pay-title">{m.titulo}</span>
                      <span className="st-pay-desc">{m.desc}</span>
                    </div>
                    <span className="st-pay-radio-indicator" aria-hidden="true" />
                  </label>
                );
              })}
            </div>

            {/* SECCIÓN 1: PAGO CON TARJETA DE DÉBITO/CRÉDITO INTERACTIVA 3D */}
            {form.metodoPago === "tarjeta" && (
              <div className="hik-payment-panel">
                <InteractivePaymentCard
                  cardNumber={cardData.number}
                  cardName={cardData.name}
                  cardExpiry={cardData.expiry}
                  cardCvc={cardData.cvc}
                  isFlipped={isFlipped}
                  cardBrand={detectCardBrand(cardData.number)}
                />

                <div className="hik-card-fields">
                  <div className="hik-field-group">
                    <label>Nombre del Titular</label>
                    <div className="hik-input-with-icon">
                      <span className="hik-input-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      </span>
                      <input
                        className="st-input"
                        type="text"
                        required
                        placeholder="Como figura en el plástico"
                        value={cardData.name}
                        onChange={handleCardNameChange}
                        onFocus={() => setIsFlipped(false)}
                      />
                    </div>
                  </div>

                  <div className="hik-field-group">
                    <label>Número de Tarjeta</label>
                    <div className="hik-input-with-icon">
                      <span className="hik-input-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="2" y="5" width="20" height="14" rx="2" />
                          <line x1="2" y1="10" x2="22" y2="10" />
                        </svg>
                      </span>
                      <input
                        className="st-input"
                        type="text"
                        inputMode="numeric"
                        required
                        placeholder="4242 •••• •••• 4242"
                        value={cardData.number}
                        onChange={handleCardNumberChange}
                        onFocus={() => setIsFlipped(false)}
                      />
                      <span className="hik-input-badge">
                        {detectCardBrand(cardData.number).toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <div className="hik-card-fields-row">
                    <div className="hik-field-group">
                      <label>Fecha de Expiración</label>
                      <div className="hik-input-with-icon">
                        <span className="hik-input-icon">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                          </svg>
                        </span>
                        <input
                          className="st-input"
                          type="text"
                          inputMode="numeric"
                          required
                          placeholder="MM / AA"
                          value={cardData.expiry}
                          onChange={handleExpiryChange}
                          onFocus={() => setIsFlipped(false)}
                        />
                      </div>
                    </div>

                    <div className="hik-field-group">
                      <label>CVC / CVV</label>
                      <div className="hik-input-with-icon">
                        <span className="hik-input-icon">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                          </svg>
                        </span>
                        <input
                          className="st-input"
                          type="password"
                          inputMode="numeric"
                          required
                          maxLength={4}
                          placeholder="123"
                          value={cardData.cvc}
                          onChange={handleCvcChange}
                          onFocus={() => setIsFlipped(true)}
                          onBlur={() => setIsFlipped(false)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="hik-card-secure-notice">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                    <span>Transacción protegida con cifrado bancario TLS de 256 bits.</span>
                  </div>
                </div>
              </div>
            )}

            {/* SECCIÓN 2: PAGO CON TARJETA OFICIAL HIKARI (GIFT CARD INTERACTIVA 3D) */}
            {form.metodoPago === "tarjeta_hikari" && (
              <div className="hik-giftcard-panel">
                <div className="hik-giftcard-preview-box">
                  <InteractivePaymentCard
                    variant="hikari"
                    cardNumber={hikariCardData.code}
                    cardName="ACTIVA Y VERIFICADA"
                    cardExpiry={fmtPrice(hikariCardData.saldo)}
                    cardCvc={hikariCardData.pin}
                    isFlipped={isHikariFlipped}
                  />
                  <div className="hik-giftcard-status-badge" style={{ marginTop: "0.9rem" }}>
                    <span>ESTADO: ACTIVA Y VERIFICADA</span>
                    <span>SALDO DISPONIBLE: {fmtPrice(hikariCardData.saldo)}</span>
                  </div>
                </div>

                <div className="hik-card-fields">
                  <div className="hik-field-group">
                    <label>Código de Tarjeta HIKARI</label>
                    <div className="hik-input-with-icon">
                      <span className="hik-input-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="2" y="5" width="20" height="14" rx="2" />
                          <line x1="2" y1="10" x2="22" y2="10" />
                        </svg>
                      </span>
                      <input
                        className="st-input"
                        type="text"
                        required
                        placeholder="HKR-XXXX-XXXX-XXXX"
                        value={hikariCardData.code}
                        onChange={handleHikariCodeChange}
                        onFocus={() => setIsHikariFlipped(false)}
                      />
                    </div>
                  </div>

                  <div className="hik-field-group">
                    <label>PIN de Seguridad (4 dígitos)</label>
                    <div className="hik-input-with-icon">
                      <span className="hik-input-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                      </span>
                      <input
                        className="st-input"
                        type="password"
                        inputMode="numeric"
                        required
                        maxLength={4}
                        placeholder="••••"
                        value={hikariCardData.pin}
                        onChange={handleHikariPinChange}
                        onFocus={() => setIsHikariFlipped(true)}
                        onBlur={() => setIsHikariFlipped(false)}
                      />
                    </div>
                  </div>

                  {/* Resumen contable de la Tarjeta HIKARI */}
                  <div className="hik-giftcard-balance-summary">
                    <div className="hik-balance-row">
                      <span>Saldo actual en tarjeta:</span>
                      <strong>{fmtPrice(hikariCardData.saldo)}</strong>
                    </div>
                    <div className="hik-balance-row">
                      <span>Total de la orden a debitar:</span>
                      <strong style={{ color: "#b3141b" }}>- {fmtPrice(total)}</strong>
                    </div>
                    <div className="hik-balance-row is-total">
                      <span>Saldo restante tras la compra:</span>
                      <strong>
                        {fmtPrice(Math.max(0, hikariCardData.saldo - total))}
                      </strong>
                    </div>
                    {hikariCardData.saldo >= total ? (
                      <span className="hik-balance-tag-ok">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Saldo verificado: cubre el 100% de esta compra.
                      </span>
                    ) : (
                      <span style={{ fontSize: "0.75rem", color: "#b3141b", fontWeight: 700 }}>
                        Saldo insuficiente en tu Tarjeta HIKARI para cubrir esta orden.
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* PANEL INTERACTIVO DE PAYPAL */}
            {form.metodoPago === "paypal" && (
              <div className="hik-alt-payment-panel is-paypal">
                <div className="hik-alt-header">
                  <div className="hik-alt-brand">
                    <span className="hik-paypal-badge">PayPal</span>
                    <div>
                      <strong>Pago rápido y protegido con PayPal</strong>
                      <span>Autoriza el cargo sin compartir tus datos bancarios</span>
                    </div>
                  </div>
                  <span className="hik-alt-amount">{fmtPrice(total)}</span>
                </div>

                {!paypalData.authorized ? (
                  <div className="hik-paypal-body">
                    <div className="hik-field-group">
                      <label htmlFor="hik-paypal-email">Correo de tu cuenta PayPal</label>
                      <div className="hik-input-with-icon">
                        <span className="hik-input-icon">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                          </svg>
                        </span>
                        <input
                          id="hik-paypal-email"
                          type="email"
                          className="st-input"
                          placeholder="tu-correo@ejemplo.com"
                          value={paypalData.email}
                          onChange={(e) => setPaypalData((prev) => ({ ...prev, email: e.target.value }))}
                        />
                      </div>
                    </div>

                    <div className="hik-paypal-actions">
                      <button
                        type="button"
                        className="hik-paypal-connect-btn"
                        onClick={handleAuthorizePaypal}
                        disabled={paypalData.authorizing}
                      >
                        {paypalData.authorizing ? "Conectando con PayPal..." : "Conectar y autorizar PayPal"}
                      </button>
                      <span className="hik-card-secure-notice">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                        Protección al Comprador de PayPal activa
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="hik-paypal-authorized-card">
                    <div className="hik-paypal-auth-top">
                      <div className="hik-paypal-auth-status">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <div>
                          <strong>Cuenta PayPal autorizada</strong>
                          <span>{paypalData.email.trim()}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="hik-link-btn"
                        onClick={() => setPaypalData((prev) => ({ ...prev, authorized: false }))}
                      >
                        Cambiar cuenta
                      </button>
                    </div>
                    <div className="hik-giftcard-balance-summary" style={{ marginTop: 0 }}>
                      <div className="hik-balance-row">
                        <span>Método de respaldo:</span>
                        <strong>Saldo PayPal / Tarjeta vinculada</strong>
                      </div>
                      <div className="hik-balance-row is-total">
                        <span>Monto autorizado a pagar:</span>
                        <strong>{fmtPrice(total)}</strong>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* PANEL INTERACTIVO DE OXXO PAY */}
            {form.metodoPago === "oxxo" && (
              <div className="hik-alt-payment-panel is-oxxo">
                <div className="hik-alt-header">
                  <div className="hik-alt-brand">
                    <span className="hik-oxxo-badge">OXXO PAY</span>
                    <div>
                      <strong>Ficha de pago en efectivo</strong>
                      <span>Válida en más de 20,000 tiendas OXXO en México</span>
                    </div>
                  </div>
                  <span className="hik-oxxo-validity">Vigencia: 48 horas</span>
                </div>

                <div className="hik-oxxo-voucher">
                  <div className="hik-oxxo-amount-box">
                    <span>MONTO EXACTO A PAGAR</span>
                    <strong>{fmtPrice(total)}</strong>
                    <small>Referencia generada para tu pedido HIKARI</small>
                  </div>

                  <div className="hik-oxxo-ref-box">
                    <span className="hik-oxxo-ref-label">REFERENCIA NUMÉRICA (14 DÍGITOS)</span>
                    <div className="hik-oxxo-ref-row">
                      <code className="hik-oxxo-ref-code">{oxxoReference}</code>
                      <div className="hik-oxxo-ref-actions">
                        <button type="button" className="hik-oxxo-copy-btn" onClick={handleCopyOxxoRef}>
                          {oxxoCopied ? "Copiada" : "Copiar"}
                        </button>
                        <button
                          type="button"
                          className="hik-link-btn"
                          onClick={() => {
                            setOxxoReference(generateOxxoRef());
                            setOxxoCopied(false);
                          }}
                        >
                          Nueva ref.
                        </button>
                      </div>
                    </div>

                    {/* Código de barras SVG generado a partir de la referencia */}
                    <div className="hik-oxxo-barcode" aria-hidden="true">
                      <svg viewBox="0 0 260 44" preserveAspectRatio="none">
                        {oxxoReference.replace(/\s+/g, "").split("").map((digit, idx) => {
                          const num = parseInt(digit, 10) || 0;
                          const x = 6 + idx * 18;
                          const w1 = (num % 3) + 1.5;
                          const w2 = ((num + 1) % 3) + 1;
                          return (
                            <g key={idx} fill="#0f172a">
                              <rect x={x} y="2" width={w1} height="38" />
                              <rect x={x + w1 + 2.5} y="2" width={w2} height="38" />
                              <rect x={x + w1 + w2 + 5} y="2" width={1.5} height="38" />
                            </g>
                          );
                        })}
                      </svg>
                    </div>
                  </div>
                </div>

                <ol className="hik-oxxo-steps">
                  <li>Acude a cualquier tienda <strong>OXXO</strong> antes de que pasen 48 horas.</li>
                  <li>Indica al cajero que realizarás un pago de <strong>OXXO Pay</strong> y dicta la referencia de 14 dígitos.</li>
                  <li>Al confirmar tu pedido aquí, recibirás tu ticket digital con el resumen y folio de seguimiento.</li>
                </ol>
              </div>
            )}

            <p className="st-hint" style={{ marginTop: "1.2rem" }}>
              Modo demostración: el pago es simulado para la experiencia de compra HIKARI, no se realiza ningún cargo a cuentas reales.
            </p>
          </fieldset>

          {error && <p className="st-error">{error}</p>}
        </div>

        <aside className="st-summary">
          <h3>Tu pedido</h3>
          <ul className="st-summary-items">
            {items.map((it) => (
              <li key={it.id}>
                <span>{it.nombre} <small>×{it.cantidad}</small></span>
                <span>{fmtPrice(it.precio * it.cantidad)}</span>
              </li>
            ))}
          </ul>
          <div className="st-summary-row"><span>Subtotal</span><span>{fmtPrice(subtotal)}</span></div>
          {coupon && discountAmount > 0 && (
            <div className="st-summary-row" style={{ color: "#16a34a", fontWeight: "700" }}>
              <span>Descuento ({coupon.code} -{coupon.discountPercent}%)</span>
              <span>-{fmtPrice(discountAmount)}</span>
            </div>
          )}
          <div className="st-summary-row"><span>Envío</span><span>{envio === 0 ? "Gratis" : fmtPrice(envio)}</span></div>
          <div className="st-summary-row st-summary-total"><span>Total</span><span>{fmtPrice(total)}</span></div>
          <button type="submit" className="st-btn st-btn-red st-btn-block" disabled={enviando}>
            {enviando ? "Procesando..." : `Pagar ${fmtPrice(total)}`}
          </button>
        </aside>
      </form>
    </section>
  );
}
