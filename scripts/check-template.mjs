#!/usr/bin/env node
// Makes an app from the template the way a person would, and builds it: proves the package installs and works.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const tmp = mkdtempSync(join(tmpdir(), "hexium-"));
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: "inherit" });
try {
  const app = join(tmp, "sample-app");
  run(process.execPath, [fileURLToPath(new URL("new-app.mjs", import.meta.url)), app, "Sample", "--", "--no-audit", "--no-fund"]);
  run("npm", ["ci", "--no-audit", "--no-fund"], app);
  run("npm", ["run", "build"], app);
  run("npm", ["run", "hexium", "changes", "0.0.0"], app);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
