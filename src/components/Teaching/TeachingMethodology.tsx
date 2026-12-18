"use client";

import Image from "next/image";
import { translations, type Locale } from "@/lib/i18n";
import SectionHeading from "@/components/ui/SectionHeading";
import SlashMotif from "@/components/Brand/SlashMotif";

type Props = { locale: Locale };

// One photograph per step; the frame changes as each step is read.
const frames = [
  "/highlights/crop/students.jpg",
  "/highlights/crop/material.jpg",
  "/highlights/crop/smallBatch.jpg",
  "/highlights/crop/faculty.jpg",
  "/highlights/crop/safe.jpg",
  "/highlights/crop/fees.jpg",
];

const TeachingMethodology = ({ locale }: Props) => {
  const t = translations[locale];
  const isArabic = locale === "ar";
  const num = (i: number) => (i + 1).toLocaleString(isArabic ? "ar-EG" : "en-US", isArabic ? undefined : { minimumIntegerDigits: 2 });

  return (
    <section
      id="methodology"
      aria-labelledby="methodology-heading"
      className="relative isolate overflow-clip bg-[var(--navy-900)] py-24 text-white sm:py-32"
    >
      <div aria-hidden className="absolute -top-20 end-[-4%] -z-10 h-[140%] w-[30%] min-w-[180px]">
        <SlashMotif className="h-full w-full" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading id="methodology-heading" tone="light" title={t.methodology.heading} sub={t.methodology.subheading} />

        <div data-chapters className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          {/* Sticky frame: the photograph of the step being read */}
          <div className="hidden lg:block">
            <div className="sticky top-[calc(var(--header-h)+2rem)]">
              <div data-chapter-window className="relative aspect-[1184/906] w-full overflow-hidden rounded-2xl bg-[var(--navy-800)]">
                {frames.slice(0, t.methodology.items.length).map((src, i) => (
                  <div key={src} data-chapter-frame className="absolute inset-0" style={{ opacity: i === 0 ? 1 : 0 }}>
                    <Image src={src} alt="" fill sizes="40vw" className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <ol className="relative">
            <span aria-hidden className="absolute inset-y-0 start-0 hidden w-px bg-white/10 lg:block" />
            <span
              aria-hidden
              data-chapter-meter
              className="absolute inset-y-0 start-0 hidden w-px origin-top bg-[var(--gold-400)] lg:block"
              style={{ transform: "scaleY(0)" }}
            />
            {t.methodology.items.map((item, index) => (
              <li
                key={item.title}
                data-chapter
                data-active={index === 0 ? "" : undefined}
                className="grid grid-cols-[auto_1fr] gap-x-6 border-b border-white/10 py-8 first:pt-0 lg:min-h-[36svh] lg:border-0 lg:py-10 lg:ps-10 lg:first:pt-10"
              >
                <span className="chapter-num tabular font-display text-2xl font-black text-white/35 transition-colors duration-500 sm:text-3xl">
                  {num(index)}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold leading-snug sm:text-[1.9rem]">{item.title}</h3>
                  <p className="mt-3 max-w-md text-[1.02rem] leading-8 text-white/70">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default TeachingMethodology;
