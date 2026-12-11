import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  ...(mode === "portfolio"
    ? {
        root: fileURLToPath(new URL("./preview", import.meta.url)),
        publicDir: false,
        build: { outDir: "../dist-preview", emptyOutDir: true },
      }
    : {}),
}));
