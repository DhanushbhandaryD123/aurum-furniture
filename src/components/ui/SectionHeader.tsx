import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function SectionHeader({
  eyebrow,
  title,
  link,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  link?: string;
  linkLabel?: string;
}) {
  return (
    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
      <div>
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h2 className="keyline font-display text-3xl font-medium leading-tight md:text-5xl">
          {title}
        </h2>
      </div>
      {link && (
        <Link
          to={link}
          className="group inline-flex items-center gap-2 font-ui text-sm font-semibold text-ink/70 transition-colors hover:text-brass dark:text-bone/70"
        >
          {linkLabel ?? "View all"}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </Reveal>
  );
}
