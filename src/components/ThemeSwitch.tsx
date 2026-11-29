"use client";

import { useEffect, useState } from "react";
import { themes, themeNames, resolve, defaultTheme, type ThemeName } from "@/tokens/tokens";

/**
 * Swaps the whole page between token sets. Nothing else on the page
 * knows which theme is active — it all reads CSS variables.
 */
export function ThemeSwitch() {
  const [active, setActive] = useState<ThemeName>(defaultTheme);

  useEffect(() => {
    const current = document.documentElement.dataset.theme as ThemeName | undefined;
    if (current && current in themes) setActive(current);
  }, []);

  function choose(name: ThemeName) {
    setActive(name);
    document.documentElement.dataset.theme = name;
    try {
      localStorage.setItem("theme", name);
    } catch {
      /* storage can be unavailable; the switch still works for this visit */
    }
  }

  const colors = resolve(active);
  const display = themes[active].display;

  return (
    <div className="switch">
      <p className="switch-intro" id="switch-label">
        This page reads from one token file. Pick another set and the whole page follows.
      </p>
      <div className="switch-options" role="radiogroup" aria-labelledby="switch-label">
        {themeNames.map((name) => (
          <button
            key={name}
            type="button"
            role="radio"
            aria-checked={active === name}
            className="switch-option"
            onClick={() => choose(name)}
          >
            {themes[name].label}
          </button>
        ))}
      </div>
      <dl className="switch-readout" aria-live="polite">
        <div>
          <dt>ground</dt>
          <dd>
            <span className="swatch" style={{ background: colors.ground }} />
            {colors.ground}
          </dd>
        </div>
        <div>
          <dt>ink</dt>
          <dd>
            <span className="swatch" style={{ background: colors.ink }} />
            {colors.ink}
          </dd>
        </div>
        <div>
          <dt>accent</dt>
          <dd>
            <span className="swatch" style={{ background: colors.accent }} />
            {colors.accent}
          </dd>
        </div>
        <div>
          <dt>display</dt>
          <dd>
            width {display.width}, weight {display.weight}
          </dd>
        </div>
      </dl>
    </div>
  );
}
