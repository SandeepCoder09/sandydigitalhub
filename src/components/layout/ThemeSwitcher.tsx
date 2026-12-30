"use client";

import { useEffect, useState } from "react";
import { Check, Palette } from "lucide-react";
import { clientCookies, COOKIE_KEYS } from "@/lib/cookies";

export type SiteTheme = "light" | "black" | "purple";

const themes: Array<{ id: SiteTheme; label: string; swatch: string }> = [
  {
    id: "light",
    label: "Soft Porcelain",
    swatch: "linear-gradient(135deg,#eee8f5 50%,#7c3aed 50%)",
  },
  { id: "black", label: "Graphite", swatch: "#17141f" },
  {
    id: "purple",
    label: "Violet Night",
    swatch: "linear-gradient(135deg,#21182f,#8b5cf6)",
  },
];

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const [theme, setTheme] = useState<SiteTheme>("light");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = clientCookies.get(COOKIE_KEYS.THEME_PREFERENCE);
    const initial =
      saved === "light" || saved === "black" || saved === "purple"
        ? saved
        : "light";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  const chooseTheme = (next: SiteTheme) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    clientCookies.set(COOKIE_KEYS.THEME_PREFERENCE, next, { days: 365 });
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={
          compact ? "theme-toggle theme-toggle-compact" : "theme-toggle"
        }
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Choose website theme"
      >
        <Palette size={compact ? 16 : 15} />
        {!compact && <span>Theme</span>}
      </button>

      {open && (
        <>
          <button
            className="fixed inset-0 z-[89] cursor-default"
            aria-label="Close theme menu"
            onClick={() => setOpen(false)}
          />
          <div role="menu" className="theme-menu" aria-label="Website themes">
            <p className="theme-menu-label">Choose a look</p>
            {themes.map((item) => (
              <button
                key={item.id}
                type="button"
                role="menuitemradio"
                aria-checked={theme === item.id}
                className="theme-option"
                onClick={() => chooseTheme(item.id)}
              >
                <span
                  className="theme-swatch"
                  style={{ background: item.swatch }}
                />
                <span>{item.label}</span>
                {theme === item.id && <Check size={14} className="ml-auto" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
