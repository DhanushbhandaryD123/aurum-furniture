import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { bySlugJournal, journal } from "@/data/journal";
import { Img } from "@/components/ui/Img";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import NotFound from "./NotFound";

export default function JournalPost() {
  const { slug } = useParams();
  const post = slug ? bySlugJournal(slug) : undefined;
  useDocumentTitle(post?.title);
  if (!post) return <NotFound />;

  const more = journal.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="mx-auto max-w-3xl px-4 pb-20 pt-28 md:pt-36">
      <Link
        to="/journal"
        className="inline-flex items-center gap-2 font-ui text-sm font-semibold text-ink/60 hover:text-brass dark:text-bone/60"
      >
        <ArrowLeft size={15} /> The Journal
      </Link>
      <p className="eyebrow mt-8">
        {post.category} · {post.readMinutes} min read ·{" "}
        {new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
      </p>
      <h1 className="keyline mt-4 font-display text-3xl font-medium leading-tight md:text-5xl">
        {post.title}
      </h1>
      <div className="mt-10 overflow-hidden rounded-[2rem]">
        <Img src={post.image} alt={post.title} eager className="aspect-[16/9] w-full object-cover" />
      </div>
      <div className="mt-10 space-y-6 text-base leading-relaxed text-ink/75 md:text-lg dark:text-bone/75">
        {post.body.map((para) => (
          <p key={para.slice(0, 24)}>{para}</p>
        ))}
      </div>

      <div className="mt-16 border-t border-ink/8 pt-10 dark:border-bone/10">
        <p className="eyebrow mb-6">Keep reading</p>
        <div className="grid gap-6 sm:grid-cols-2">
          {more.map((p) => (
            <Link key={p.slug} to={`/journal/${p.slug}`} className="group block">
              <div className="overflow-hidden rounded-2xl">
                <Img
                  src={p.image}
                  alt={p.title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
              </div>
              <h2 className="mt-3 font-display text-lg font-medium leading-snug group-hover:text-brass">
                {p.title}
              </h2>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
