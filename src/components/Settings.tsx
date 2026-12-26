import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ACCENT_PRESETS, BUILTIN_THEMES, groupFamilies, loadThemeCatalog, type ThemePrefs } from "../theme/engine";
import type { Theme } from "../theme/schema";
import { Toggle } from "./controls";
import { Icon } from "./Icon";

/** A titled box of settings, one `SettingsRow` each. */
export function SettingsGroup({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="cx-set">
      <h2 className="cx-label">{title}</h2>
      <div className="cx-set__box">{children}</div>
    </section>
  );
}

/** One setting: its name and a line of help on the left, the control on the right. */
export function SettingsRow({ name, hint, children }: { name: ReactNode; hint?: ReactNode; children?: ReactNode }) {
  return (
    <div className="cx-set__line">
      <span>
        <strong>{name}</strong>
        {hint && <span>{hint}</span>}
      </span>
      {children && <div>{children}</div>}
    </div>
  );
}

/** The whole Appearance section: follow the system, accent, theme. Saves nothing itself. */
export function ThemeSettings({ prefs, onChange, title = "Appearance" }: { prefs: ThemePrefs; onChange: (prefs: ThemePrefs) => void; title?: string }) {
  const [themes, setThemes] = useState<Record<string, Theme>>(BUILTIN_THEMES);
  useEffect(() => void loadThemeCatalog().then(setThemes), []);
  const families = useMemo(() => groupFamilies(themes), [themes]);
  return (
    <SettingsGroup title={title}>
      <SettingsRow name="Match the system" hint="Switches between a theme's light and dark versions.">
        <Toggle checked={!!prefs.follow} onChange={(follow) => onChange({ ...prefs, follow })} />
      </SettingsRow>
      <SettingsRow name="Accent">
        <div className="cx-accents">
          <button type="button" className="cx-accents__auto" aria-pressed={!prefs.accent} onClick={() => onChange({ ...prefs, accent: undefined })}>
            Theme
          </button>
          {Object.entries(ACCENT_PRESETS).map(([name, c]) => (
            <button key={name} type="button" className="cx-accents__dot" style={{ background: c }} aria-label={name} aria-pressed={prefs.accent === c} onClick={() => onChange({ ...prefs, accent: c })}>
              {prefs.accent === c && <Icon name="check" size={14} />}
            </button>
          ))}
        </div>
      </SettingsRow>
      <div className="cx-themes">
        {families.map(({ family, ids }) => (
          <div key={family} className="cx-themes__family">
            <span className="cx-label">{family}</span>
            <div>
              {ids.map((id) => {
                const t = themes[id];
                const c = t.colors;
                return (
                  <button
                    key={id}
                    type="button"
                    className="cx-swatch"
                    aria-pressed={prefs.themeId === id}
                    title={t.name}
                    aria-label={t.name}
                    style={{ background: c["bg-200"], borderColor: c["line-300"], color: c["ink-100"] }}
                    onClick={() => onChange({ ...prefs, themeId: id, accent: undefined, pair: { ...prefs.pair, [t.mode]: id } })}
                  >
                    <span>Aa</span>
                    <i style={{ background: c.accent }} />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </SettingsGroup>
  );
}
