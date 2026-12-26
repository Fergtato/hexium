import { useEffect, useMemo, useState } from "react";
import { applyTheme, BUILTIN_THEMES, loadThemeCatalog, pickThemeId, resolveTheme, type ThemePrefs } from "./engine";
import type { Theme } from "./schema";

/**
 * Keeps <html> on the chosen theme, following the system's light or dark mode
 * when asked. Also colours the phone's status bar, and saves the result under
 * `storageKey` for the app's boot script, so a reload never flashes the
 * default theme.
 */
export function useTheme(prefs: ThemePrefs, storageKey: string): void {
  const [themes, setThemes] = useState<Record<string, Theme>>(BUILTIN_THEMES);
  const [dark, setDark] = useState(() => matchMedia("(prefers-color-scheme: dark)").matches);
  const known = (id?: string) => !id || !!themes[id];
  // A theme outside the four core ones needs the catalogue; until it loads, what the boot script put up stays.
  const waiting = themes === BUILTIN_THEMES && (!known(prefs.themeId) || !known(prefs.pair?.light) || !known(prefs.pair?.dark));
  useEffect(() => {
    if (waiting) void loadThemeCatalog().then(setThemes);
  }, [waiting]);
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const on = () => setDark(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const look = useMemo(() => {
    const at = (d: boolean) => resolveTheme(themes[pickThemeId(themes, prefs, d)] ?? BUILTIN_THEMES.dark, prefs);
    return { now: at(dark), cache: prefs.follow ? { follow: true, light: at(false), dark: at(true) } : at(dark) };
  }, [themes, prefs, dark]);
  useEffect(() => {
    if (waiting) return;
    applyTheme(look.now);
    const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg-200").trim();
    if (bg) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg);
    try {
      localStorage.setItem(storageKey, JSON.stringify(look.cache));
    } catch {
      /* storage unavailable: only the no-flash cache is lost */
    }
  }, [look, waiting, storageKey]);
}
