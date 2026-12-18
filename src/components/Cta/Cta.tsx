import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { translations, type Locale } from "@/lib/i18n";
import { CONTACT, whatsappLink } from "@/content/contact";

type Props = { locale: Locale };

/** Closing statement: the line set large, one action beside it. */
const Cta = ({ locale }: Props) => {
  const t = translations[locale];
  const isArabic = locale === "ar";
  const Arrow = isArabic ? ArrowUpLeft : ArrowUpRight;

  return (
    <section aria-labelledby="cta-heading" className="relative isolate overflow-hidden border-t border-[var(--color-line)] bg-[var(--color-background)] py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
        <div>
          <h2
            id="cta-heading"
            data-cta-heading
            className="max-w-[14ch] font-display text-[2.6rem] font-black leading-[1.12] tracking-[-0.015em] text-[var(--color-text-primary)] sm:text-6xl lg:text-[5.2rem]"
          >
            {t.ctaSection.heading}
          </h2>
          <p data-rise className="mt-6 max-w-lg text-lg leading-8 text-[var(--color-text-secondary)]">
            {t.ctaSection.subheading}
          </p>
        </div>

        <div data-rise className="flex flex-col gap-4 lg:items-end">
          <a
            href={whatsappLink(isArabic ? "مرحباً، أرغب في استشارة لاختيار المسار المناسب" : "Hello, I'd like advice on choosing the right track")}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            className="group inline-flex h-16 items-center justify-center gap-3 rounded-full bg-[var(--navy-800)] ps-9 pe-3 text-lg font-bold text-white transition-colors duration-300 hover:bg-[var(--navy-700)] dark:bg-[var(--gold-400)] dark:text-[var(--navy-950)] dark:hover:bg-[var(--gold-300)]"
          >
            {t.cta.secondaryAction}
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--gold-400)] text-[var(--navy-950)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 dark:bg-[var(--navy-950)] dark:text-[var(--gold-300)]">
              <Arrow className="h-5 w-5" />
            </span>
          </a>
          <a href={`tel:${CONTACT.phone}`} className="link-draw self-center pb-0.5 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] lg:self-end">
            {t.cta.primaryAction} <span dir="ltr" className="tabular">{CONTACT.phoneDisplay}</span>
          </a>
        </div>
      </div>

    </section>
  );
};

export default Cta;
