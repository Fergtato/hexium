import { test } from "node:test";
import assert from "node:assert/strict";
import { LAYER_SELECTOR, shouldDismiss } from "../src/components/sheet.ts";

// Dragging a phone sheet down: far enough, or a quick flick, closes it.

test("a long drag dismisses", () => assert.equal(shouldDismiss(130, 0.1, 600), true));
test("a short slow drag springs back", () => assert.equal(shouldDismiss(30, 0.1, 600), false));
test("a short fast flick dismisses", () => assert.equal(shouldDismiss(45, 0.8, 600), true));
test("a quarter of a short sheet dismisses", () => assert.equal(shouldDismiss(60, 0.1, 200), true));
test("dragging up never dismisses", () => assert.equal(shouldDismiss(-200, 2, 600), false));

test("an app's own overlay can say it is a layer", () => {
  for (const c of [".cx-pop", ".cx-dialog-scrim", "[data-layer-open]"]) assert.ok(LAYER_SELECTOR.split(", ").includes(c), c);
});
