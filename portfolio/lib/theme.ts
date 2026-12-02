export const THEME_STORAGE_KEY = "theme";
export const THEME_PREFERENCE_EVENT = "portfolio-theme-preference-change";
export const DEFAULT_THEME = "light" as const;

export type Theme = "light" | "dark";
export type ThemePreference = Theme | "system";

export function getSystemTheme(): Theme {
  if (typeof window === "undefined") return DEFAULT_THEME;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function getStoredThemePreference(): ThemePreference | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored;
    }
  } catch {
    /* ignore */
  }
  return null;
}

export function getStoredTheme(): Theme | null {
  const pref = getStoredThemePreference();
  if (!pref) return null;
  return pref === "system" ? getSystemTheme() : pref;
}

export function resolveTheme(stored: ThemePreference | null): Theme {
  if (stored === "system") return getSystemTheme();
  return stored ?? DEFAULT_THEME;
}

export function applyTheme(preference: ThemePreference): void {
  const resolved = resolveTheme(preference);
  const html = document.documentElement;
  html.classList.remove("dark", "light");
  html.classList.add(resolved);
}

export function persistTheme(preference: ThemePreference): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    /* ignore */
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent(THEME_PREFERENCE_EVENT, { detail: preference }),
    );
  }
}

/** Inline script for ThemeBootstrapScript — prevents flash of wrong theme. */
export const themeBootstrapScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');var r=(t==='system')?(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):((t==='dark'||t==='light')?t:'${DEFAULT_THEME}');var el=document.documentElement;el.classList.remove('dark','light');el.classList.add(r);}catch(e){}})();`;
