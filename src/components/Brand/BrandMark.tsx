import { FC, useId } from "react";
import type { Locale } from "@/lib/i18n";

type MarkProps = { className?: string; title?: string };

/** The "N" mark of the Nassar logo: two bars (currentColor) + gold diagonal. */
export const BrandMark: FC<MarkProps> = ({ className, title }) => {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 100 104"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e8cf8f" />
          <stop offset="0.55" stopColor="#d9b45a" />
          <stop offset="1" stopColor="#b8913a" />
        </linearGradient>
      </defs>
      <polygon data-mark="left" points="2,32 25,19 25,102 2,102" fill="currentColor" />
      <polygon data-mark="slash" points="25,19 76,84 76,102 66,102 25,57" fill={`url(#g${id})`} />
      <polygon data-mark="right" points="76,14 98,2 98,102 76,102" fill="currentColor" />
    </svg>
  );
};

type LockupProps = {
  locale: Locale;
  className?: string;
  markClassName?: string;
  tone?: "auto" | "light";
};

/** Mark + wordmark lockup used in the header and footer. */
export const BrandLockup: FC<LockupProps> = ({ locale, className = "", markClassName = "h-10 w-10", tone = "auto" }) => {
  const isAr = locale === "ar";
  const ink = tone === "light" ? "text-white" : "text-[var(--navy-800)] dark:text-white";
  const sub = tone === "light" ? "text-[var(--gold-300)]" : "text-[var(--color-accent-text)]";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <BrandMark className={`${markClassName} shrink-0 ${ink}`} />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.15rem] font-bold sm:text-[1.3rem] ${ink}`}>
          {isAr ? "مجموعة نصار" : "Nassar Group"}
        </span>
        <span className={`mt-1 text-[0.68rem] sm:text-xs ${sub}`}>
          {isAr ? "للاستشارات وتطوير الأعمال" : "Consulting & Business Development"}
        </span>
      </span>
    </span>
  );
};
