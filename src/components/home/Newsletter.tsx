import { useState } from "react";
import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setDone(true);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-center text-bone md:px-16 md:py-20 dark:bg-ink-soft">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brass/20 blur-3xl"
            aria-hidden="true"
          />
          <p className="eyebrow mb-4">The Ledger — monthly, no noise</p>
          <h2 className="mx-auto max-w-xl font-display text-3xl font-medium leading-tight md:text-5xl">
            One email a month. Craft notes, new pieces, early slab reservations.
          </h2>
          {done ? (
            <p className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full bg-success/15 px-5 py-3 font-ui text-sm font-semibold text-success">
              <Check size={16} /> You're on the list. First issue lands next month.
            </p>
          ) : (
            <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submit()}
                placeholder="you@example.com"
                className="h-13 flex-1 rounded-full border border-bone/20 bg-bone/10 px-6 text-sm text-bone placeholder:text-bone/40 focus:border-brass focus:outline-none"
              />
              <Button variant="brass" size="lg" onClick={submit}>
                Subscribe
              </Button>
            </div>
          )}
          <p className="mt-4 text-xs text-bone/45">Unsubscribe any time. We never share your address.</p>
        </div>
      </Reveal>
    </section>
  );
}
