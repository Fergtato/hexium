import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { changesSince, newer } from "../bin/hexium.mjs";

// The guide and change list are what apps follow, so they can't fall behind the code.

const read = (f: string) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");

test("the newest change list entry is this version", () => {
  const top = /^## (\d+\.\d+\.\d+)/m.exec(read("CHANGELOG.md"))?.[1];
  assert.equal(top, JSON.parse(read("package.json")).version);
});

test("every entry says what apps have to do", () => {
  for (const s of read("CHANGELOG.md").split(/^(?=## \d)/m).slice(1)) assert.match(s, /^### In each app$/m, s.split("\n")[0]);
});

test("the guide covers every component", () => {
  const guide = read("GUIDE.md");
  const names = ["controls", "data", "layout", "overlay", "charts", "OverflowMenu", "InlineRename", "DateInput", "Settings", "PhoneBar"].flatMap((f) => [...read(`src/components/${f}.tsx`).matchAll(/^export function ([A-Z]\w+)/gm)].map((m) => m[1]));
  assert.ok(names.length > 25);
  assert.deepEqual(names.filter((n) => !guide.includes(`\`${n}\``)), []);
});

test("changes since a version come oldest first", () => {
  const log = "# Changes\n\n## 1.10.0\nc\n\n## 1.9.0\nb\n\n## 1.0.0\na\n";
  assert.equal(changesSince(log, "1.0.0"), "## 1.9.0\nb\n\n## 1.10.0\nc");
  assert.equal(changesSince(log, "1.10.0"), "");
  assert.ok(newer("1.10.0", "1.9.9") && !newer("1.0.0", "1.0.0"));
});
