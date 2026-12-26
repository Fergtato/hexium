#!/usr/bin/env node
// Makes a new app from template/: node scripts/new-app.mjs <folder> "<App name>" [-- npm flags]
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const argv = process.argv.slice(2);
const cut = argv.indexOf("--");
const [folder, given] = cut < 0 ? argv : argv.slice(0, cut);
const flags = cut < 0 ? [] : argv.slice(cut + 1);
if (!folder) {
  console.error('Usage: node scripts/new-app.mjs <folder> "<App name>"');
  process.exit(1);
}
const dir = resolve(folder);
const id = basename(dir).toLowerCase().replace(/[^a-z0-9-]+/g, "-");
const name = given ?? basename(dir);
if (!/^[\p{L}\p{N} .'-]+$/u.test(name)) throw new Error("Use only letters, numbers, spaces, dots, dashes and apostrophes in the name.");
if (existsSync(dir) && readdirSync(dir).some((f) => f !== ".git")) throw new Error(`${dir} isn't empty.`);

cpSync(`${ROOT}template`, dir, { recursive: true, filter: (p) => !/[/\\](node_modules|dist|vendor)$/.test(p) });
for (const f of readdirSync(dir, { recursive: true })) {
  const p = join(dir, f);
  if (f.startsWith(".git/") || !statSync(p).isFile() || /\.png$/.test(f)) continue;
  writeFileSync(p, readFileSync(p, "utf8").replaceAll("app-id", id).replaceAll("App Name", name));
}
mkdirSync(join(dir, "vendor"));
execFileSync(process.execPath, [`${ROOT}scripts/build.mjs`], { stdio: "inherit" });
const tgz = execFileSync("npm", ["pack", "--silent", "--pack-destination", join(dir, "vendor")], { cwd: ROOT, encoding: "utf8" }).trim().split("\n").pop();
const npm = spawnSync("npm", ["install", `./vendor/${tgz}`, ...flags], { cwd: dir, stdio: "inherit" });
if (npm.status !== 0) process.exit(1);
console.log(`\n${name} is ready in ${dir}. Next: cd there and run npm run dev.`);
