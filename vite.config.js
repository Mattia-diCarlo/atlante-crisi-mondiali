import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// IMPORTANTE PER GITHUB PAGES:
// Se cambi nome al repository, cambia anche questa riga.
// Esempio: repository "mio-sito" => base: "/mio-sito/"
export default defineConfig({
  plugins: [react()],
  base: "/atlante-crisi-mondiali/",
});
