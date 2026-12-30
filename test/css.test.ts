import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

// Rules every stylesheet has to keep.

const SRC = new URL("../src/", import.meta.url);
const files = readdirSync(SRC).filter((f) => f.endsWith(".css"));
const read = (f: string) => readFileSync(new URL(f, SRC), "utf8");
const css = () => read("phone.css");

test("phone tokens match the iOS scale", () => {
  const text = css();
  const block = text.slice(text.indexOf("@media (max-width: 639px)"));
  assert.ok(block.length > 0, "a phone media block");
  for (const [k, v] of [
    ["--text-body", "400 17px/22px"],
    ["--text-body-sm", "400 16px/21px"],
    ["--text-heading", "500 19px/24px"],
    ["--text-page-title", "600 34px/40px"],
    ["--text-label", "500 13px/17px"],
    ["--text-data", "400 15px/20px"],
    ["--control-h", "44px"],
    ["--control-h-sm", "40px"],
  ])
    assert.match(block, new RegExp(`${k}:\\s*${v.replace("/", "\\/")}`), k);
});

test("touch basics", () => {
  const text = css();
  assert.match(text, /touch-action:\s*manipulation/);
  assert.match(text, /-webkit-tap-highlight-color:\s*transparent/);
  assert.match(text, /@media \(hover: none\)[\s\S]*font-size:\s*max\(16px/, "fields at 16px or more on touch");
  assert.match(text, /-apple-system-body/, "follows the iPhone's text size");
});

// A 44pt hit area is an absolutely placed ::before, so its control needs a
// positioned box. Setting `position: relative` with any specificity would
// beat controls that are themselves absolutely placed (the sidebar button,
// card buttons over a cover), so those rules must be zero-specificity :where().
test("hit areas never override a control's own position", () => {
  const bad: string[] = [];
  for (const f of files) {
    const text = read(f);
    // Every class that gets a hit area…
    const owners = new Set<string>();
    for (const m of text.matchAll(/([^{}]+)\{[^}]*top:\s*min\(0px,\s*calc\(\(100% - 44px\)/g))
      for (const sel of m[1].split(",")) owners.add(sel.trim().replace(/::before$/, ""));
    if (!owners.size) continue;
    // …must not get `position: relative` from a rule with specificity.
    for (const m of text.matchAll(/([^{}]+)\{\s*position:\s*relative;\s*\}/g))
      for (const sel of m[1].split(",").map((s) => s.trim()))
        if (owners.has(sel) && !sel.startsWith(":where(")) bad.push(`${f}: ${sel}`);
  }
  assert.deepEqual(bad, []);
});

test("a shared sheet is lifted above the keyboard once, by its scrim", () => {
  const css = read("phone.css");
  assert.match(css, /\.cx-sheet-scrim\s*\{[^}]*inset:\s*0 0 var\(--kb\) 0/);
  // The panel sits inside that scrim, so it must not add --kb again.
  const panel = [...css.matchAll(/([^{}]+)\{([^}]*)\}/g)].filter(([, sel]) => /\.cx-pop\.cx-pop--sheet\b/.test(sel)).map(([, , body]) => body).join(";");
  const last = [...panel.matchAll(/(?:^|[;\s])bottom:\s*([^;]+)/g)].pop()?.[1].trim();
  assert.notEqual(last, "var(--kb)");
});

test("pressing a filled button keeps its own colours", () => {
  const css = read("phone.css");
  const rule = css.match(/([^{}]*\.cx-btn[^{}]*:active[^{}]*)\{[^}]*--fill-active/);
  assert.ok(rule, "a touch press rule for buttons");
  for (const sel of rule[1].split(",").filter((s) => s.includes(".cx-btn")))
    assert.match(sel, /cx-btn--ghost|:not\(\.cx-btn--primary\)/, sel.trim());
});


// Touch screens have no hover: a control that only appears on hover can't be
// reached on a phone. Reveals belong inside @media (hover: hover), with the
// touch state (visible at rest) in @media (hover: none).

/**
 * Declarations that show or hide something: display, visibility,
 * pointer-events, or opacity 0 or 1 (a dim to 0.5 is an effect, not a reveal).
 */
const SHOWS = /(^|[;{\s])(display|visibility|pointer-events)\s*:|(^|[;{\s])opacity\s*:\s*(0|1|0?\.9\d*|1\.0+)\s*(!important)?\s*(;|$)/;

/**
 * A :hover that changes something else: a descendant or sibling of the
 * hovered element. An element's own hover state can't hide it from touch.
 */
const revealsOther = (sel: string) => /:hover[^\s>+~]*\s*[\s>+~]\s*[^\s]/.test(sel.trim());

/** Selectors of :hover rules that show or hide something, outside @media (hover: hover). */
function hoverReveals(css: string): string[] {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const out: string[] = [];
  const stack: string[] = [];
  let buf = "";
  for (const ch of text) {
    if (ch === "{") {
      stack.push(buf.trim());
      buf = "";
    } else if (ch === "}") {
      const head = stack.pop() ?? "";
      const body = buf;
      buf = "";
      if (head.startsWith("@")) continue;
      const inHoverMedia = stack.some((h) => h.startsWith("@media") && /hover:\s*hover/.test(h));
      if (inHoverMedia || !SHOWS.test(body)) continue;
      for (const sel of head.split(",")) if (sel.includes(":hover") && revealsOther(sel)) out.push(sel.trim());
    } else {
      buf += ch;
      // A statement at block level (an @import) ends at ";".
      if (ch === ";" && (stack.length === 0 || stack[stack.length - 1].startsWith("@"))) buf = "";
    }
  }
  return out;
}

test("no control is reachable only by hover", () => {
  assert.deepEqual(hoverReveals(".row:hover .x { opacity: 1 } .b:hover { opacity: 1 }"), [".row:hover .x"]);
  assert.deepEqual(files.flatMap((f) => hoverReveals(read(f)).map((sel) => `${f}: ${sel}`)), []);
});

// A theme only changes tokens, so a fixed colour in a stylesheet would ignore it.
test("colours come from tokens", () => {
  const bad: string[] = [];
  for (const f of files) {
    // Token definitions, retro looks, shadows, and white text on a dark wash over a photo are the exceptions.
    const text = read(f).replace(/\/\*[\s\S]*?\*\//g, "");
    for (const m of text.matchAll(/([a-z-]+)\s*:\s*([^;{}]*(?:#[0-9a-f]{3,8}\b|rgba?\()[^;{}]*)/gi)) {
      const [, prop, value] = m;
      if (prop.startsWith("--") || f === "looks.css" || /shadow/.test(prop) || /rgb\(0 0 0/.test(value) || (f === "media.css" && value.trim() === "#fff")) continue;
      bad.push(`${f}: ${prop}: ${value.trim().slice(0, 80)}`);
    }
  }
  assert.deepEqual(bad, []);
});
