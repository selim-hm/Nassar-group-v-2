import { FC, ReactNode } from "react";

type Props = {
  id?: string;
  title: ReactNode;
  sub?: ReactNode;
  /** "split": heading at the start, its sentence set against the far edge (desktop). */
  layout?: "stack" | "split" | "center";
  tone?: "default" | "light";
  className?: string;
  /** controls placed at the far end of the heading row (e.g. carousel arrows) */
  aside?: ReactNode;
};

/**
 * Editorial section opener: one large heading whose lines rise from a mask,
 * and at most one plain sentence. No rules, kickers or icons.
 */
const SectionHeading: FC<Props> = ({ id, title, sub, layout = "split", tone = "default", className = "", aside }) => {
  const light = tone === "light";
  const titleColor = light ? "text-white" : "text-[var(--color-text-primary)]";
  const subColor = light ? "text-white/70" : "text-[var(--color-text-secondary)]";
  const split = layout === "split";
  const center = layout === "center";

  return (
    <div
      className={`${split ? "grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16" : center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <h2
        id={id}
        data-split
        className={`${center ? "mx-auto" : ""} max-w-[16ch] font-display text-[2.15rem] font-black leading-[1.18] tracking-[-0.01em] sm:text-[2.8rem] lg:text-[3.4rem] ${titleColor}`}
      >
        {title}
      </h2>
      {(sub || aside) && (
        <div className={`flex flex-col gap-6 ${split ? "lg:items-end" : center ? "mt-5 items-center" : "mt-5"}`}>
          {sub && (
            <p data-rise className={`max-w-md text-base leading-8 sm:text-[1.05rem] ${subColor} ${split ? "lg:text-end" : ""}`}>
              {sub}
            </p>
          )}
          {aside}
        </div>
      )}
    </div>
  );
};

export default SectionHeading;
