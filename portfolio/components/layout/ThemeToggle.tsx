"use client";

import { motion } from "framer-motion";
import { Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/cn";
import {
  DEFAULT_THEME,
  THEME_PREFERENCE_EVENT,
  applyTheme,
  getStoredThemePreference,
  persistTheme,
  type ThemePreference,
} from "@/lib/theme";
import { useTheme } from "@/lib/use-theme";

type Props = {
  className?: string;
};

const INDICATOR_X: Record<ThemePreference, number> = {
  light: 0,
  dark: 30,
  system: 60,
};

export function ThemeToggle({ className }: Props) {
  const resolvedTheme = useTheme();
  const [preference, setPreference] = useState<ThemePreference>(DEFAULT_THEME);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const initial = getStoredThemePreference() ?? DEFAULT_THEME;
    setPreference(initial);
    if (initial === "system") {
      applyTheme("system");
    }
    setMounted(true);

    const onPreferenceChange = (event: Event) => {
      const next = (event as CustomEvent<ThemePreference>).detail;
      if (next === "light" || next === "dark" || next === "system") {
        setPreference(next);
      }
    };

    window.addEventListener(THEME_PREFERENCE_EVENT, onPreferenceChange);
    return () =>
      window.removeEventListener(THEME_PREFERENCE_EVENT, onPreferenceChange);
  }, []);

  useEffect(() => {
    if (preference !== "system") return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const syncSystemTheme = () => applyTheme("system");

    syncSystemTheme();
    mediaQuery.addEventListener("change", syncSystemTheme);
    return () => mediaQuery.removeEventListener("change", syncSystemTheme);
  }, [preference]);

  function selectTheme(next: ThemePreference) {
    setPreference(next);
    persistTheme(next);
    applyTheme(next);
  }

  const indicatorShadow =
    preference === "system"
      ? resolvedTheme === "dark"
        ? "0 0 8px 2px rgba(139,92,246,0.22)"
        : "0 1px 4px rgba(15,23,42,0.14)"
      : preference === "light"
        ? "0 0 8px 2px rgba(251,191,36,0.25)"
        : "0 0 8px 2px rgba(139,92,246,0.25)";

  if (!mounted) {
    return (
      <div
        className="h-9 w-[6.125rem] shrink-0 rounded-full border border-border/60 bg-background/60"
        aria-hidden
      />
    );
  }

  return (
    <div
      role="group"
      aria-label="Theme mode"
      className={cn(
        "relative flex items-center gap-0.5 rounded-full border border-border/60 bg-background/60 p-1 shadow-sm backdrop-blur-sm",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => selectTheme("light")}
        aria-label="Light mode"
        title="Light"
        aria-pressed={preference === "light"}
        className="relative z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors duration-200"
      >
        <motion.div
          animate={{
            scale: preference === "light" ? 1 : 0.85,
            rotate: preference === "light" ? 0 : -30,
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <Sun
            className={cn(
              "h-3.5 w-3.5 transition-colors duration-200",
              preference === "light" ? "text-amber-500" : "text-muted-foreground",
            )}
            strokeWidth={2}
            aria-hidden
          />
        </motion.div>
      </button>

      <button
        type="button"
        onClick={() => selectTheme("dark")}
        aria-label="Dark mode"
        title="Dark"
        aria-pressed={preference === "dark"}
        className="relative z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors duration-200"
      >
        <motion.div
          animate={{
            scale: preference === "dark" ? 1 : 0.85,
            rotate: preference === "dark" ? 0 : 30,
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <Moon
            className={cn(
              "h-3.5 w-3.5 transition-colors duration-200",
              preference === "dark" ? "text-violet-400" : "text-muted-foreground",
            )}
            strokeWidth={2}
            aria-hidden
          />
        </motion.div>
      </button>

      <button
        type="button"
        onClick={() => selectTheme("system")}
        aria-label="System theme"
        title="System"
        aria-pressed={preference === "system"}
        className="relative z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors duration-200"
      >
        <motion.div
          animate={{
            scale: preference === "system" ? 1 : 0.85,
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <Monitor
            className={cn(
              "h-3.5 w-3.5 transition-colors duration-200",
              preference === "system" ? "text-foreground" : "text-muted-foreground",
            )}
            strokeWidth={2}
            aria-hidden
          />
        </motion.div>
      </button>

      <motion.div
        className="absolute left-1 top-1 h-7 w-7 rounded-full bg-card shadow-sm dark:bg-muted"
        animate={{ x: INDICATOR_X[preference] }}
        transition={{ type: "spring", stiffness: 500, damping: 35 }}
        style={{ boxShadow: indicatorShadow }}
        aria-hidden
      />
    </div>
  );
}
