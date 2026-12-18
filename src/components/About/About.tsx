import { FC } from "react";
import Image from "next/image";
import { translations, type Locale } from "@/lib/i18n";

type Props = { locale: Locale };

const About: FC<Props> = ({ locale }) => {
  const t = translations[locale];
  const points = t.about.bulletPoints;
  const guarantee = points[points.length - 1];
  const [gLabel, gText] = guarantee.includes(":") ? guarantee.split(/:\s*/, 2) : ["", guarantee];
  const regular = points.slice(0, -1);

  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <h2 id="about-heading" data-split className="font-display text-lg font-bold text-[var(--color-accent-text)] sm:text-xl">
          {t.about.title}
        </h2>
        {/* The statement is the section: it lights up as it is read */}
        <p
          data-read
          className="mt-6 max-w-5xl font-display text-[1.65rem] font-bold leading-[1.55] text-[var(--color-text-primary)] sm:text-[2.2rem] lg:text-[2.6rem]"
        >
          {t.about.description}
        </p>

        <div className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div data-about-photo className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            {/* The source art carries its own decorative frame: crop into the photograph */}
            <Image
              src="/about/about30.png"
              alt={t.about.imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 92vw"
              className="scale-[1.32] object-cover object-[50%_52%]"
            />
          </div>

          <div className="flex flex-col">
            <ul data-about-list className="border-t border-[var(--color-line)]">
              {regular.map((item) => (
                <li key={item} className="border-b border-[var(--color-line)] py-4 text-[1.02rem] leading-7 text-[var(--color-text-primary)]">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <p data-about-guarantee className="rounded-2xl bg-[var(--navy-900)] p-6 leading-8 text-white/85">
                {gLabel && <strong className="block font-display text-xl text-[var(--gold-300)]">{gLabel}</strong>}
                {gText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
