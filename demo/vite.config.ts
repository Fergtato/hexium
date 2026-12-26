import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const src = (p: string) => fileURLToPath(new URL(`../src/${p}`, import.meta.url));

// The demo runs from src/, so a change shows at once.
export default defineConfig({
  root: fileURLToPath(new URL(".", import.meta.url)),
  base: "./",
  plugins: [react()],
  resolve: { alias: [{ find: /^hexium$/, replacement: src("index.ts") }, { find: /^hexium\/(.+\.css)$/, replacement: src("$1") }] },
  server: { host: true },
});
