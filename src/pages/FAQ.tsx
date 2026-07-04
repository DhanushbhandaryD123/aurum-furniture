import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const groups = [
  {
    title: "Delivery & assembly",
    items: [
      {
        q: "What does white-glove delivery actually include?",
        a: "Two of our crew carry the piece to the exact room you choose, assemble it completely, level it, wipe it down and remove every scrap of packaging. You sign off only when it sits exactly where and how you want it. This is included in the price of every order — there is no cheaper drop-at-door option because we don't trust one.",
      },
      {
        q: "Why do some pieces take 6–8 weeks?",
        a: "Because they don't exist yet. Made-to-order pieces enter the bench queue when you order, and a Malpe table alone involves slab selection, your photo approval, milling, joinery and two finishing coats with drying time between. In-stock pieces (marked 'ships in 5 days') skip the queue.",
      },
      {
        q: "Do you deliver outside India?",
        a: "Currently we deliver across India. International shipping is available to the UAE and Singapore on request — write to us via the contact page with your city and the pieces you're considering, and we'll quote freight honestly.",
      },
    ],
  },
  {
    title: "Warranty & care",
    items: [
      {
        q: "What does the 25-year structural warranty cover?",
        a: "Frames, joinery, slats, suspensions and structural hardware — the skeleton of the piece. If a joint loosens, a slat cracks or a frame racks under normal domestic use within 25 years, we repair or replace it free, including transport. It doesn't cover upholstery fabric, normal patina on brass and leather (that's the point of them), or damage from misuse.",
      },
      {
        q: "How do I care for oiled wood?",
        a: "Dust with a dry cloth; wipe spills when you notice them rather than in a panic. Once or twice a year, rub in a coat of hardwax oil (we include a starter tin with every wooden piece) — ten minutes of work that resets the surface completely. Scratches in oiled wood are repairable at home; scratches in lacquer are not, which is why we don't use it.",
      },
      {
        q: "The brass on my piece is darkening. Is that a defect?",
        a: "It's the feature. We use unlacquered solid brass precisely because it records use — fingerprints and air build a patina from bright gold toward soft bronze. If you prefer it bright, lemon juice and salt on a cloth restores it in minutes. Either state is correct; the metal is yours.",
      },
    ],
  },
  {
    title: "Orders & returns",
    items: [
      {
        q: "What is your return policy?",
        a: "In-stock pieces: 30 days, full refund, we collect it — the piece just needs to be in the condition we left it. Made-to-order pieces (built to your slab approval or interior configuration) can be cancelled free within 48 hours of ordering; after the bench work begins we can't restock a one-of-one, so those sales are final. We're upfront about which is which on every product page.",
      },
      {
        q: "Can I see pieces before buying?",
        a: "Our workshop showroom in Udupi is open Tuesday–Sunday, 10 am to 7 pm, and you're welcome to watch the benches working. If you can't travel, we'll video-call you from the floor and walk any piece on request.",
      },
      {
        q: "Do you offer EMI?",
        a: "Yes — 3, 6 and 12-month EMI through all major Indian banks at checkout, and a 9-month zero-interest plan on orders above ₹1,00,000. The price is the same either way; we don't inflate for instalments.",
      },
    ],
  },
];

export default function FAQ() {
  useDocumentTitle("FAQ, delivery, warranty & policies");
  const [open, setOpen] = useState<string | null>("0-0");

  return (
    <div className="mx-auto max-w-3xl px-4 pb-20 pt-28 md:pt-36">
      <p className="eyebrow mb-3">Support</p>
      <h1 className="keyline font-display text-4xl font-medium md:text-6xl">Questions, answered plainly</h1>
      <p className="mt-6 text-sm leading-relaxed text-ink/60 dark:text-bone/60">
        Everything about delivery, the 25-year warranty, care and returns. If your question isn't
        here, the contact page reaches a human within one working day.
      </p>

      {groups.map((group, gi) => (
        <section key={group.title} className="mt-12">
          <h2 className="mb-4 font-ui text-xs font-bold uppercase tracking-[0.18em] text-brass">
            {group.title}
          </h2>
          <div className="divide-y divide-ink/8 rounded-2xl border border-ink/8 dark:divide-bone/10 dark:border-bone/10">
            {group.items.map((item, ii) => {
              const id = `${gi}-${ii}`;
              const isOpen = open === id;
              return (
                <div key={item.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-ui text-sm font-bold md:text-base">{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={cn("shrink-0 text-brass transition-transform", isOpen && "rotate-180")}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm leading-relaxed text-ink/65 dark:text-bone/65">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
