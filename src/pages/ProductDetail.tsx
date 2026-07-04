import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { bySlug, products, reviews } from "@/data/products";
import { formatPrice, discountPercent, cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Stars } from "@/components/ui/Stars";
import { Img } from "@/components/ui/Img";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import NotFound from "./NotFound";

export default function ProductDetail() {
  const { slug } = useParams();
  const product = slug ? bySlug(slug) : undefined;
  useDocumentTitle(product?.name);
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const add = useCart((s) => s.add);
  const toggle = useWishlist((s) => s.toggle);
  const saved = useWishlist((s) => s.ids.includes(product?.id ?? ""));

  const related = useMemo(
    () =>
      product
        ? products
            .filter((p) => p.id !== product.id && (p.room === product.room || p.category === product.category))
            .slice(0, 4)
        : [],
    [product]
  );

  if (!product) return <NotFound />;

  const off = discountPercent(product.price, product.compareAt);
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const lowStock = product.stock <= 6;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-24 md:px-8 md:pt-32">
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-xs text-ink/50 dark:text-bone/50">
        <Link to="/" className="hover:text-brass">Home</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-brass">Shop</Link>
        <ChevronRight size={12} />
        <Link to={`/shop?category=${product.category}`} className="capitalize hover:text-brass">
          {product.category}
        </Link>
        <ChevronRight size={12} />
        <span className="text-ink dark:text-bone">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <motion.button
            layout
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? "Zoom out" : "Zoom in"}
            className={cn(
              "block w-full overflow-hidden rounded-[1.75rem] bg-bone-deep dark:bg-ink-soft",
              zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
            )}
          >
            <Img
              key={active}
              src={product.images[active]}
              alt={`${product.name}, view ${active + 1}`}
              eager
              className={cn(
                "aspect-[4/3] w-full object-cover transition-transform duration-500",
                zoomed && "scale-150"
              )}
            />
          </motion.button>
          <div className="mt-4 flex gap-3">
            {product.images.map((src, i) => (
              <button
                key={src}
                onClick={() => {
                  setActive(i);
                  setZoomed(false);
                }}
                aria-label={`Show view ${i + 1}`}
                className={cn(
                  "overflow-hidden rounded-xl border-2 transition-colors cursor-pointer",
                  i === active ? "border-brass" : "border-transparent opacity-70 hover:opacity-100"
                )}
              >
                <img src={src} alt="" className="h-20 w-24 object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            {product.tags.includes("bestseller") && <Badge>Bestseller</Badge>}
            {product.tags.includes("new") && <Badge tone="ink">New</Badge>}
            {product.tags.includes("limited") && <Badge tone="danger">Limited run</Badge>}
            <span className="font-ui text-[11px] uppercase tracking-[0.14em] text-ink/45 dark:text-bone/45">
              SKU {product.sku}
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-medium leading-tight md:text-5xl">
            {product.name}
          </h1>
          <div className="mt-3 flex items-center gap-3">
            <Stars rating={product.rating} />
            <a href="#reviews" className="text-sm text-ink/60 underline-offset-2 hover:text-brass hover:underline dark:text-bone/60">
              {product.rating} · {product.reviewCount} reviews
            </a>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-display text-3xl font-semibold">{formatPrice(product.price)}</span>
            {product.compareAt && (
              <>
                <span className="text-lg text-ink/40 line-through dark:text-bone/40">
                  {formatPrice(product.compareAt)}
                </span>
                <Badge tone="success">Save {off}%</Badge>
              </>
            )}
          </div>
          <p className={cn("mt-2 font-ui text-xs font-semibold", lowStock ? "text-danger" : "text-success")}>
            {lowStock ? `Only ${product.stock} left in this finish` : "In stock"} · {product.deliveryWeeks}
          </p>

          <p className="mt-6 leading-relaxed text-ink/70 dark:text-bone/70">{product.description}</p>

          <ul className="mt-6 space-y-2.5">
            {product.details.map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-sm text-ink/70 dark:text-bone/70">
                <span className="mt-2 h-1 w-4 shrink-0 bg-brass" aria-hidden="true" />
                {d}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center rounded-full border border-ink/20 dark:border-bone/25">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-3.5 hover:text-brass cursor-pointer"
              >
                <Minus size={15} />
              </button>
              <span className="w-8 text-center font-ui font-bold">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                aria-label="Increase quantity"
                className="p-3.5 hover:text-brass cursor-pointer"
              >
                <Plus size={15} />
              </button>
            </div>
            <Button variant="brass" size="lg" className="flex-1 basis-52" onClick={() => add(product.id, qty)}>
              Add to cart — {formatPrice(product.price * qty)}
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => toggle(product.id)}
              aria-pressed={saved}
              className={saved ? "border-danger text-danger hover:bg-danger hover:text-white" : ""}
            >
              <Heart size={16} className={saved ? "fill-current" : ""} />
              {saved ? "Saved" : "Save"}
            </Button>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-4 rounded-2xl border border-ink/8 p-5 sm:grid-cols-3 dark:border-bone/10">
            {[
              { Icon: Ruler, dt: "Dimensions", dd: `${product.dimensions.w} × ${product.dimensions.d} × ${product.dimensions.h} cm · ${product.weightKg} kg` },
              { Icon: Truck, dt: "Delivery", dd: "White-glove, assembled in your room, packaging removed" },
              { Icon: ShieldCheck, dt: "Warranty", dd: `${product.warrantyYears} years on structure & joinery` },
            ].map(({ Icon, dt, dd }) => (
              <div key={dt} className="flex gap-3">
                <Icon size={18} className="mt-0.5 shrink-0 text-brass" />
                <div>
                  <dt className="font-ui text-xs font-bold uppercase tracking-wider">{dt}</dt>
                  <dd className="mt-1 text-xs leading-relaxed text-ink/60 dark:text-bone/60">{dd}</dd>
                </div>
              </div>
            ))}
          </dl>

          <p className="mt-5 text-xs text-ink/50 dark:text-bone/50">
            Material: {product.material}. Finish shown: {product.finish}.
          </p>
        </div>
      </div>

      {productReviews.length > 0 && (
        <section id="reviews" className="mt-24 scroll-mt-28">
          <SectionHeader eyebrow="Verified reviews" title="From homes like yours" />
          <div className="grid gap-5 md:grid-cols-2">
            {productReviews.map((r) => (
              <figure key={r.id} className="rounded-2xl border border-ink/8 bg-bone-deep/60 p-7 dark:border-bone/10 dark:bg-ink-soft/60">
                <div className="flex items-center justify-between">
                  <Stars rating={r.rating} />
                  <time className="text-xs text-ink/45 dark:text-bone/45" dateTime={r.date}>
                    {new Date(r.date).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
                  </time>
                </div>
                <blockquote className="mt-4">
                  <p className="font-display text-lg">“{r.title}”</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65 dark:text-bone/65">{r.body}</p>
                </blockquote>
                <figcaption className="mt-4 font-ui text-xs font-bold">
                  {r.author} <span className="font-normal text-ink/50 dark:text-bone/50">· {r.location}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="mt-24">
        <SectionHeader eyebrow="Completes the room" title="Pairs well with" link="/shop" />
        <ProductGrid products={related} />
      </section>
    </div>
  );
}
