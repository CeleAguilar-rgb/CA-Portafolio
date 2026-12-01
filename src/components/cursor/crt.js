import { useCallback } from "react";

// Modo monitor ámbar: un filtro de color sobre toda la página (clase .crt en <html>).
export const toggleCrt = () => document.documentElement.classList.toggle("crt");

export function useCrt() {
  return useCallback(() => toggleCrt(), []);
}
