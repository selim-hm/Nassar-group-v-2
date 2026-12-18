"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { INTRO_REVEAL } from "@/components/Intro/IntroLoader";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

const REDUCED = "(prefers-reduced-motion: reduce)";
const FULL = "(prefers-reduced-motion: no-preference)";

/** Runs `fn` once the opening title has parted (or at once when it didn't play). */
function afterIntro(fn: () => void) {
  if (window.__nassarIntroRevealed) {
    fn();
    return () => {};
  }
  const handler = () => fn();
  window.addEventListener(INTRO_REVEAL, handler, { once: true });
  return () => window.removeEventListener(INTRO_REVEAL, handler);
}

/**
 * Page motion: the hero enters after the opening title; every section then
 * opens with its own gesture (see the per-section blocks). Two scrubbed
 * moments: the about statement read word by word, the method as chapters.
 * Everything rests under reduced motion.
 */
export function useHomeMotion(dep?: unknown) {
  const scope = useRef<HTMLDivElement>(null);
  const introPlayed = useRef(false);

  useIsoLayoutEffect(() => {
    if (!scope.current) return;
    const mm = gsap.matchMedia();
    let cancelIntro = () => {};

    const ctx = gsap.context(() => {
      mm.add(FULL, () => {
        /* ── Hero entrance ───────────────────────────── */
        if (!introPlayed.current) {
          introPlayed.current = true;
          const heading = scope.current!.querySelector<HTMLElement>("[data-hero-heading]");
          const words = heading
            ? SplitText.create(heading.querySelectorAll(":scope > span"), { type: "words", mask: "words", wordsClass: "hero-word" })
            : null;
          const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
          // phones: the N is drawn stroke by stroke, then breathes once
          const nMark = scope.current!.querySelector("[data-hero-n]");
          if (nMark && getComputedStyle(nMark).display !== "none") {
            tl.fromTo("[data-hero-n-left]", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" }, 0)
              .fromTo("[data-hero-n-slash]", { clipPath: "inset(0% 100% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.95, ease: "expo.inOut" }, 0.3)
              .fromTo("[data-hero-n-right]", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.85, ease: "expo.inOut" }, 0.55)
              .fromTo(nMark, { scale: 1 }, { scale: 1.08, duration: 0.5, ease: "power2.out", yoyo: true, repeat: 1, transformOrigin: "50% 100%" }, 1.35);
          }
          tl.from("[data-hero-slash]", { scaleY: 0, duration: 1.6, ease: "expo.inOut" })
            .from("[data-hero-plinth]", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" }, 0.1)
            .from("[data-hero-figure]", { yPercent: 12, autoAlpha: 0, duration: 1.7 }, 0.35)
            .from(words?.words ?? [], { yPercent: 110, duration: 1.15, stagger: 0.055 }, 0.25)
            .from("[data-hero-sub]", { y: 18, autoAlpha: 0, duration: 1 }, 0.8)
            .from("[data-hero-cta] > *", { y: 16, autoAlpha: 0, stagger: 0.08, duration: 0.9 }, 0.95)
            .from("[data-hero-strip]", { yPercent: 100, duration: 1.1 }, 1.0);
          cancelIntro = afterIntro(() => tl.play());
        }

        gsap.to("[data-hero-slash]", {
          yPercent: -10,
          ease: "none",
          scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true },
        });

        /* ── Section headings: each section opens in its own way ── */
        const rtl = () => document.documentElement.dir === "rtl";
        const startSide = (n: number) => (rtl() ? n : -n); // toward the reading start
        const headingStyles: Record<string, (el: HTMLElement) => void> = {
          // lines rise out of a mask
          rise: (el) =>
            SplitText.create(el, {
              type: "lines", mask: "lines", linesClass: "split-line", autoSplit: true,
              onSplit: (self) => gsap.from(self.lines, { yPercent: 105, duration: 1.1, stagger: 0.09, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 86%", once: true } }),
            }),
          // words fall into place from above
          drop: (el) =>
            SplitText.create(el, {
              type: "words", mask: "words", wordsClass: "split-word", autoSplit: true,
              onSplit: (self) => gsap.from(self.words, { yPercent: -110, duration: 1, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 86%", once: true } }),
            }),
          // words come into focus
          focus: (el) =>
            SplitText.create(el, {
              type: "words", wordsClass: "split-word", autoSplit: true,
              onSplit: (self) => gsap.from(self.words, { autoAlpha: 0, filter: "blur(14px)", scale: 1.15, duration: 1.2, stagger: 0.08, ease: "power3.out", clearProps: "filter", scrollTrigger: { trigger: el, start: "top 84%", once: true } }),
            }),
          // words meet from both sides
          converge: (el) =>
            SplitText.create(el, {
              type: "words", wordsClass: "split-word", autoSplit: true,
              onSplit: (self) => gsap.from(self.words, { x: (i) => (i % 2 ? 60 : -60), autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: 0.05, scrollTrigger: { trigger: el, start: "top 86%", once: true } }),
            }),
          // the line is wiped open from the reading start
          wipe: (el) =>
            gsap.from(el, { clipPath: () => (rtl() ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)"), duration: 1.3, ease: "expo.inOut", clearProps: "clipPath", scrollTrigger: { trigger: el, start: "top 86%", once: true } }),
          // slides in from the reading start
          slide: (el) => gsap.from(el, { x: () => startSide(40), autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
        };
        const headingBySection: Record<string, keyof typeof headingStyles> = {
          about: "slide",
          highlights: "drop",
          courses: "rise",
          methodology: "focus",
          faculty: "converge",
          testimonials: "rise",
          contact: "wipe",
        };
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          const id = el.closest("section")?.id ?? "";
          headingStyles[headingBySection[id] ?? "rise"](el);
        });

        gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
          gsap.from(el, { y: 22, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        });

        /* ── About: statement read word by word, photo wiped open sideways, list drawn ── */
        gsap.utils.toArray<HTMLElement>("[data-read]").forEach((el) => {
          SplitText.create(el, {
            type: "words",
            autoSplit: true,
            onSplit: (self) =>
              gsap.fromTo(self.words, { opacity: 0.16 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 52%", scrub: 0.6 } }),
          });
        });
        const aboutPhoto = document.querySelector<HTMLElement>("[data-about-photo]");
        if (aboutPhoto) {
          const st = { trigger: aboutPhoto, start: "top 80%", once: true };
          gsap.from(aboutPhoto, { clipPath: () => (rtl() ? "inset(0% 0% 0% 100% round 16px)" : "inset(0% 100% 0% 0% round 16px)"), duration: 1.5, ease: "expo.inOut", clearProps: "clipPath", scrollTrigger: st });
          const img = aboutPhoto.querySelector("img");
          if (img) {
            const base = parseFloat(getComputedStyle(img).scale) || 1;
            gsap.fromTo(img, { scale: base * 1.2 }, { scale: base, duration: 2, ease: "expo.out", clearProps: "scale,transform", scrollTrigger: st });
          }
        }
        const aboutItems = gsap.utils.toArray<HTMLElement>("[data-about-list] li");
        if (aboutItems.length) {
          gsap.from(aboutItems, { x: () => startSide(-30), autoAlpha: 0, duration: 0.9, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: "[data-about-list]", start: "top 82%", once: true } });
        }
        gsap.from("[data-about-guarantee]", { scale: 0.92, autoAlpha: 0, duration: 1.1, ease: "back.out(1.4)", scrollTrigger: { trigger: "[data-about-guarantee]", start: "top 90%", once: true } });

        /* ── Highlights: tiles open along the brand diagonal, one after another ── */
        const tiles = gsap.utils.toArray<HTMLElement>("[data-highlight]");
        if (tiles.length) {
          ScrollTrigger.batch(tiles, {
            start: "top 85%",
            once: true,
            onEnter: (batch) => {
              const frames = batch.map((b) => b.firstElementChild as HTMLElement);
              gsap.fromTo(frames, { clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" }, { clipPath: "polygon(0% 0%, 125% 0%, 100% 100%, -25% 100%)", duration: 1.3, ease: "expo.inOut", stagger: 0.12, clearProps: "clipPath" });
              gsap.fromTo(batch.map((b) => b.querySelector("img")), { scale: 1.25 }, { scale: 1, duration: 1.8, ease: "expo.out", stagger: 0.12, clearProps: "scale,transform" });
              gsap.fromTo(batch.map((b) => b.lastElementChild), { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: "expo.out", stagger: 0.12, delay: 0.5 });
            },
          });
          gsap.set(tiles.map((b) => b.lastElementChild), { autoAlpha: 0 });
        }

        /* ── Courses: filter pills pop in, cards are dealt in a cascade ── */
        gsap.from("#courses [role='tab']", { scale: 0.85, autoAlpha: 0, duration: 0.7, stagger: 0.05, ease: "back.out(1.7)", scrollTrigger: { trigger: "#courses [role='tablist']", start: "top 88%", once: true } });
        gsap.from("#courses [data-flip-id]", { y: 70, rotate: () => startSide(-1.5), autoAlpha: 0, duration: 1.1, stagger: { each: 0.08, grid: "auto", from: "start" }, ease: "expo.out", clearProps: "transform,opacity,visibility", scrollTrigger: { trigger: "#courses ul", start: "top 82%", once: true } });

        /* ── Methodology: the photo window irises open ── */
        const windowEl = document.querySelector<HTMLElement>("[data-chapter-window]");
        if (windowEl) {
          gsap.from(windowEl, { clipPath: "circle(0% at 50% 50%)", duration: 1.6, ease: "expo.inOut", clearProps: "clipPath", scrollTrigger: { trigger: windowEl, start: "top 80%", once: true } });
        }
        gsap.from("#methodology [data-chapter] .chapter-num", { scale: 0.4, autoAlpha: 0, duration: 0.9, ease: "back.out(2)", stagger: 0.1, scrollTrigger: { trigger: "#methodology ol", start: "top 80%", once: true } });

        /* ── Accreditations: cards rise, each seal spins into place ── */
        const seals = gsap.utils.toArray<HTMLElement>("[data-faculty] > li");
        if (seals.length) {
          const st = { trigger: "[data-faculty]", start: "top 82%", once: true };
          gsap.from(seals, { y: 50, autoAlpha: 0, duration: 1, stagger: 0.08, ease: "expo.out", clearProps: "transform,opacity,visibility", scrollTrigger: st });
          gsap.from(seals.map((s) => s.querySelector("[data-seal]")), { rotate: -200, scale: 0.3, duration: 1.3, stagger: 0.08, ease: "back.out(1.6)", delay: 0.15, scrollTrigger: st });
        }

        /* ── Testimonials: the row slides in from the side ── */
        gsap.utils.toArray<HTMLElement>("[data-testimonials] > div").forEach((row, i) => {
          gsap.from(row, { xPercent: i % 2 ? -30 : startSide(30), autoAlpha: 0, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: "[data-testimonials]", start: "top 85%", once: true } });
        });

        /* ── Closing statement: words grow from the centre, the button drops in ── */
        gsap.utils.toArray<HTMLElement>("[data-cta-heading]").forEach((el) => {
          SplitText.create(el, {
            type: "words", wordsClass: "split-word", autoSplit: true,
            onSplit: (self) => gsap.from(self.words, { scale: 0.3, autoAlpha: 0, duration: 1.2, ease: "expo.out", stagger: { each: 0.1, from: "center" }, scrollTrigger: { trigger: el, start: "top 84%", once: true } }),
          });
        });

        /* ── Contact: rows draw in, form and map rise ── */
        const rows = gsap.utils.toArray<HTMLElement>("[data-contact-list] > li");
        if (rows.length) {
          gsap.from(rows, { clipPath: () => (rtl() ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)"), duration: 1.1, stagger: 0.1, ease: "expo.inOut", clearProps: "clipPath", scrollTrigger: { trigger: "[data-contact-list]", start: "top 82%", once: true } });
        }
        gsap.from("[data-contact-form]", { y: 80, autoAlpha: 0, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: "[data-contact-form]", start: "top 88%", once: true } });
        gsap.from("[data-contact-map]", { y: 40, autoAlpha: 0, duration: 1.2, ease: "expo.out", clearProps: "transform,opacity,visibility", scrollTrigger: { trigger: "[data-contact-map]", start: "top 90%", once: true } });

        /* ── Footer: columns stack up ── */
        gsap.from("[data-footer-cols] > div", { y: 40, autoAlpha: 0, duration: 1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: "[data-footer-cols]", start: "top 92%", once: true } });

        /* ── Moment 2: the method as chapters ───────── */
        gsap.utils.toArray<HTMLElement>("[data-chapters]").forEach((wrap) => {
          const steps = gsap.utils.toArray<HTMLElement>("[data-chapter]", wrap);
          const frames = gsap.utils.toArray<HTMLElement>("[data-chapter-frame]", wrap);
          const meter = wrap.querySelector<HTMLElement>("[data-chapter-meter]");
          const activate = (i: number) => {
            steps.forEach((s, j) => s.toggleAttribute("data-active", i === j));
            frames.forEach((f, j) =>
              gsap.to(f, {
                autoAlpha: i === j ? 1 : 0,
                duration: 0.9,
                ease: "expo.out",
                overwrite: true,
              })
            );
          };
          gsap.set(frames, { autoAlpha: 0 });
          activate(0);
          steps.forEach((step, i) =>
            ScrollTrigger.create({
              trigger: step,
              start: "top 58%",
              end: "bottom 58%",
              onToggle: (self) => self.isActive && activate(i),
            })
          );
          if (meter) {
            gsap.fromTo(
              meter,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: { trigger: steps[0], endTrigger: steps[steps.length - 1], start: "top 58%", end: "bottom 58%", scrub: true },
              }
            );
          }
        });

      });

      // Magnetic primary buttons, only for precise pointers
      mm.add(`${FULL} and (pointer: fine)`, () => {
        const cleanups: Array<() => void> = [];
        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((btn) => {
          const xTo = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3.out" });
          const yTo = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            const r = btn.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.2);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.28);
          };
          const leave = () => {
            xTo(0);
            yTo(0);
          };
          btn.addEventListener("pointermove", move);
          btn.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            btn.removeEventListener("pointermove", move);
            btn.removeEventListener("pointerleave", leave);
          });
        });
        return () => cleanups.forEach((c) => c());
      });

      mm.add(REDUCED, () => {
        introPlayed.current = true;
        // chapters still mark the step being read, without motion
        gsap.utils.toArray<HTMLElement>("[data-chapters]").forEach((wrap) => {
          const frames = gsap.utils.toArray<HTMLElement>("[data-chapter-frame]", wrap);
          gsap.set(frames, { autoAlpha: 0 });
          gsap.set(frames[0], { autoAlpha: 1 });
        });
      });
    }, scope);

    return () => {
      cancelIntro();
      ctx.revert();
      mm.revert();
    };
  }, [dep]);

  return scope;
}
