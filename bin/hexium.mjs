#!/usr/bin/env node
/*
 * Run inside an app that uses Hexium:
 *   hexium check                 is there a newer version?
 *   hexium update [version|file] install it, then print what the app has to do
 *   hexium changes <version>     what changed since a version
 *
 * The app keeps its copy as vendor/hexium-<version>.tgz, so it installs and
 * builds without reaching GitHub. Extra npm flags go after "--".
 */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const RELEASES = "https://api.github.com/repos/Fergtato/hexium/releases";

export const parts = (v) => v.replace(/^v/, "").split(".").map(Number);
export const newer = (a, b) => {
  const [x, y] = [parts(a), parts(b)];
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
};
/** The change list's entries after `from`, oldest first: the order to apply them in. */
export function changesSince(text, from) {
  return text
    .split(/^(?=## \d)/m)
    .filter((s) => /^## \d+\.\d+\.\d+/.test(s) && newer(/^## (\d+\.\d+\.\d+)/.exec(s)[1], from))
    .reverse()
    .map((s) => s.trim())
    .join("\n\n");
}

const fail = (m) => {
  console.error(m);
  process.exit(1);
};
const read = (p) => JSON.parse(readFileSync(p, "utf8"));
const installed = (app) => {
  const p = join(app, "node_modules/hexium/package.json");
  if (!existsSync(p)) fail("Hexium isn't installed here. Run this in the app's main folder, after npm install.");
  return read(p).version;
};

async function release(version) {
  const r = await fetch(version ? `${RELEASES}/tags/v${version.replace(/^v/, "")}` : `${RELEASES}/latest`, { headers: { accept: "application/vnd.github+json" } });
  if (r.status === 404) fail(version ? `There's no Hexium ${version}.` : "Hexium has no releases yet.");
  if (!r.ok) fail(`GitHub answered ${r.status}. Try again later.`);
  const j = await r.json();
  const asset = j.assets.find((a) => /^hexium-[\d.]+\.tgz$/.test(a.name));
  if (!asset) fail(`${j.tag_name} has no package attached.`);
  return { version: j.tag_name.slice(1), asset };
}

async function update(app, want, flags) {
  const had = installed(app);
  const dir = join(app, "vendor");
  mkdirSync(dir, { recursive: true });
  const before = readdirSync(dir).filter((f) => /^hexium-.*\.tgz$/.test(f));
  let file;
  if (want?.endsWith(".tgz")) {
    file = join(dir, basename(want));
    if (resolve(want) !== file) copyFileSync(want, file);
  } else {
    const { version, asset } = await release(want);
    if (version === had) return console.log(`Already on Hexium ${had}, the ${want ? "version you asked for" : "latest"}.`);
    const r = await fetch(asset.browser_download_url);
    if (!r.ok) fail(`The download answered ${r.status}. Nothing changed.`);
    const data = Buffer.from(await r.arrayBuffer());
    const sum = `sha256:${createHash("sha256").update(data).digest("hex")}`;
    if (asset.digest && asset.digest !== sum) fail("The download doesn't match GitHub's checksum. Nothing changed.");
    file = join(dir, `hexium-${version}.tgz`);
    writeFileSync(file, data);
  }
  const npm = spawnSync("npm", ["install", `./vendor/${basename(file)}`, ...flags], { cwd: app, stdio: "inherit" });
  if (npm.status !== 0) {
    if (!before.includes(basename(file))) rmSync(file);
    fail("npm couldn't install it, so the app is still on its old version.");
  }
  for (const f of before) if (f !== basename(file)) rmSync(join(dir, f));
  const now = installed(app);
  console.log(`\nHexium ${had} → ${now}\n`);
  const todo = changesSince(readFileSync(join(app, "node_modules/hexium/CHANGELOG.md"), "utf8"), had);
  console.log(todo ? `${todo}\n\nWork through every "In each app" list above, oldest first, then compare the app with node_modules/hexium/GUIDE.md.` : "No newer entries in the change list.");
}

async function main() {
  const argv = process.argv.slice(2);
  const cut = argv.indexOf("--");
  const [cmd, arg] = cut < 0 ? argv : argv.slice(0, cut);
  const app = process.cwd();
  if (cmd === "check") {
    const had = installed(app);
    const { version } = await release();
    console.log(newer(version, had) ? `Hexium ${version} is out; this app has ${had}. Run: npm run hexium update` : `Up to date (Hexium ${had}).`);
  } else if (cmd === "update") await update(app, arg, cut < 0 ? [] : argv.slice(cut + 1));
  else if (cmd === "changes" && /^v?\d+\.\d+\.\d+$/.test(arg ?? "")) console.log(changesSince(readFileSync(new URL("../CHANGELOG.md", import.meta.url), "utf8"), arg) || "Nothing newer.");
  else fail("Usage: hexium check | update [version or .tgz file] | changes <version>");
}
// npm runs this through a link in node_modules/.bin, so compare real paths.
import { realpathSync } from "node:fs";
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) await main();
