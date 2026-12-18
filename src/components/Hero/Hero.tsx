import { FC } from "react";
import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";
import { translations, type Locale } from "@/lib/i18n";
import { CONTACT, whatsappLink } from "@/content/contact";
import SlashMotif from "@/components/Brand/SlashMotif";

type Props = { locale: Locale };

export const accreditationLogos = [
  { src: "/images/cp-logo.avif", alt: "SHRM-CP" },
  { src: "/images/scp-logo.avif", alt: "SHRM-SCP" },
  { src: "/images/pmp-logo.jpg", alt: "PMP" },
  { src: "/images/CAPM-logo.png", alt: "CAPM" },
  { src: "/images/psp-logo.png", alt: "ASIS PSP" },
  { src: "/images/cpp-logo.png", alt: "ASIS CPP" },
  { src: "/images/aptd-logo.png", alt: "ATD APTD" },
  { src: "/images/cptd-logo.png", alt: "ATD CPTD" },
  { src: "/images/cipd-logo.png", alt: "CIPD" },
  { src: "/images/hadaf.png", alt: "HRDF — هدف" },
];

const Hero: FC<Props> = ({ locale }) => {
  const isArabic = locale === "ar";
  const t = translations[locale];
  const [lead, rest] = t.hero.heading.split(" — ");

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[var(--color-background)] text-[var(--color-text-primary)]"
    >
      {/* Brand slash: the gold diagonal of the N, scaled to the page */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div data-hero-slash className="absolute -top-[6%] end-[-18%] h-[115%] w-[48%] origin-top opacity-60 lg:end-auto lg:start-[34%] lg:w-[26%] lg:min-w-[160px] lg:opacity-100">
          <SlashMotif strength="strong" className="h-full w-full" />
        </div>
      </div>

      <div className="mx-auto grid min-h-[calc(100svh-6rem)] max-w-7xl items-center gap-6 px-5 pb-10 pt-[calc(var(--header-h)+2rem)] sm:px-6 lg:min-h-0 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-12 lg:pb-0 lg:pt-[calc(var(--header-h)+5.5rem)]">
        <div data-hero-copy className="relative z-10 self-center lg:self-start">
          {/* phones and tablets: the brand N draws itself once the opening title has parted */}
          <svg data-hero-n viewBox="0 0 100 104" aria-hidden="true" className="mb-8 h-auto w-[72px] overflow-visible sm:w-[88px] lg:hidden">
            <defs>
              <linearGradient id="hero-n-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#E8CF8F" />
                <stop offset=".55" stopColor="#D9B45A" />
                <stop offset="1" stopColor="#B8913A" />
              </linearGradient>
            </defs>
            <polygon data-hero-n-left points="2,32 25,19 25,102 2,102" className="fill-[var(--navy-800)] dark:fill-white" />
            <polygon data-hero-n-slash points="25,19 76,84 76,102 66,102 25,57" fill="url(#hero-n-gold)" />
            <polygon data-hero-n-right points="76,14 98,2 98,102 76,102" className="fill-[var(--navy-800)] dark:fill-white" />
          </svg>
          <h1
            id="hero-heading"
            data-hero-heading
            className={`font-display font-black ${isArabic ? "text-[2.2rem] leading-[1.25] sm:text-[2.8rem] lg:text-[3.1rem] xl:text-[3.4rem]" : "text-[1.75rem] leading-[1.15] sm:text-[2.5rem] lg:text-[2.6rem] xl:text-[2.85rem]"}`}
          >
            <span className="block">{lead}</span>
            {rest && <span className={`mt-4 block font-bold leading-snug text-[var(--color-accent-text)] ${isArabic ? "text-[1.3rem] sm:text-[1.6rem] lg:text-[1.75rem]" : "text-[1.05rem] sm:text-[1.35rem] lg:text-[1.4rem]"}`}>{rest}</span>}
          </h1>

          <p data-hero-sub className="mt-6 max-w-xl text-base leading-8 text-[var(--color-text-secondary)] sm:text-lg">
            {t.hero.subheading}
          </p>

          <div data-hero-cta className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink(isArabic ? "مرحباً، أرغب في حجز استشارة لاختيار البرنامج المناسب" : "Hello, I'd like a consultation to choose the right program")}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[var(--gold-400)] px-8 text-base font-bold text-[var(--navy-950)] transition-colors duration-300 hover:bg-[var(--gold-300)]"
            >
              <MessageCircle className="h-5 w-5" />
              {t.cta.secondaryAction}
            </a>
            <a
              href={`tel:${CONTACT.phone}`}
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-[var(--color-line)] px-7 text-base font-bold text-[var(--color-text-primary)] transition-colors duration-300 hover:border-[var(--color-text-primary)]"
            >
              <Phone className="h-5 w-5" />
              {t.cta.primaryAction}
            </a>
          </div>
        </div>

        {/* the portrait stands beside the words on wide screens; phones get the drawn N instead */}
        <div data-hero-portrait className="relative mx-auto hidden w-full [clip-path:inset(-50%_-50%_0_-50%_round_0_0_1.75rem_1.75rem)] lg:block lg:-mb-[calc(min(70svh,620px)*0.21)] lg:h-[min(70svh,620px)] lg:max-w-[540px] lg:-translate-y-[21%]">
          {/* the arch follows the theme: ivory and gold by day, navy and gold by night */}
          <div aria-hidden data-hero-plinth className="hero-arch absolute inset-x-[3%] bottom-0 top-[13%]">
            <span className="hero-arch-line" />
          </div>
          <Image
            data-hero-figure
            src="/hero/h1.png"
            alt={isArabic ? "مدرب من مجموعة نصار يحمل كتاباً" : "Nassar Group instructor holding a book"}
            fill
            priority
            sizes="40vw"
            className="object-contain object-bottom"
          />
        </div>
      </div>

      {/* Credential strip */}
      <div className="relative overflow-hidden border-t border-[var(--color-line)] bg-[var(--color-surface)]">
        <div data-hero-strip className="py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-5 sm:px-6 lg:flex-row lg:gap-8">
          <p className="shrink-0 text-sm text-[var(--color-text-secondary)]">{t.hero.trustLabel}</p>
          <div className="marquee relative w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" dir="ltr">
            <ul className="marquee-track flex items-center gap-4">
              {[...accreditationLogos, ...accreditationLogos].map((logo, i) => (
                <li
                  key={`${logo.alt}-${i}`}
                  aria-hidden={i >= accreditationLogos.length}
                  className="flex h-14 w-24 shrink-0 items-center justify-center rounded-lg border border-[var(--color-line)] bg-white p-2"
                >
                  <Image src={logo.src} alt={i >= accreditationLogos.length ? "" : logo.alt} width={88} height={48} className="h-full w-auto object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
