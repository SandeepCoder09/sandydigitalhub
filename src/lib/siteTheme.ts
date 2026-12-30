export type SiteTheme = "light" | "dark" | "violet";

export const SITE_THEMES: ReadonlyArray<{
  id: SiteTheme;
  label: string;
  description: string;
}> = [
  { id: "light", label: "Light", description: "White editorial + obsidian & purple" },
  { id: "dark", label: "Dark", description: "Deep graphite black + royal violet" },
  { id: "violet", label: "Violet", description: "Immersive royal purple sanctuary" },
];

const THEME_CHANGE_EVENT = "sdh-theme-change";

export function normalizeSiteTheme(value: string | undefined | null): SiteTheme {
  switch (value) {
    case "light":
      return "light";
    case "dark":
    case "black":
      return "dark";
    case "violet":
    case "purple":
      return "violet";
    default:
      return "light";
  }
}

export function isSiteTheme(value: string | undefined | null): value is SiteTheme {
  return value === "light" || value === "dark" || value === "violet";
}

export function readSiteTheme(): SiteTheme {
  if (typeof document === "undefined") return "light";
  const raw = document.documentElement.dataset.theme;
  return normalizeSiteTheme(raw);
}

export function subscribeToSiteTheme(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(THEME_CHANGE_EVENT, onChange);
}

export function applySiteTheme(theme: SiteTheme): void {
  if (typeof document === "undefined") return;
  const normalized = normalizeSiteTheme(theme);
  document.documentElement.dataset.theme = normalized;
  document.documentElement.classList.toggle("dark", normalized !== "light");
  try {
    window.localStorage.setItem("sdh_theme", normalized);
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}
