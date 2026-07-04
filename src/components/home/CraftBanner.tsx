import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Img } from "@/components/ui/Img";
import { Button } from "@/components/ui/Button";

const steps = [
  { n: "Season", copy: "Slabs air-dry in our Udupi yard for three full years before a single cut." },
  { n: "Join", copy: "Mortise, tenon and hide glue. Not one structural screw in the whole catalogue." },
  { n: "Finish", copy: "Hand-rubbed oils and waxes that repair with a cloth, not a workshop visit." },
];

export function CraftBanner() {
  return (
    <section className="bg-ink text-bone dark:bg-[#0a0e17]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 md:grid-cols-2 md:px-8 md:py-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem]">
            <Img
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80"
              alt="A craftsman hand-planing a teak slab in the Aurum & Ash workshop"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-1 bg-brass" aria-hidden="true" />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow mb-4">The workshop</p>
            <h2 className="font-display text-3xl font-medium leading-tight md:text-5xl">
              Slow is a feature,
              <br />
              not a delay.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-bone/65">
              A Kanmani sofa takes eleven days of bench time. A Malpe table waits three years
              before it becomes a table at all. We publish our lead times honestly because the
              alternative — rushing wood — is how furniture ends up in landfill.
            </p>
          </Reveal>
          <div className="mt-10 space-y-6">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.1}>
                <div className="flex gap-5 border-l-2 border-brass/40 pl-5">
                  <div>
                    <h3 className="font-ui text-sm font-bold uppercase tracking-[0.16em] text-brass">
                      {s.n}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-bone/65">{s.copy}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <Link to="/about" className="mt-10 inline-block">
              <Button variant="brass" size="lg">
                Inside the workshop <ArrowRight size={16} />
              </Button>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
