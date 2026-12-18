import { FC } from "react";
import Link from "next/link";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { socialIconMap } from "@/lib/socialIconMap";
import { translations, type Locale } from "@/lib/i18n";
import type { ThemeMode } from "@/lib/prefs";
import { BrandLockup } from "@/components/Brand/BrandMark";
import { programsCategories } from "@/content/programsData";
import { CONTACT, whatsappLink } from "@/content/contact";
import SlashMotif from "@/components/Brand/SlashMotif";

type Props = { locale: Locale; theme: ThemeMode };

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/nassar.advisory.group/" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61596835031712" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/nassaradvisory/" },
];

const Footer: FC<Props> = ({ locale }) => {
  const t = translations[locale];
  const isAr = locale === "ar";
  const linkClass = "text-white/70 transition-colors duration-300 hover:text-[var(--gold-300)]";

  return (
    <footer className="relative isolate overflow-hidden bg-[var(--navy-950)] text-white">
      <div aria-hidden className="absolute -bottom-24 start-[-4%] -z-10 h-[130%] w-[24%] min-w-[160px]">
        <SlashMotif className="h-full w-full" />
      </div>
      <div data-footer-cols className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-6 grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <BrandLockup locale={locale} tone="light" markClassName="h-11 w-11" />
          <p className="mt-5 max-w-xs leading-7 text-white/70">{t.footer.description}</p>
          <ul className="mt-6 flex gap-2">
            {socials.map((s) => {
              const Icon = socialIconMap[s.label];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors duration-300 hover:border-[var(--gold-400)] hover:text-[var(--gold-300)]"
                  >
                    {Icon && <Icon className="h-5 w-5" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label={t.footer.quickLinks}>
          <h2 className="font-display text-lg font-bold text-[var(--gold-300)]">{t.footer.quickLinks}</h2>
          <ul className="mt-4 space-y-2.5">
            {t.navItems.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>{link.label}</a>
              </li>
            ))}
            <li>
              <Link href="/terms" className={linkClass}>{t.ui.termsLink}</Link>
            </li>
          </ul>
        </nav>

        <nav aria-label={isAr ? "البرامج" : "Programs"}>
          <h2 className="font-display text-lg font-bold text-[var(--gold-300)]">{isAr ? "المجالات" : "Fields"}</h2>
          <ul className="mt-4 space-y-2.5">
            {programsCategories.map((c) => (
              <li key={c.id}>
                <Link href={c.programs[0].route} className={linkClass}>{isAr ? c.nameAr : c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 lg:col-span-1">
          <h2 className="font-display text-lg font-bold text-[var(--gold-300)]">{t.footer.connect}</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 ${linkClass}`}>
                <MessageCircle className="h-4 w-4 text-[var(--gold-400)]" />
                <span dir="ltr" className="tabular">{CONTACT.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={`tel:${CONTACT.phone}`} className={`inline-flex items-center gap-2 ${linkClass}`}>
                <Phone className="h-4 w-4 text-[var(--gold-400)]" />
                {t.cta.primaryAction}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className={`inline-flex items-center gap-2 ${linkClass}`}>
                <Mail className="h-4 w-4 text-[var(--gold-400)]" />
                <span dir="ltr">{CONTACT.email}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>{t.footer.rights}</p>
          <p>{t.footer.developer}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
