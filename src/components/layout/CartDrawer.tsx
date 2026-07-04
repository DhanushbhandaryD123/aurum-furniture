import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useCart, cartTotal } from "@/store/cart";
import { byId } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function CartDrawer() {
  const { items, isOpen, close, setQty, remove } = useCart();
  const total = cartTotal(items);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            aria-label="Close cart"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[60] bg-ink/45 backdrop-blur-sm cursor-pointer"
          />
          <motion.aside
            role="dialog"
            aria-label="Shopping cart"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.32, ease: [0.32, 0.72, 0, 1] }}
            className="fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-md flex-col bg-bone shadow-2xl dark:bg-ink"
          >
            <div className="flex items-center justify-between border-b border-ink/8 px-6 py-5 dark:border-bone/10">
              <h2 className="font-display text-xl font-semibold">
                Your cart{" "}
                <span className="text-sm font-normal text-ink/50 dark:text-bone/50">
                  ({items.length} {items.length === 1 ? "piece" : "pieces"})
                </span>
              </h2>
              <button
                onClick={close}
                aria-label="Close"
                className="rounded-full p-2 hover:bg-ink/5 dark:hover:bg-bone/10 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <p className="font-display text-2xl">Your cart is empty</p>
                <p className="text-sm text-ink/60 dark:text-bone/60">
                  Every piece in the catalogue carries a 25-year structural warranty. Start with a bestseller.
                </p>
                <Button variant="brass" onClick={close}>
                  <Link to="/shop">Browse the shop</Link>
                </Button>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
                  {items.map((item) => {
                    const p = byId(item.productId);
                    if (!p) return null;
                    return (
                      <li key={item.productId} className="flex gap-4">
                        <Link to={`/product/${p.slug}`} onClick={close} className="shrink-0">
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="h-24 w-24 rounded-xl object-cover"
                          />
                        </Link>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${p.slug}`}
                              onClick={close}
                              className="font-ui text-sm font-bold leading-snug hover:text-brass"
                            >
                              {p.name}
                            </Link>
                            <button
                              onClick={() => remove(p.id)}
                              aria-label={`Remove ${p.name}`}
                              className="text-ink/40 hover:text-danger dark:text-bone/40 cursor-pointer"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <p className="mt-0.5 text-xs text-ink/50 dark:text-bone/50">{p.finish}</p>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="inline-flex items-center rounded-full border border-ink/15 dark:border-bone/20">
                              <button
                                onClick={() => setQty(p.id, item.qty - 1)}
                                aria-label="Decrease quantity"
                                className="p-2 hover:text-brass cursor-pointer"
                              >
                                <Minus size={13} />
                              </button>
                              <span className="w-6 text-center font-ui text-sm font-bold">
                                {item.qty}
                              </span>
                              <button
                                onClick={() => setQty(p.id, Math.min(item.qty + 1, p.stock))}
                                aria-label="Increase quantity"
                                className="p-2 hover:text-brass cursor-pointer"
                              >
                                <Plus size={13} />
                              </button>
                            </div>
                            <span className="font-ui text-sm font-bold">
                              {formatPrice(p.price * item.qty)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="border-t border-ink/8 px-6 py-5 dark:border-bone/10">
                  <div className="mb-1 flex items-center justify-between font-ui">
                    <span className="text-sm text-ink/60 dark:text-bone/60">Subtotal</span>
                    <span className="text-lg font-bold">{formatPrice(total)}</span>
                  </div>
                  <p className="mb-4 text-xs text-ink/50 dark:text-bone/50">
                    White-glove delivery and assembly included on every order.
                  </p>
                  <Link to="/checkout" onClick={close} className="block">
                    <Button variant="brass" size="lg" className="w-full">
                      Proceed to checkout
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
