"use client";

import { useState, useSyncExternalStore, useRef, useEffect } from "react";
import { Check, Moon, Sparkles, Sun, Palette } from "lucide-react";
import { clientCookies, COOKIE_KEYS } from "@/lib/cookies";
import {
  applySiteTheme,
  readSiteTheme,
  SITE_THEMES,
  subscribeToSiteTheme,
  type SiteTheme,
} from "@/lib/siteTheme";

export type { SiteTheme } from "@/lib/siteTheme";

const SWATCH_MAP: Record<SiteTheme, string> = {
  light: "linear-gradient(135deg, #FFFFFF 45%, #8B5CF6 100%)",
  dark: "linear-gradient(135deg, #090810 45%, #5B21B6 100%)",
  violet: "linear-gradient(135deg, #1E1140 30%, #A78BFA 100%)",
};

const ICON_MAP: Record<SiteTheme, typeof Sun> = {
  light: Sun,
  dark: Moon,
  violet: Sparkles,
};

export function ThemeSwitcher({
  compact = false,
  inline = false,
}: {
  compact?: boolean;
  appearanceToggle?: boolean;
  inline?: boolean;
}) {
  const theme = useSyncExternalStore(
    subscribeToSiteTheme,
    readSiteTheme,
    () => "light" as SiteTheme,
  );
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const chooseTheme = (next: SiteTheme) => {
    applySiteTheme(next);
    clientCookies.set(COOKIE_KEYS.THEME_PREFERENCE, next, { days: 365 });
    setOpen(false);
  };

  if (inline) {
    return (
      <div
        role="radiogroup"
        aria-label="Theme mode"
        className="inline-flex items-center gap-1 rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] p-1"
      >
        {SITE_THEMES.map((item) => {
          const Icon = ICON_MAP[item.id];
          const active = theme === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => chooseTheme(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                active
                  ? "bg-[#7C3AED] text-white shadow-sm"
                  : "text-[var(--sdh-text-secondary)] hover:text-[var(--sdh-text)]"
              }`}
            >
              <Icon size={13} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  const ActiveIcon = ICON_MAP[theme] ?? Palette;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={compact ? "theme-toggle theme-toggle-compact" : "theme-toggle"}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Theme: ${theme}. Click to change theme`}
        title={`Switch theme (current: ${theme})`}
      >
        <ActiveIcon size={15} aria-hidden="true" />
        {!compact && <span className="capitalize">{theme}</span>}
      </button>

      {open && (
        <div role="menu" className="theme-menu" aria-label="Website themes">
          <p className="theme-menu-label">Appearance</p>
          {SITE_THEMES.map((item) => (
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
                style={{ background: SWATCH_MAP[item.id] }}
              />
              <span className="flex flex-col items-start leading-tight">
                <span>{item.label}</span>
                <span className="text-[10px] font-medium text-[var(--sdh-text-muted)]">
                  {item.description}
                </span>
              </span>
              {theme === item.id && (
                <Check size={14} className="ml-auto shrink-0" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
