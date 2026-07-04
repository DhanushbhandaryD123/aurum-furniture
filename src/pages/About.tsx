import { Reveal } from "@/components/ui/Reveal";
import { Img } from "@/components/ui/Img";
import { Newsletter } from "@/components/home/Newsletter";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const values = [
  {
    title: "Solid, or not at all",
    copy: "No veneer over particleboard, no 'engineered wood'. If a surface looks like teak, it is teak all the way through — repairable, refinishable, inheritable.",
  },
  {
    title: "Honest lead times",
    copy: "A bench-made sofa takes eleven days of labour. We publish that number instead of hiding it, because the alternative is a factory line we'd have to apologise for.",
  },
  {
    title: "Repair before replace",
    copy: "We re-weave cane, re-oil slabs and replace wool panels for the life of the piece. The best thing for the planet is furniture that never becomes waste.",
  },
  {
    title: "Priced without theatre",
    copy: "No fake MRPs, no perpetual 70%-off sales. When a piece is discounted, it's because a material cost genuinely dropped — and we say which one.",
  },
];

const milestones = [
  ["2019", "Two benches, one shed in Udupi. First Kanmani sofa sold to a neighbour."],
  ["2021", "The three-year slab yard begins — capital locked in wood, on purpose."],
  ["2023", "10,000th delivery. Repair-for-life programme made official."],
  ["2025", "The 25-year structural warranty extends to every piece in the catalogue."],
  ["2026", "Workshop expands to 42 makers. Still one shed, considerably longer."],
];

export default function About() {
  useDocumentTitle("Our story");
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-28 md:px-8 md:pt-36">
        <p className="eyebrow mb-3">Our story</p>
        <h1 className="keyline max-w-3xl font-display text-4xl font-medium leading-tight md:text-6xl">
          We build the furniture your grandchildren will argue over.
        </h1>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem]">
              <Img
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1400&q=80"
                alt="Hands planing a slab of teak in the Aurum & Ash workshop"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
          <div className="space-y-5 text-base leading-relaxed text-ink/70 md:text-lg dark:text-bone/70">
            <Reveal>
              <p>
                Aurum &amp; Ash began in 2019 in a rented shed outside Udupi, with two workbenches, a
                borrowed planer, and a conviction that felt almost old-fashioned: that furniture
                should be the slowest-moving thing a family owns.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                The name is the recipe. <em className="text-brass not-italic font-semibold">Aurum</em> — gold — for
                the unlacquered brass we cast into every pull, leveller and inlay, left bare so it
                can record its years of use. <em className="font-semibold">Ash</em> for the timber, and for the
                patience: slabs stand in our yard for three full years before they are allowed to
                become anything.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                Today forty-two makers build every piece in the catalogue by hand, and each one
                leaves the workshop with a 25-year structural warranty — not as marketing, but as
                the plainest way we know to say what we believe: this will hold.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-bone-deep py-16 md:py-24 dark:bg-[#0a0e17]">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <Reveal>
            <p className="eyebrow mb-3">What we refuse to compromise</p>
            <h2 className="keyline font-display text-3xl font-medium md:text-5xl">Four working rules</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 2) * 0.1}>
                <div className="h-full rounded-2xl border border-ink/8 bg-bone p-8 dark:border-bone/10 dark:bg-ink">
                  <h3 className="font-display text-xl font-semibold">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/60 dark:text-bone/60">{v.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <Reveal>
          <p className="eyebrow mb-3">Since 2019</p>
          <h2 className="keyline font-display text-3xl font-medium md:text-5xl">The short version</h2>
        </Reveal>
        <ol className="mt-12 space-y-0">
          {milestones.map(([year, copy], i) => (
            <Reveal key={year} delay={i * 0.05}>
              <li className="grid grid-cols-[5rem_1fr] gap-6 border-t border-ink/8 py-6 md:grid-cols-[8rem_1fr] dark:border-bone/10">
                <span className="font-display text-2xl font-semibold text-brass">{year}</span>
                <p className="self-center text-sm leading-relaxed text-ink/70 md:text-base dark:text-bone/70">
                  {copy}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <Newsletter />
    </>
  );
}
