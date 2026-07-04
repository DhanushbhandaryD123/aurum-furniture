import { Link } from "react-router-dom";
import { Instagram, Youtube, Facebook } from "lucide-react";
import { Logo } from "./Logo";

const cols = [
  {
    title: "Shop",
    links: [
      { to: "/shop?category=sofas", label: "Sofas" },
      { to: "/shop?category=beds", label: "Beds" },
      { to: "/shop?category=dining", label: "Dining" },
      { to: "/shop?category=storage", label: "Storage" },
      { to: "/shop?category=lighting", label: "Lighting" },
      { to: "/shop?tag=new", label: "New arrivals" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "Our story" },
      { to: "/journal", label: "Journal" },
      { to: "/contact", label: "Contact" },
      { to: "/contact", label: "Careers" },
      { to: "/contact", label: "Trade programme" },
    ],
  },
  {
    title: "Support",
    links: [
      { to: "/faq", label: "FAQ" },
      { to: "/faq", label: "Delivery & assembly" },
      { to: "/faq", label: "25-year warranty" },
      { to: "/faq", label: "Care guides" },
      { to: "/faq", label: "Returns" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-ink/8 bg-bone-deep dark:border-bone/10 dark:bg-[#0a0e17]">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink/60 dark:text-bone/60">
              Heirloom-grade furniture in solid wood, brass and stone. Designed and bench-made on
              the Karnataka coast to be lived with for fifty years, not five.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Youtube, label: "YouTube" },
                { Icon: Facebook, label: "Facebook" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="rounded-full border border-ink/15 p-2.5 text-ink/60 transition-colors hover:border-brass hover:text-brass dark:border-bone/20 dark:text-bone/60"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
          {cols.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="mb-4 font-ui text-xs font-bold uppercase tracking-[0.18em] text-ink/45 dark:text-bone/45">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm text-ink/70 transition-colors hover:text-brass dark:text-bone/70"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ink/8 pt-6 text-xs text-ink/45 md:flex-row md:items-center dark:border-bone/10 dark:text-bone/45">
          <p>© {new Date().getFullYear()} Aurum &amp; Ash Furniture Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/faq" className="hover:text-brass">Privacy</Link>
            <Link to="/faq" className="hover:text-brass">Terms</Link>
            <span>Made in Udupi, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
