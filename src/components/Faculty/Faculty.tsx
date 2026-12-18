"use client";

import Image from "next/image";
import { translations, type Locale } from "@/lib/i18n";
import SectionHeading from "@/components/ui/SectionHeading";

type Props = { locale: Locale };

const photos = [
  "/images/cp-logo.avif",
  "/images/pmp-logo.jpg",
  "/images/psp-logo.png",
  "/images/atd1-logo.png",
  "/images/hadaf.png",
  "/images/cipd-logo.png",
];

/** A tap spins the seal once, the card answers with a press and a gold ring. */
function celebrate(card: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const seal = card.querySelector<HTMLElement>("[data-seal]");
  const ring = card.querySelector<HTMLElement>("[data-seal-ring]");
  const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
  card.animate([{ transform: "scale(1)" }, { transform: "scale(0.95)" }, { transform: "scale(1)" }], { duration: 500, easing: ease });
  seal?.animate([{ transform: "rotate(0) scale(1)" }, { transform: "rotate(200deg) scale(1.12)" }, { transform: "rotate(360deg) scale(1)" }], { duration: 900, easing: ease });
  ring?.animate([{ transform: "scale(0.8)", opacity: 0.9 }, { transform: "scale(1.6)", opacity: 0 }], { duration: 800, easing: "ease-out" });
}

const Faculty = ({ locale }: Props) => {
  const t = translations[locale];

  return (
    <section id="faculty" aria-labelledby="faculty-heading" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading id="faculty-heading" layout="center" title={t.faculty.heading} sub={t.faculty.subheading} />

        <ul data-faculty className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {t.faculty.items.map((item, index) => (
            <li
              key={item.name}
              role="button"
              tabIndex={0}
              aria-label={`${item.name} — ${item.role}`}
              onClick={(e) => celebrate(e.currentTarget)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  celebrate(e.currentTarget);
                }
              }}
              className="group flex cursor-pointer select-none flex-col items-center rounded-[22px] border border-[var(--color-line)] bg-[var(--color-background)] p-4 text-center transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-[var(--gold-400)]/60 hover:shadow-[var(--shadow-card)] sm:p-5"
            >
              <span className="relative flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
                <span aria-hidden data-seal-ring className="absolute inset-0 rounded-full border-2 border-[var(--gold-400)] opacity-0" />
                <span data-seal className="flex h-full w-full items-center justify-center rounded-full bg-white p-2 ring-1 ring-[var(--color-line)]">
                <Image src={photos[index]} alt={`${item.name} logo`} width={96} height={96} className="h-full w-full rounded-full object-contain" />
                </span>
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[var(--color-text-primary)]">{item.name}</h3>
              <p className="mt-1 text-sm leading-6 text-[var(--color-text-secondary)]">{item.role}</p>
              <p dir="auto" className="mt-2 text-xs font-bold text-[var(--color-accent-text)]">{item.experience}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Faculty;
