import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base "./" faz o build funcionar em qualquer subpasta,
// como euartursilva.github.io/PORTIF-LIO/
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
