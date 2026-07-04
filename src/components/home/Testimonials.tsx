import { reviews } from "@/data/products";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Stars } from "@/components/ui/Stars";

export function Testimonials() {
  return (
    <section className="bg-bone-deep py-16 md:py-24 dark:bg-[#0a0e17]">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeader eyebrow="From our customers" title="Reviewed in real homes" />
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.slice(0, 3).map((r, i) => (
            <Reveal key={r.id} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-2xl border border-ink/8 bg-bone p-7 dark:border-bone/10 dark:bg-ink">
                <Stars rating={r.rating} />
                <blockquote className="mt-4 flex-1">
                  <p className="font-display text-lg leading-snug">“{r.title}”</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/60 dark:text-bone/60">
                    {r.body}
                  </p>
                </blockquote>
                <figcaption className="mt-6 border-t border-ink/8 pt-4 font-ui text-xs dark:border-bone/10">
                  <span className="font-bold">{r.author}</span>
                  <span className="text-ink/50 dark:text-bone/50"> · {r.location} · verified buyer</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
