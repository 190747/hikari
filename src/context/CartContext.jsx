import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { EcosystemService } from "../services/hikariEcosystemService";

// =============================================================================
// HIKARI STORE - Carrito de compras (persistido en localStorage)
// =============================================================================

const CART_KEY = "hikari_cart_v1";
const CartContext = createContext(null);

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);
  const [coupon, setCoupon] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("hikari_applied_coupon")) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    if (coupon) {
      localStorage.setItem("hikari_applied_coupon", JSON.stringify(coupon));
    } else {
      localStorage.removeItem("hikari_applied_coupon");
    }
  }, [coupon]);

  // Aplicar cupón de descuento oficial (gestionado desde Superadmin + cupones base)
  const applyCoupon = (code) => {
    const clean = (code || "").trim().toUpperCase();
    const normalized = clean === "NUEVOHIKARI40" ? "HIKARI40" : clean;
    const activeCoupons = EcosystemService.getCupones().filter((c) => c.activo !== false);
    const match = activeCoupons.find((c) => (c.code || "").toUpperCase() === normalized);
    if (match) {
      const data = {
        code: match.code,
        discountPercent: Number(match.discountPercent) || 10,
        label: match.label || `${match.discountPercent}% OFF`
      };
      setCoupon(data);
      return { success: true, message: `Cupón ${match.code} (${match.discountPercent}% OFF) aplicado exitosamente.` };
    }
    return { success: false, message: "Código no válido o inactivo. Verifica tu cupón de HIKARI o de la Academia." };
  };

  const removeCoupon = () => {
    setCoupon(null);
  };

  // Agrega un producto (respeta el stock disponible)
  const addItem = (prod, cantidad = 1) => {
    setItems((prev) => {
      const existe = prev.find((it) => it.id === prod.id);
      if (existe) {
        return prev.map((it) =>
          it.id === prod.id ? { ...it, cantidad: Math.min(it.cantidad + cantidad, prod.stock) } : it
        );
      }
      const { id, nombre, precio, imagen, categoria, stock } = prod;
      return [...prev, { id, nombre, precio, imagen, categoria, stock, cantidad: Math.min(cantidad, stock) }];
    });
  };

  const updateQty = (id, cantidad) => {
    setItems((prev) =>
      prev
        .map((it) => (it.id === id ? { ...it, cantidad: Math.max(0, Math.min(cantidad, it.stock)) } : it))
        .filter((it) => it.cantidad > 0)
    );
  };

  const removeItem = (id) => setItems((prev) => prev.filter((it) => it.id !== id));
  const clearCart = () => setItems([]);

  const value = useMemo(() => {
    const count = items.reduce((s, it) => s + it.cantidad, 0);
    const subtotal = items.reduce((s, it) => s + it.precio * it.cantidad, 0);
    const discountAmount = coupon ? (subtotal * coupon.discountPercent) / 100 : 0;
    const subtotalConDescuento = Math.max(0, subtotal - discountAmount);

    return {
      items,
      count,
      subtotal,
      coupon,
      discountAmount,
      subtotalConDescuento,
      applyCoupon,
      removeCoupon,
      addItem,
      updateQty,
      removeItem,
      clearCart
    };
  }, [items, coupon]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}

