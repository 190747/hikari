import { useEffect, useRef, useState } from "react";

// Pequeño hook para mostrar mensajes temporales en la tienda
export function useToast(duration = 2200) {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  const showToast = (msg) => {
    clearTimeout(timer.current);
    setToast(msg);
    timer.current = setTimeout(() => setToast(null), duration);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  return { toast, showToast };
}

