"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Fired when the hero may start its entrance (mid-curtain, or at once when no intro plays). */
export const INTRO_REVEAL = "nassar:intro-reveal";

declare global {
  interface Window {
    __nassarIntroRevealed?: boolean;
  }
}

function reveal() {
  window.__nassarIntroRevealed = true;
  window.dispatchEvent(new Event(INTRO_REVEAL));
}

/**
 * Opening title, played on every full page load.
 * The N is built the way it is drawn: the left stroke rises, the gold
 * diagonal cuts down through it, the right stroke lands. The wordmark
 * rises out of a mask, then the curtain parts along the same diagonal.
 */
export default function IntroLoader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (!el || !html.classList.contains("intro-active")) {
      reveal();
      return;
    }

    const finish = () => {
      html.classList.remove("intro-active");
      html.classList.add("intro-skip");
    };

    const q = gsap.utils.selector(el);
    const pageLoaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });

    const draw = gsap.timeline({ defaults: { ease: "expo.out" } });
    draw
      .fromTo(q("[data-n-left]"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" }, 0.1)
      .fromTo(q("[data-n-slash]"), { clipPath: "inset(0% 100% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.95, ease: "expo.inOut" }, 0.45)
      .fromTo(q("[data-n-right]"), { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.85, ease: "expo.inOut" }, 0.7)
      .fromTo(q("[data-n-sheen]"), { x: -70 }, { x: 110, duration: 1.1, ease: "power2.inOut" }, 1.3)
      .fromTo(q("[data-intro-word]"), { y: 0, yPercent: 115, autoAlpha: 1 }, { y: 0, yPercent: 0, duration: 1.1, stagger: 0.12 }, 0.75)
      .fromTo(q("[data-intro-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "power3.inOut" }, 0.3);

    const exit = gsap.timeline({
      paused: true,
      defaults: { ease: "expo.inOut" },
      onComplete: () => {
        finish();
        gsap.set(el, { display: "none" });
      },
    });
    exit
      .to(q("[data-intro-mark]"), { scale: 0.94, autoAlpha: 0, duration: 0.55, ease: "power3.in" }, 0)
      .to(q("[data-intro-seam]"), { scaleY: 1, duration: 0.55, ease: "power3.inOut" }, 0.1)
      .to(q("[data-intro-panel='a']"), { xPercent: -104, yPercent: -16, duration: 1.15 }, 0.5)
      .to(q("[data-intro-panel='b']"), { xPercent: 104, yPercent: 16, duration: 1.15 }, 0.5)
      .to(q("[data-intro-seam]"), { autoAlpha: 0, duration: 0.35 }, 0.7)
      // the hero begins its entrance while the curtain is still parting
      .add(reveal, 0.72);

    let started = false;
    const go = () => {
      if (started) return;
      started = true;
      const wait = Math.max(0, draw.duration() - draw.time()) * 1000;
      window.setTimeout(() => exit.play(), wait + 150);
    };
    const minTime = new Promise((r) => setTimeout(r, 1900));
    Promise.all([pageLoaded, minTime]).then(go);
    const cap = window.setTimeout(go, 4200);

    return () => {
      window.clearTimeout(cap);
      draw.kill();
      exit.kill();
    };
  }, []);

  return (
    <div ref={root} id="intro" aria-hidden="true" className="intro">
      <div data-intro-panel="a" className="intro-panel intro-panel-a" />
      <div data-intro-panel="b" className="intro-panel intro-panel-b" />
      <span data-intro-seam className="intro-seam" />

      <div data-intro-mark className="intro-mark">
        <svg viewBox="0 0 100 104" className="intro-n" aria-hidden="true">
          <defs>
            <linearGradient id="intro-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#E8CF8F" />
              <stop offset=".55" stopColor="#D9B45A" />
              <stop offset="1" stopColor="#B8913A" />
            </linearGradient>
            <linearGradient id="intro-sheen" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset=".5" stopColor="#fff" stopOpacity=".7" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <clipPath id="intro-slash-clip">
              <polygon points="25,19 76,84 76,102 66,102 25,57" />
            </clipPath>
          </defs>
          <polygon data-n-left points="2,32 25,19 25,102 2,102" fill="#fff" />
          <g data-n-slash>
            <polygon points="25,19 76,84 76,102 66,102 25,57" fill="url(#intro-gold)" />
            <g clipPath="url(#intro-slash-clip)">
              <rect data-n-sheen x="0" y="0" width="28" height="104" fill="url(#intro-sheen)" />
            </g>
          </g>
          <polygon data-n-right points="76,14 98,2 98,102 76,102" fill="#fff" />
        </svg>

        <div className="intro-words" dir="rtl">
          <span className="intro-mask">
            <span data-intro-word className="intro-name">مجموعة نصار</span>
          </span>
          <span className="intro-mask">
            <span data-intro-word className="intro-tag">للاستشارات وتطوير الأعمال</span>
          </span>
        </div>
        <span data-intro-rule className="intro-rule" />
      </div>
    </div>
  );
}
