import { FC } from "react";
import Image from "next/image";
import { translations, type Locale } from "@/lib/i18n";
import SectionHeading from "@/components/ui/SectionHeading";

type Props = { locale: Locale };

const images = [
  "/highlights/crop/faculty.jpg",
  "/highlights/crop/students.jpg",
  "/highlights/crop/smallBatch.jpg",
  "/highlights/crop/material.jpg",
  "/highlights/crop/fees.jpg",
  "/highlights/crop/safe.jpg",
];

const Highlights: FC<Props> = ({ locale }) => {
  const t = translations[locale];

  return (
    <section id="highlights" aria-labelledby="highlights-heading" className="bg-[var(--color-surface)] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading id="highlights-heading" title={t.highlightsHeading} />

        <ul data-highlights className="mt-14 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {t.highlights.map((item, index) => (
            <li key={item.text} data-highlight className="group">
              {/* photographs cropped inside their original decorative frame */}
              <div className="relative aspect-[1184/906] overflow-hidden rounded-2xl bg-[var(--navy-900)]">
                <Image
                  src={images[index]}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="tabular text-sm font-bold text-[var(--color-accent-text)]">{String(index + 1).padStart(2, "0")}</span>
                <p className="font-display text-lg font-bold leading-snug text-[var(--color-text-primary)] sm:text-xl">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Highlights;
