import { FC } from "react";
import { ArrowUpRight } from "lucide-react";
import { translations, type Locale } from "@/lib/i18n";
import { ContactForm } from "./ContactForm";
import SectionHeading from "@/components/ui/SectionHeading";
import { CONTACT, whatsappLink } from "@/content/contact";

const location = {
  address: { ar: "مول داون تاون، السادات، المنوفية، مصر", en: "Downtown Mall, Sadat, Monufia, Egypt" },
  mapEmbedUrl: "https://www.google.com/maps?q=30.3726356,30.4995043&z=15&output=embed",
  mapDirectionsUrl: "https://maps.app.goo.gl/PVMcd3pCUXV2y58d7",
};

type Props = { locale: Locale };

const Contact: FC<Props> = ({ locale }) => {
  const t = translations[locale];
  const isAr = locale === "ar";

  const items = [
    { label: isAr ? "واتساب" : "WhatsApp", value: CONTACT.phoneDisplay, href: whatsappLink(), ltr: true, external: true },
    { label: t.contact.labels.phone, value: CONTACT.phoneDisplay, href: `tel:${CONTACT.phone}`, ltr: true },
    { label: t.contact.labels.email, value: CONTACT.email, href: `mailto:${CONTACT.email}`, ltr: true },
  ];

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-[var(--color-surface)] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading id="contact-heading" title={t.contact.heading} sub={t.contact.subheading} />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <ul data-contact-list className="border-t border-[var(--color-line)]">
              {items.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between gap-4 border-b border-[var(--color-line)] py-5"
                  >
                    <span className="min-w-0">
                      <span className="block text-sm text-[var(--color-text-secondary)]">{item.label}</span>
                      <span dir={item.ltr ? "ltr" : undefined} className="tabular mt-1 block truncate font-display text-xl font-bold text-[var(--color-text-primary)] sm:text-2xl">
                        {item.value}
                      </span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--color-text-secondary)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:text-[var(--color-text-primary)] rtl:-scale-x-100 ltr:group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  </a>
                </li>
              ))}
              <li className="border-b border-[var(--color-line)] py-5">
                <span className="block text-sm text-[var(--color-text-secondary)]">{t.contact.labels.hours}</span>
                {t.contact.openHours.map((h) => (
                  <span key={h.days} className="mt-1 block leading-7 text-[var(--color-text-primary)]">
                    <b>{h.days}</b> · {h.hours}
                  </span>
                ))}
              </li>
              <li className="border-b border-[var(--color-line)] py-5">
                <span className="block text-sm text-[var(--color-text-secondary)]">{t.contact.labels.address}</span>
                <span className="mt-1 block font-bold leading-7 text-[var(--color-text-primary)]">{location.address[locale]}</span>
              </li>
            </ul>
          </div>

          <div data-contact-form className="rounded-2xl bg-[var(--color-background)] p-5 sm:p-8">
            <h3 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">
              {isAr ? "أرسل لنا رسالة" : "Send us a message"}
            </h3>
            <p className="mb-6 mt-1 text-sm text-[var(--color-text-secondary)]">
              {isAr ? "نرد خلال ساعات العمل. للرد الأسرع استخدم واتساب." : "We reply during working hours. For a faster answer, use WhatsApp."}
            </p>
            <ContactForm locale={locale} />
          </div>
        </div>

        <div data-contact-map className="relative mt-10 aspect-[4/3] w-full overflow-hidden rounded-2xl sm:aspect-[16/9] lg:aspect-auto lg:h-[420px]">
          <iframe
            src={location.mapEmbedUrl}
            title={t.contact.mapTitle}
            width="100%"
            height="100%"
            className="absolute inset-0 block h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            href={location.mapDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-5 start-5 hidden sm:inline-flex h-12 items-center gap-2 rounded-full bg-[var(--navy-800)] px-5 font-bold text-white transition-colors duration-300 hover:bg-[var(--navy-700)] dark:bg-[var(--gold-400)] dark:text-[var(--navy-950)] dark:hover:bg-[var(--gold-300)]"
          >
            {isAr ? "افتح الموقع في الخرائط" : "Open in Maps"}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <a
          href={location.mapDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex h-12 w-full justify-center sm:hidden items-center gap-2 rounded-full bg-[var(--navy-800)] px-5 font-bold text-white transition-colors duration-300 hover:bg-[var(--navy-700)] dark:bg-[var(--gold-400)] dark:text-[var(--navy-950)] dark:hover:bg-[var(--gold-300)]"
        >
          {isAr ? "افتح الموقع في الخرائط" : "Open in Maps"}
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
};

export default Contact;
