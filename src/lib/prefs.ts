"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n";

export type ThemeMode = "light" | "dark";

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === "locale" || e.key === "theme") callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function emit() {
  listeners.forEach((l) => l());
}

function readLocale(): Locale {
  try {
    const v = localStorage.getItem("locale");
    return v === "en" ? "en" : "ar";
  } catch {
    return "ar";
  }
}

function readTheme(): ThemeMode {
  try {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function applyDocumentPrefs(locale: Locale, theme: ThemeMode) {
  const html = document.documentElement;
  html.lang = locale;
  html.dir = locale === "ar" ? "rtl" : "ltr";
  html.setAttribute("data-theme", theme);
  html.classList.toggle("dark", theme === "dark");
}

/**
 * Locale + theme stored in localStorage. The server snapshot is the default
 * (ar / light) so hydration never mismatches; the inline script in the root
 * layout applies the saved values to <html> before first paint.
 */
export function usePrefs() {
  const locale = useSyncExternalStore(subscribe, readLocale, () => "ar" as Locale);
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light" as ThemeMode);

  const setLocale = useCallback((next: Locale) => {
    localStorage.setItem("locale", next);
    applyDocumentPrefs(next, readTheme());
    emit();
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    const html = document.documentElement;
    html.classList.add("theme-transition");
    localStorage.setItem("theme", next);
    applyDocumentPrefs(readLocale(), next);
    emit();
    window.setTimeout(() => html.classList.remove("theme-transition"), 500);
  }, []);

  return { locale, theme, setLocale, setTheme };
}
