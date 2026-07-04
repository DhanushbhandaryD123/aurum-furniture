import { Link } from "react-router-dom";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5" aria-label="Aurum & Ash — home">
      <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
        <rect width="64" height="64" rx="14" className="fill-ink dark:fill-bone" />
        <path
          d="M20 46 L32 16 L44 46"
          fill="none"
          stroke="#B8894F"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="25" y1="36" x2="39" y2="36" strokeWidth="3.4" strokeLinecap="round" className="stroke-bone dark:stroke-ink" />
      </svg>
      <span
        className={`font-display text-lg font-semibold tracking-wide ${
          light ? "text-bone" : "text-ink dark:text-bone"
        }`}
      >
        Aurum <span className="text-brass">&amp;</span> Ash
      </span>
    </Link>
  );
}
