import { Link } from "react-router-dom";
import { categories } from "@/data/products";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Img } from "@/components/ui/Img";

export function CategoryGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <SectionHeader
        eyebrow="Shop by room"
        title="Every room, one standard"
        link="/collections"
        linkLabel="All collections"
      />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
        {categories.map((c, i) => (
          <Reveal key={c.key} delay={(i % 4) * 0.07}>
            <Link
              to={`/shop?category=${c.key}`}
              className="group block overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-square overflow-hidden">
                <Img
                  src={c.image}
                  alt={c.label}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <h3 className="font-display text-lg font-semibold text-bone md:text-xl">
                    {c.label}
                  </h3>
                  <p className="mt-0.5 hidden text-xs text-bone/75 md:block">{c.blurb}</p>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
