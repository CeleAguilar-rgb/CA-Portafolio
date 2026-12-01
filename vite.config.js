import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { imagetools } from "vite-imagetools";

// Imágenes: importar con `?shot` (capturas) o `?portrait` (retrato) y se generan
// AVIF/WebP/JPG en varios anchos como objeto <picture> (ver components/ui/Picture.jsx).
const PRESETS = {
  shot: "w=480;960;1600&format=avif;webp;jpg&quality=72&as=picture",
  portrait: "w=360;720&format=avif;webp;jpg&quality=72&as=picture",
};

export default defineConfig({
  plugins: [
    react(),
    imagetools({
      defaultDirectives: (url) => {
        const preset = Object.keys(PRESETS).find((k) => url.searchParams.has(k));
        return new URLSearchParams(preset ? PRESETS[preset] : "");
      },
    }),
  ],
});
