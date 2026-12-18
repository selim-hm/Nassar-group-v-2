import { translations, type Locale } from "@/lib/i18n";
import SectionHeading from "@/components/ui/SectionHeading";

type Props = { locale: Locale };

type Item = { name: string; message: string };

function QuoteCard({ item, hidden }: { item: Item; hidden?: boolean }) {
  const [name, role] = item.name.split(" — ");
  return (
    <li aria-hidden={hidden || undefined} className="me-5 w-[300px] shrink-0 sm:w-[400px]">
      <figure className="flex h-full flex-col rounded-2xl border border-[var(--color-line)] bg-[var(--color-background)] p-6 transition-[translate,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[var(--gold-400)] sm:p-8">
        <svg aria-hidden viewBox="0 0 32 24" className="h-6 w-8 text-[var(--gold-400)] rtl:-scale-x-100">
          <path
            fill="currentColor"
            d="M0 24V14.2C0 6.6 4.4 1.6 12.2 0l1.4 3.2C9.4 4.6 7.3 7.3 7 11h6v13H0Zm18 0V14.2C18 6.6 22.4 1.6 30.2 0l1.4 3.2c-4.2 1.4-6.3 4.1-6.6 7.8h6v13H18Z"
          />
        </svg>
        <blockquote className="mt-5 flex-1 text-[1.05rem] leading-8 text-[var(--color-text-primary)] sm:text-lg sm:leading-9">
          {item.message}
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-3 border-t border-[var(--color-line)] pt-5">
          <span aria-hidden className="h-9 w-[3px] shrink-0 rounded-full bg-[var(--gold-400)]" />
          <span className="text-[0.95rem] leading-6">
            <span className="block font-bold text-[var(--color-text-primary)]">{name}</span>
            {role && <span className="block text-sm text-[var(--color-text-secondary)]">{role}</span>}
          </span>
        </figcaption>
      </figure>
    </li>
  );
}

/** One row of testimonial cards drifting sideways; hover or focus pauses it. */
const Testimonials = ({ locale }: Props) => {
  const t = translations[locale];
  const isArabic = locale === "ar";
  const items: readonly Item[] = t.testimonials.items;

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="overflow-hidden bg-[var(--color-surface)] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          id="testimonials-heading"
          title={t.testimonials.heading}
          sub={t.testimonials.subheading}
        />
      </div>

      <div data-testimonials dir="ltr" className="mt-14 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <div className="marquee overflow-hidden py-1">
          <ul aria-label={t.testimonials.heading} dir={isArabic ? "rtl" : "ltr"} className="marquee-track testimonial-track flex items-stretch">
            {[...items, ...items].map((item, i) => (
              <QuoteCard key={`${item.name}-${i}`} item={item} hidden={i >= items.length} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
