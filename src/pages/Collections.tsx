import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { Reveal } from "@/components/ui/Reveal";
import { Img } from "@/components/ui/Img";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const rooms = [
  {
    key: "living",
    title: "The Living Room",
    copy: "Sofas that outlast their upholstery, tables that shrug off water rings, and light dimmed to conversation level.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80",
  },
  {
    key: "bedroom",
    title: "The Bedroom",
    copy: "Silent platform beds, breathing rattan wardrobes and cedar-lined storage built for humid coastal nights.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
  },
  {
    key: "dining",
    title: "The Dining Room",
    copy: "Single-slab tables photographed and approved by you before dispatch, with chairs woven to last a generation.",
    image: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=1400&q=80",
  },
  {
    key: "office",
    title: "The Study",
    copy: "Leather-inlaid desks and posture-tuned chairs for people who work long and hate looking like they do.",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80",
  },
  {
    key: "outdoor",
    title: "The Verandah",
    copy: "Grade-A teak that greets the monsoon like an old friend — silvering gracefully or oiled back to honey.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
  },
];

export default function Collections() {
  useDocumentTitle("Collections");
  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 md:px-8 md:pt-36">
      <p className="eyebrow mb-3">Collections</p>
      <h1 className="keyline font-display text-4xl font-medium md:text-6xl">Rooms, considered whole</h1>
      <p className="mt-6 max-w-lg text-sm leading-relaxed text-ink/60 dark:text-bone/60">
        Each collection is designed as a room, not a product list — pieces that share wood tones,
        hardware and proportions so anything you add later already belongs.
      </p>

      <div className="mt-14 space-y-8">
        {rooms.map((room, i) => {
          const count = products.filter((p) => p.room === room.key).length;
          return (
            <Reveal key={room.key} delay={0.05}>
              <Link
                to={`/shop?room=${room.key}`}
                className={`group grid items-center gap-6 overflow-hidden rounded-[2rem] bg-bone-deep md:grid-cols-2 dark:bg-ink-soft ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative overflow-hidden">
                  <Img
                    src={room.image}
                    alt={room.title}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05] md:aspect-[4/3]"
                  />
                </div>
                <div className="px-6 pb-8 md:px-12 md:py-12">
                  <p className="eyebrow mb-3">{count} pieces</p>
                  <h2 className="font-display text-3xl font-medium md:text-4xl">{room.title}</h2>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/60 dark:text-bone/60">
                    {room.copy}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 font-ui text-sm font-bold text-brass">
                    Explore the room
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
