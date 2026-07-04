import { Link } from "react-router-dom";
import { journal } from "@/data/journal";
import { Reveal } from "@/components/ui/Reveal";
import { Img } from "@/components/ui/Img";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function Journal() {
  useDocumentTitle("The Journal");
  const [lead, ...rest] = journal;
  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 md:px-8 md:pt-36">
      <p className="eyebrow mb-3">The Journal</p>
      <h1 className="keyline font-display text-4xl font-medium md:text-6xl">Notes from the workshop</h1>
      <p className="mt-6 max-w-lg text-sm leading-relaxed text-ink/60 dark:text-bone/60">
        Craft, materials and rooms — written by the people who build the furniture, not a content
        agency.
      </p>

      <Reveal className="mt-14">
        <Link
          to={`/journal/${lead.slug}`}
          className="group grid items-center gap-8 overflow-hidden rounded-[2rem] bg-bone-deep lg:grid-cols-2 dark:bg-ink-soft"
        >
          <div className="overflow-hidden">
            <Img
              src={lead.image}
              alt={lead.title}
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </div>
          <div className="px-6 pb-8 lg:px-12 lg:py-12">
            <p className="eyebrow mb-3">
              {lead.category} · {lead.readMinutes} min read
            </p>
            <h2 className="font-display text-2xl font-medium leading-tight group-hover:text-brass md:text-4xl">
              {lead.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/60 dark:text-bone/60">{lead.excerpt}</p>
            <time className="mt-6 block font-ui text-xs text-ink/45 dark:text-bone/45" dateTime={lead.date}>
              {new Date(lead.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
            </time>
          </div>
        </Link>
      </Reveal>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {rest.map((post, i) => (
          <Reveal key={post.slug} delay={(i % 3) * 0.08}>
            <Link to={`/journal/${post.slug}`} className="group block">
              <div className="overflow-hidden rounded-2xl">
                <Img
                  src={post.image}
                  alt={post.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
              </div>
              <p className="eyebrow mt-5">
                {post.category} · {post.readMinutes} min
              </p>
              <h2 className="mt-2 font-display text-xl font-medium leading-snug group-hover:text-brass">
                {post.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-sm text-ink/60 dark:text-bone/60">{post.excerpt}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
