"use client";

import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import Highlights from "@/components/Highlights/Highlights";
import About from "@/components/About/About";
import Courses from "@/components/Courses/Courses";
import TeachingMethodology from "@/components/Teaching/TeachingMethodology";
import Faculty from "@/components/Faculty/Faculty";
import Testimonials from "@/components/Testimonials/Testimonials";
import Cta from "@/components/Cta/Cta";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";
import { usePrefs } from "@/lib/prefs";
import { useHomeMotion } from "@/lib/motion";

export default function Home() {
  const { locale, theme, setLocale, setTheme } = usePrefs();
  const scope = useHomeMotion(locale);

  return (
    <div
      ref={scope}
      className="min-h-screen bg-[var(--color-background)] text-[var(--color-text-primary)]"
    >
      <Header locale={locale} setLocale={setLocale} theme={theme} setTheme={setTheme} />
      {/* remount on language change: split headings own their DOM, so React cannot swap their text in place */}
      <main id="main" key={locale}>
        <Hero locale={locale} />
        <About locale={locale} />
        <Highlights locale={locale} />
        <Courses locale={locale} />
        <TeachingMethodology locale={locale} />
        <Faculty locale={locale} />
        <Testimonials locale={locale} />
        <Cta locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} theme={theme} />
    </div>
  );
}
