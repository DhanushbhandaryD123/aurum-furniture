import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useWishlist } from "@/store/wishlist";
import { products } from "@/data/products";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function Wishlist() {
  useDocumentTitle("Your wishlist");
  const ids = useWishlist((s) => s.ids);
  const saved = products.filter((p) => ids.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 md:px-8 md:pt-36">
      <p className="eyebrow mb-3">Saved pieces</p>
      <h1 className="keyline font-display text-4xl font-medium md:text-6xl">Your wishlist</h1>

      {saved.length === 0 ? (
        <div className="mt-16 flex flex-col items-center rounded-[2rem] border border-dashed border-ink/20 py-24 text-center dark:border-bone/20">
          <span className="rounded-full bg-brass/12 p-4 text-brass">
            <Heart size={26} />
          </span>
          <p className="mt-5 font-display text-2xl">Nothing saved yet</p>
          <p className="mt-2 max-w-sm text-sm text-ink/55 dark:text-bone/55">
            Tap the heart on any piece to keep it here while you plan the room. Saved pieces stay
            on this device.
          </p>
          <Link to="/shop" className="mt-7">
            <Button variant="brass" size="lg">Browse the catalogue</Button>
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-6 text-sm text-ink/60 dark:text-bone/60">
            {saved.length} {saved.length === 1 ? "piece" : "pieces"} saved on this device.
          </p>
          <div className="mt-12">
            <ProductGrid products={saved} />
          </div>
        </>
      )}
    </div>
  );
}
