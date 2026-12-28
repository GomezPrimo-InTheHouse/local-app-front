// src/hooks/usePreferenciaBool.jsx
// Preferencia de vista (sí/no) que se recuerda en este navegador. Ej: ocultar montos.
import { useCallback, useState } from "react";

const usePreferenciaBool = (clave, inicial = false) => {
  const [valor, setValor] = useState(() => {
    try {
      const v = localStorage.getItem(clave);
      return v === null ? inicial : v === "1";
    } catch {
      return inicial;
    }
  });
  const toggle = useCallback(() => {
    setValor((prev) => {
      const nuevo = !prev;
      try { localStorage.setItem(clave, nuevo ? "1" : "0"); } catch { /* sin almacenamiento */ }
      return nuevo;
    });
  }, [clave]);
  return [valor, toggle];
};

export default usePreferenciaBool;
