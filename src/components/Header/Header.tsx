"use client";

import { FC, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MoonStar, SunMedium, MessageCircle } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { translations } from "@/lib/i18n";
import type { ThemeMode } from "@/lib/prefs";
import { BrandLockup } from "@/components/Brand/BrandMark";
import { CONTACT, whatsappLink } from "@/content/contact";

type Props = {
  locale: Locale;
  setLocale: (value: Locale) => void;
  theme: ThemeMode;
  setTheme: (value: ThemeMode) => void;
  /** Pages without a navy hero keep the header solid from the top. */
  solidAlways?: boolean;
};

const Header: FC<Props> = ({ locale, setLocale, theme, setTheme, solidAlways = false }) => {
  const t = translations[locale];
  const isArabic = locale === "ar";
  const navItems = t.navItems;
  const onHome = usePathname() === "/";
  const hrefFor = (h: string) => (onHome ? h : `/${h}`);

  const [active, setActive] = useState("#home");
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(solidAlways);
  const menuRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  // Solid header once the visitor leaves the top of the navy hero
  useEffect(() => {
    const onScroll = () => setSolid(solidAlways || window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solidAlways]);

  // Active section tracking
  useEffect(() => {
    const sections = navItems
      .map((i) => document.getElementById(i.href.slice(1)))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [navItems]);

  // Mobile menu: lock scroll, Escape to close, focus management
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && menuRef.current) {
        const items = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a,button"));
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    const opener = openerRef.current;
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [open]);

  const onLight = true; // the hero takes the page colour, so the header always uses page ink
  const ink = onLight ? "text-[var(--color-text-primary)]" : "text-white";

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");
  const toggleLocale = () => setLocale(isArabic ? "en" : "ar");
  const themeLabel = theme === "dark"
    ? isArabic ? "الوضع الفاتح" : "Light mode"
    : isArabic ? "الوضع الداكن" : "Dark mode";

  const iconBtn = `h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 ${
    onLight
      ? "border-[var(--color-line)] text-[var(--color-text-primary)] hover:bg-[var(--color-surface)]"
      : "border-white/20 text-white hover:bg-white/10"
  }`;

  return (
    <>
      <header
        data-header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          solid
            ? "bg-[var(--color-background)]/85 shadow-[0_1px_0_var(--color-line),0_10px_30px_-20px_rgba(11,28,54,0.35)] backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[var(--header-h)] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href={hrefFor("#home")} aria-label={isArabic ? "مجموعة نصار — الرئيسية" : "Nassar Group — Home"} className="shrink-0 rounded-lg">
            <BrandLockup locale={locale} tone={onLight ? "auto" : "light"} markClassName="h-9 w-9 sm:h-10 sm:w-10" />
          </a>

          <nav aria-label={isArabic ? "التنقل الرئيسي" : "Primary"} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = onHome && active === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={hrefFor(item.href)}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative rounded-full px-3.5 py-2 text-[0.95rem] transition-colors duration-300 ${ink} ${
                        isActive ? "font-bold" : "opacity-80 hover:opacity-100"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden
                        className={`absolute inset-x-3.5 -bottom-0.5 h-[2px] origin-center rounded-full bg-[var(--gold-400)] transition-transform duration-500 ${
                          isActive ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button type="button" onClick={toggleTheme} className={`${iconBtn} hidden sm:inline-flex`} aria-label={themeLabel} title={themeLabel}>
              {theme === "dark" ? <SunMedium className="h-[18px] w-[18px]" /> : <MoonStar className="h-[18px] w-[18px]" />}
            </button>
            <button
              type="button"
              onClick={toggleLocale}
              lang={isArabic ? "en" : "ar"}
              className={`${iconBtn} hidden w-auto px-3.5 text-sm font-bold sm:inline-flex`}
              aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
            >
              {t.languageToggle}
            </button>
            <a href={`tel:${CONTACT.phone}`} className={`${iconBtn} hidden md:inline-flex`} aria-label={t.cta.primaryAction}>
              <Phone className="h-[18px] w-[18px]" />
            </a>
            <a
              href={whatsappLink(isArabic ? "مرحباً، أرغب في الاستفسار عن برامج التأهيل" : "Hello, I'd like to ask about your programs")}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              aria-label={t.cta.secondaryAction}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--gold-400)] px-3 text-sm font-bold sm:px-5 text-[var(--navy-950)] shadow-[0_8px_24px_-10px_rgba(217,180,90,0.9)] transition-[background-color,transform] duration-300 hover:bg-[var(--gold-300)]"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">{t.cta.secondaryAction}</span>
            </a>
            <button
              ref={openerRef}
              type="button"
              aria-label={t.ui.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
              className={`${iconBtn} inline-flex lg:hidden`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label={isArabic ? "القائمة" : "Menu"}
          className="fixed inset-0 z-[1100] flex flex-col overflow-y-auto bg-[var(--navy-900)] text-white"
        >
          <div aria-hidden className="pointer-events-none absolute -end-24 top-24 h-[140%] w-40 rotate-[38deg] bg-gradient-to-b from-[var(--gold-400)]/25 to-transparent" />
          <div className="relative flex h-[var(--header-h)] items-center justify-between px-4 sm:px-6">
            <BrandLockup locale={locale} tone="light" markClassName="h-9 w-9" />
            <button
              type="button"
              aria-label={t.ui.closeMenu}
              onClick={() => setOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="relative flex-1 px-6 pt-6" aria-label={isArabic ? "التنقل الرئيسي" : "Primary"}>
            <ul className="flex flex-col">
              {navItems.map((item) => (
                <li key={item.href} className="border-b border-white/10">
                  <a
                    href={hrefFor(item.href)}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between py-4 font-display text-2xl font-bold ${
                      onHome && active === item.href ? "text-[var(--gold-300)]" : "text-white"
                    }`}
                  >
                    {item.label}
                    <span aria-hidden className="brand-slash text-base opacity-70" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex gap-3">
              <button type="button" onClick={toggleTheme} className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-white/20 text-sm">
                {theme === "dark" ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
                {themeLabel}
              </button>
              <button type="button" onClick={toggleLocale} className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-white/20 text-sm font-bold">
                {isArabic ? "English" : "العربية"}
              </button>
            </div>
          </nav>

          <div className="relative grid gap-3 p-6">
            <a
              href={whatsappLink(isArabic ? "مرحباً، أرغب في الاستفسار عن برامج التأهيل" : "Hello, I'd like to ask about your programs")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--gold-400)] font-bold text-[var(--navy-950)]"
            >
              <MessageCircle className="h-5 w-5" />
              {t.cta.secondaryAction}
            </a>
            <a href={`tel:${CONTACT.phone}`} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 font-bold">
              <Phone className="h-5 w-5" />
              {t.cta.primaryAction}
              <span dir="ltr" className="tabular text-sm font-normal opacity-80">{CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
