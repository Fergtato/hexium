#!/usr/bin/env node
// src/ → dist/: JavaScript with types, stylesheets copied as they are.
import { execFileSync } from "node:child_process";
import { copyFileSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
rmSync(`${ROOT}dist`, { recursive: true, force: true });
execFileSync(process.execPath, [`${ROOT}node_modules/typescript/bin/tsc`, "-p", ROOT], { stdio: "inherit" });
for (const f of readdirSync(`${ROOT}src`).filter((f) => f.endsWith(".css"))) copyFileSync(`${ROOT}src/${f}`, `${ROOT}dist/${f}`);
// Full file names in imports, so Node can load the output as well as bundlers.
for (const f of readdirSync(`${ROOT}dist`, { recursive: true }).filter((f) => /\.(js|d\.ts)$/.test(f))) {
  const p = `${ROOT}dist/${f}`;
  writeFileSync(p, readFileSync(p, "utf8").replace(/((?:from|import)\s*\(?\s*")(\.{1,2}\/[^"]+)"/g, (m, a, b) => (/\.(js|json)$/.test(b) ? m : `${a}${b}.js"`)));
}
