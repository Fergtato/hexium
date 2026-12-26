import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

// Every theme keeps text readable: 4.5:1 for text, 3:1 for control edges and the accent.

const DIR = new URL("../src/themes/", import.meta.url);
const lum = (h: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
for (const f of readdirSync(DIR))
  test(f, () => {
    const c = JSON.parse(readFileSync(new URL(f, DIR), "utf8")).colors as Record<string, string>;
    for (const ink of ["ink-100", "ink-200", "ink-300"])
      for (const bg of ["bg-000", "bg-100", "bg-200", "bg-300"]) assert.ok(ratio(c[ink], c[bg]) >= 4.5, `${ink} on ${bg}: ${ratio(c[ink], c[bg]).toFixed(2)}`);
    for (const x of ["line-300", "accent"])
      for (const bg of ["bg-100", "bg-200", "bg-300"]) assert.ok(ratio(c[x], c[bg]) >= 3, `${x} on ${bg}: ${ratio(c[x], c[bg]).toFixed(2)}`);
  });
