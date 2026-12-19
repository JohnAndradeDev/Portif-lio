import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // "./" deixa o build funcionar em qualquer lugar (Netlify, Render, GitHub Pages em subpasta...)
  base: "./",
});
