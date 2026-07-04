import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice, discountPercent, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Stars } from "@/components/ui/Stars";
import { Img } from "@/components/ui/Img";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";

export function ProductCard({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const toggle = useWishlist((s) => s.toggle);
  const saved = useWishlist((s) => s.ids.includes(product.id));
  const off = discountPercent(product.price, product.compareAt);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="group relative"
    >
      <Link
        to={`/product/${product.slug}`}
        className="block overflow-hidden rounded-2xl bg-bone-deep dark:bg-ink-soft"
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <Img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />
          <div className="absolute left-3 top-3 flex gap-2">
            {product.tags.includes("new") && <Badge tone="ink">New</Badge>}
            {product.tags.includes("bestseller") && <Badge>Bestseller</Badge>}
            {product.tags.includes("limited") && <Badge tone="danger">Limited</Badge>}
            {off && <Badge tone="success">−{off}%</Badge>}
          </div>
        </div>
      </Link>

      <button
        onClick={() => toggle(product.id)}
        aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        className={cn(
          "absolute right-3 top-3 rounded-full bg-bone/90 p-2.5 shadow-md backdrop-blur transition-all hover:scale-110 dark:bg-ink/90 cursor-pointer",
          saved ? "text-danger" : "text-ink/60 dark:text-bone/70"
        )}
      >
        <Heart size={16} className={saved ? "fill-current" : ""} />
      </button>

      <button
        onClick={() => add(product.id)}
        aria-label={`Add ${product.name} to cart`}
        className="absolute bottom-[6.2rem] right-3 translate-y-2 rounded-full bg-ink p-3 text-bone opacity-0 shadow-lg transition-all duration-300 hover:bg-brass group-hover:translate-y-0 group-hover:opacity-100 dark:bg-bone dark:text-ink dark:hover:bg-brass dark:hover:text-white cursor-pointer"
      >
        <ShoppingBag size={16} />
      </button>

      <div className="pt-4">
        <div className="flex items-center justify-between gap-2">
          <Link
            to={`/product/${product.slug}`}
            className="font-ui text-sm font-bold leading-snug hover:text-brass"
          >
            {product.name}
          </Link>
        </div>
        <p className="mt-0.5 text-xs text-ink/50 dark:text-bone/50">{product.finish}</p>
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-ui text-sm font-bold">{formatPrice(product.price)}</span>
            {product.compareAt && (
              <span className="text-xs text-ink/40 line-through dark:text-bone/40">
                {formatPrice(product.compareAt)}
              </span>
            )}
          </div>
          <span className="flex items-center gap-1.5 text-xs text-ink/50 dark:text-bone/50">
            <Stars rating={product.rating} />
            {product.reviewCount}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
