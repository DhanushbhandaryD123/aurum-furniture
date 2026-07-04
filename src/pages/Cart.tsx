import { Link } from "react-router-dom";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart, cartTotal } from "@/store/cart";
import { byId } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function Cart() {
  useDocumentTitle("Your cart");
  const { items, setQty, remove } = useCart();
  const total = cartTotal(items);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 md:px-8 md:pt-36">
      <p className="eyebrow mb-3">Cart</p>
      <h1 className="keyline font-display text-4xl font-medium md:text-6xl">Your cart</h1>

      {items.length === 0 ? (
        <div className="mt-16 flex flex-col items-center rounded-[2rem] border border-dashed border-ink/20 py-24 text-center dark:border-bone/20">
          <span className="rounded-full bg-brass/12 p-4 text-brass">
            <ShoppingBag size={26} />
          </span>
          <p className="mt-5 font-display text-2xl">Your cart is empty</p>
          <p className="mt-2 max-w-sm text-sm text-ink/55 dark:text-bone/55">
            Every piece ships white-glove and carries a 25-year structural warranty.
          </p>
          <Link to="/shop" className="mt-7">
            <Button variant="brass" size="lg">Browse the catalogue</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <ul className="divide-y divide-ink/8 dark:divide-bone/10">
            {items.map((item) => {
              const p = byId(item.productId);
              if (!p) return null;
              return (
                <li key={item.productId} className="flex gap-5 py-6">
                  <Link to={`/product/${p.slug}`} className="shrink-0">
                    <img src={p.images[0]} alt={p.name} className="h-28 w-28 rounded-2xl object-cover md:h-32 md:w-32" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link to={`/product/${p.slug}`} className="font-ui text-base font-bold hover:text-brass">
                          {p.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-ink/50 dark:text-bone/50">
                          {p.finish} · SKU {p.sku}
                        </p>
                        <p className="mt-1 text-xs text-success">{p.deliveryWeeks}</p>
                      </div>
                      <button
                        onClick={() => remove(p.id)}
                        aria-label={`Remove ${p.name}`}
                        className="text-ink/40 hover:text-danger dark:text-bone/40 cursor-pointer"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="inline-flex items-center rounded-full border border-ink/15 dark:border-bone/20">
                        <button onClick={() => setQty(p.id, item.qty - 1)} aria-label="Decrease quantity" className="p-2.5 hover:text-brass cursor-pointer">
                          <Minus size={14} />
                        </button>
                        <span className="w-7 text-center font-ui text-sm font-bold">{item.qty}</span>
                        <button onClick={() => setQty(p.id, Math.min(item.qty + 1, p.stock))} aria-label="Increase quantity" className="p-2.5 hover:text-brass cursor-pointer">
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="font-ui font-bold">{formatPrice(p.price * item.qty)}</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside className="h-fit rounded-[2rem] border border-ink/8 p-7 lg:sticky lg:top-28 dark:border-bone/10">
            <h2 className="font-display text-xl font-semibold">Order summary</h2>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink/60 dark:text-bone/60">Subtotal</dt>
                <dd className="font-semibold">{formatPrice(total)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink/60 dark:text-bone/60">White-glove delivery</dt>
                <dd className="font-semibold text-success">Included</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink/60 dark:text-bone/60">Assembly & packaging removal</dt>
                <dd className="font-semibold text-success">Included</dd>
              </div>
            </dl>
            <div className="mt-5 flex justify-between border-t border-ink/8 pt-5 dark:border-bone/10">
              <span className="font-ui font-bold">Total</span>
              <span className="font-display text-2xl font-semibold">{formatPrice(total)}</span>
            </div>
            <p className="mt-2 text-xs text-ink/50 dark:text-bone/50">
              EMI from {formatPrice(Math.round(total / 12))}/month · zero-interest over 9 months on
              orders above ₹1,00,000.
            </p>
            <Link to="/checkout" className="mt-6 block">
              <Button variant="brass" size="lg" className="w-full">
                Checkout <ArrowRight size={16} />
              </Button>
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
