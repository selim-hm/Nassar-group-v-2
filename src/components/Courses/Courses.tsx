"use client";

import { FC, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import Link from "next/link";
import { ArrowLeft, ArrowRight, FileDown, MessageCircle, ChevronDown } from "lucide-react";
import { programsCategories } from "@/content/programsData";
import { translations, bidiSafe, type Locale } from "@/lib/i18n";
import { whatsappLink } from "@/content/contact";
import SectionHeading from "@/components/ui/SectionHeading";

if (typeof window !== "undefined") gsap.registerPlugin(Flip);

type Props = { locale: Locale };

const INITIAL = 6;

const Courses: FC<Props> = ({ locale }) => {
  const t = translations[locale];
  const isArabic = locale === "ar";
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);

  const all = useMemo(
    () => programsCategories.flatMap((cat) => cat.programs.map((p) => ({ ...p, catId: cat.id, catName: isArabic ? cat.nameAr : cat.name }))),
    [isArabic]
  );
  const filtered = filter === "all" ? all : all.filter((p) => p.catId === filter);
  const visible = filter === "all" && !expanded ? filtered.slice(0, INITIAL) : filtered;
  const hiddenCount = filtered.length - visible.length;

  // Cards glide to their new places when the filter changes; new ones settle in.
  const capture = () => {
    const list = listRef.current;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    flipState.current = Flip.getState(list.querySelectorAll("[data-flip-id]"));
  };
  useLayoutEffect(() => {
    const state = flipState.current;
    if (!state) return;
    flipState.current = null;
    // a card still waiting for its scroll entrance is shown before it moves
    gsap.set(listRef.current?.querySelectorAll("[data-flip-id]") ?? [], { autoAlpha: 1, y: 0, rotate: 0 });
    Flip.from(state, {
      targets: listRef.current?.querySelectorAll("[data-flip-id]"),
      duration: 0.75,
      ease: "expo.inOut",
      stagger: 0.03,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "expo.out", stagger: 0.04 }),
    });
  }, [filter, expanded]);

  const tabs = [
    { id: "all", label: isArabic ? "كل البرامج" : "All programs", count: all.length },
    ...programsCategories.map((c) => ({ id: c.id, label: isArabic ? c.nameAr : c.name, count: c.programs.length })),
  ];

  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section id="courses" aria-labelledby="courses-heading" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading id="courses-heading" title={t.courses.heading} sub={t.courses.subheading} />

        <div
          role="tablist"
          aria-label={isArabic ? "تصفية البرامج حسب المجال" : "Filter programs by field"}
          className="scrollbar-hide -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {tabs.map((tab) => {
            const selected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  if (tab.id === filter) return;
                  capture();
                  setFilter(tab.id);
                }}
                className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-5 text-sm font-bold transition-colors duration-300 ${
                  selected
                    ? "border-[var(--navy-800)] bg-[var(--navy-800)] text-white dark:border-[var(--gold-400)] dark:bg-[var(--gold-400)] dark:text-[var(--navy-950)]"
                    : "border-[var(--color-line)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                }`}
              >
                {tab.label}
                <span className={`tabular text-xs ${selected ? "opacity-70" : "opacity-60"}`}>{tab.count}</span>
              </button>
            );
          })}
        </div>

        <ul ref={listRef} className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {visible.map((program) => {
            const title = bidiSafe(isArabic ? program.titleAr : program.title);
            const description = isArabic ? program.descriptionAr : program.description;
            const price = isArabic ? program.priceAr : program.price;
            return (
              <li key={program.slug} data-flip-id={program.slug}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-[var(--color-line)] bg-[var(--color-background)] p-6 transition-[translate,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[var(--color-text-secondary)]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-[var(--color-text-secondary)]">{program.catName}</span>
                    {program.isNew && (
                      <span className="text-xs font-bold text-[var(--color-accent-text)]">
                        {isArabic ? "جديد" : "New"}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-[1.35rem] font-bold leading-snug text-[var(--color-text-primary)]">
                    <Link href={program.route} className="after:absolute after:inset-0 after:rounded-2xl after:content-['']">
                      {title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-[0.95rem] leading-7 text-[var(--color-text-secondary)]">{description}</p>

                  <div className="mt-5 flex items-end justify-between gap-3 border-t border-[var(--color-line)] pt-4">
                    <div>
                      <p className="text-xs text-[var(--color-text-secondary)]">{isArabic ? "رسوم البرنامج" : "Program fee"}</p>
                      <p className="tabular font-display text-xl font-bold text-[var(--color-text-primary)]">{price}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-[var(--color-accent-text)]">
                      {isArabic ? "التفاصيل" : "Details"}
                      <Arrow className="h-4 w-4 transition-transform duration-300 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
                    </span>
                  </div>

                  <div className="relative z-10 mt-4 flex gap-2">
                    <a
                      href={whatsappLink(isArabic ? `أريد حجز مقعد في ${title}` : `I want to book a seat in ${title}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--navy-800)] text-sm font-bold text-white transition-colors duration-300 hover:bg-[var(--navy-700)] dark:bg-[var(--gold-400)] dark:text-[var(--navy-950)] dark:hover:bg-[var(--gold-300)]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t.ui.bookNow}
                    </a>
                    <a
                      href={program.pdfBrochure}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${isArabic ? "تحميل بروشور" : "Download brochure for"} ${title} (PDF)`}
                      title={isArabic ? "البروشور PDF" : "Brochure PDF"}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-text-primary)] transition-colors duration-300 hover:border-[var(--gold-400)] hover:text-[var(--color-accent-text)]"
                    >
                      <FileDown className="h-[18px] w-[18px]" />
                    </a>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        {hiddenCount > 0 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => {
                capture();
                setExpanded(true);
              }}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--color-line)] px-7 font-bold text-[var(--color-text-primary)] transition-colors duration-300 hover:border-[var(--gold-400)]"
            >
              {isArabic ? `عرض كل البرامج (${hiddenCount} أخرى)` : `Show all programs (${hiddenCount} more)`}
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Courses;
