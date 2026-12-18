import { FC, useId } from "react";

type Props = { className?: string; strength?: "soft" | "strong" };

/**
 * The gold diagonal of the "N", drawn as a hairline band at page scale.
 * Hairlines keep the gold clean on navy (a low-alpha fill turns olive).
 */
const SlashMotif: FC<Props> = ({ className = "", strength = "soft" }) => {
  const id = useId().replace(/:/g, "");
  const fillTop = strength === "strong" ? 0.16 : 0.09;
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className={className}>
      <defs>
        <linearGradient id={`f${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9b45a" stopOpacity={fillTop} />
          <stop offset="1" stopColor="#d9b45a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8cf8f" stopOpacity="0.9" />
          <stop offset="0.7" stopColor="#d9b45a" stopOpacity="0.35" />
          <stop offset="1" stopColor="#d9b45a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points="0,0 40,0 100,100 60,100" fill={`url(#f${id})`} />
      <line x1="0" y1="0" x2="60" y2="100" stroke={`url(#s${id})`} strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
      <line x1="40" y1="0" x2="100" y2="100" stroke={`url(#s${id})`} strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
    </svg>
  );
};

export default SlashMotif;
