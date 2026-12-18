"use client";

import { ReactNode } from "react";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { usePrefs } from "@/lib/prefs";
import type { Locale } from "@/lib/i18n";

/** Header + footer around inner pages; children may read the saved locale. */
export default function SiteFrame({ children }: { children: ReactNode | ((locale: Locale) => ReactNode) }) {
  const { locale, theme, setLocale, setTheme } = usePrefs();
  return (
    <>
      <Header locale={locale} setLocale={setLocale} theme={theme} setTheme={setTheme} solidAlways />
      <div id="main" className="min-h-screen bg-[var(--color-background)] pt-[var(--header-h)] text-[var(--color-text-primary)]">
        {typeof children === "function" ? children(locale) : children}
      </div>
      <Footer locale={locale} theme={theme} />
    </>
  );
}
