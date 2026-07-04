import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Lock } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCart, cartTotal } from "@/store/cart";
import { byId } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const schema = z.object({
  name: z.string().min(2, "Full name, please"),
  email: z.string().email("That email doesn't look right"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "10-digit Indian mobile number"),
  address: z.string().min(10, "Street address including flat/house number"),
  city: z.string().min(2, "City"),
  state: z.string().min(2, "State"),
  pincode: z.string().regex(/^\d{6}$/, "6-digit PIN code"),
});

type FormData = z.infer<typeof schema>;

export default function Checkout() {
  useDocumentTitle("Checkout");
  const { items, clear } = useCart();
  const total = cartTotal(items);
  const [orderId, setOrderId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = handleSubmit(() => {
    setOrderId(`AA-${Date.now().toString().slice(-8)}`);
    clear();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const field =
    "w-full rounded-xl border border-ink/15 bg-transparent px-4 py-3 text-sm focus:border-brass focus:outline-none dark:border-bone/20";
  const label = "mb-1.5 block font-ui text-xs font-bold uppercase tracking-wider";

  if (orderId) {
    return (
      <div className="mx-auto max-w-2xl px-4 pb-20 pt-32 text-center md:pt-44">
        <span className="inline-flex rounded-full bg-success/15 p-5 text-success">
          <CheckCircle2 size={34} />
        </span>
        <h1 className="mt-6 font-display text-4xl font-medium md:text-5xl">Order placed</h1>
        <p className="mt-4 font-ui text-sm font-bold tracking-wide text-brass">Order {orderId}</p>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink/60 dark:text-bone/60">
          A confirmation is on its way to your inbox. Our delivery team will call within 48 hours
          to schedule your white-glove slot — made-to-order pieces will include bench-progress
          photos as they're built.
        </p>
        <Link to="/shop" className="mt-9 inline-block">
          <Button variant="brass" size="lg">Continue browsing</Button>
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 pb-20 pt-32 text-center md:pt-44">
        <h1 className="font-display text-4xl font-medium">Nothing to check out</h1>
        <p className="mt-3 text-sm text-ink/60 dark:text-bone/60">Your cart is empty.</p>
        <Link to="/shop" className="mt-8 inline-block">
          <Button variant="brass" size="lg">Browse the catalogue</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 md:px-8 md:pt-36">
      <p className="eyebrow mb-3">Checkout</p>
      <h1 className="keyline font-display text-4xl font-medium md:text-6xl">Nearly home</h1>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-ink/8 p-7 md:p-10 dark:border-bone/10">
          <h2 className="font-display text-xl font-semibold">Delivery details</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="f-name" className={label}>Full name</label>
              <input id="f-name" className={field} placeholder="As it should appear on the warranty card" {...register("name")} />
              {errors.name && <p className="mt-1 text-xs text-danger">{errors.name.message}</p>}
            </div>
            <div>
              <label htmlFor="f-email" className={label}>Email</label>
              <input id="f-email" type="email" className={field} placeholder="you@example.com" {...register("email")} />
              {errors.email && <p className="mt-1 text-xs text-danger">{errors.email.message}</p>}
            </div>
            <div>
              <label htmlFor="f-phone" className={label}>Mobile</label>
              <input id="f-phone" inputMode="numeric" className={field} placeholder="For the delivery crew" {...register("phone")} />
              {errors.phone && <p className="mt-1 text-xs text-danger">{errors.phone.message}</p>}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="f-address" className={label}>Address</label>
              <textarea id="f-address" rows={2} className={`${field} resize-none`} placeholder="Flat/house, street, landmark — lift access notes help our crew" {...register("address")} />
              {errors.address && <p className="mt-1 text-xs text-danger">{errors.address.message}</p>}
            </div>
            <div>
              <label htmlFor="f-city" className={label}>City</label>
              <input id="f-city" className={field} {...register("city")} />
              {errors.city && <p className="mt-1 text-xs text-danger">{errors.city.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div>
                <label htmlFor="f-state" className={label}>State</label>
                <input id="f-state" className={field} {...register("state")} />
                {errors.state && <p className="mt-1 text-xs text-danger">{errors.state.message}</p>}
              </div>
              <div>
                <label htmlFor="f-pin" className={label}>PIN</label>
                <input id="f-pin" inputMode="numeric" className={field} {...register("pincode")} />
                {errors.pincode && <p className="mt-1 text-xs text-danger">{errors.pincode.message}</p>}
              </div>
            </div>
          </div>

          <h2 className="mt-10 font-display text-xl font-semibold">Payment</h2>
          <p className="mt-3 rounded-xl bg-bone-deep p-4 text-sm text-ink/60 dark:bg-ink-soft dark:text-bone/60">
            This demo build completes orders without charging a payment method. In production this
            step connects to Razorpay with UPI, cards and 9-month zero-interest EMI.
          </p>

          <Button variant="brass" size="lg" className="mt-8 w-full" onClick={onSubmit}>
            <Lock size={15} /> Place order — {formatPrice(total)}
          </Button>
        </div>

        <aside className="h-fit rounded-[2rem] bg-bone-deep p-7 lg:sticky lg:top-28 dark:bg-ink-soft">
          <h2 className="font-display text-xl font-semibold">In this order</h2>
          <ul className="mt-5 space-y-4">
            {items.map((item) => {
              const p = byId(item.productId);
              if (!p) return null;
              return (
                <li key={item.productId} className="flex items-center gap-4">
                  <img src={p.images[0]} alt={p.name} className="h-16 w-16 rounded-xl object-cover" />
                  <div className="flex-1">
                    <p className="font-ui text-sm font-bold leading-snug">{p.name}</p>
                    <p className="text-xs text-ink/50 dark:text-bone/50">Qty {item.qty}</p>
                  </div>
                  <span className="font-ui text-sm font-bold">{formatPrice(p.price * item.qty)}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex justify-between border-t border-ink/10 pt-5 dark:border-bone/10">
            <span className="font-ui font-bold">Total</span>
            <span className="font-display text-2xl font-semibold">{formatPrice(total)}</span>
          </div>
          <p className="mt-2 text-xs text-ink/50 dark:text-bone/50">
            Delivery, assembly and the 25-year warranty are included — the total is the total.
          </p>
        </aside>
      </div>
    </div>
  );
}
