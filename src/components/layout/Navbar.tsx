import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, X } from "lucide-react";
import { Logo } from "./Logo";
import { useCart, cartCount } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useTheme } from "@/hooks/useTheme";
import { categories } from "@/data/products";
import { cn } from "@/lib/utils";

const links = [
  { to: "/shop", label: "Shop" },
  { to: "/collections", label: "Collections" },
  { to: "/about", label: "Our Story" },
  { to: "/journal", label: "Journal" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const items = useCart((s) => s.items);
  const openCart = useCart((s) => s.open);
  const wishlistIds = useWishlist((s) => s.ids);
  const { theme, toggle } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [location.pathname]);

  const count = cartCount(items);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || mobileOpen
          ? "bg-bone/85 shadow-[0_1px_0_rgba(17,24,39,0.08)] backdrop-blur-xl dark:bg-[#0c111c]/85 dark:shadow-[0_1px_0_rgba(248,245,242,0.08)]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {links.map((l) =>
            l.to === "/shop" ? (
              <div
                key={l.to}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    cn(
                      "font-ui text-sm font-semibold tracking-wide transition-colors hover:text-brass",
                      isActive ? "text-brass" : "text-ink/80 dark:text-bone/80"
                    )
                  }
                >
                  {l.label}
                </NavLink>
                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-4"
                    >
                      <div className="grid grid-cols-2 gap-1 rounded-2xl border border-ink/8 bg-bone p-3 shadow-2xl dark:border-bone/10 dark:bg-ink">
                        {categories.map((c) => (
                          <Link
                            key={c.key}
                            to={`/shop?category=${c.key}`}
                            className="group flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-ink/5 dark:hover:bg-bone/5"
                          >
                            <img
                              src={c.image}
                              alt=""
                              className="h-12 w-12 rounded-lg object-cover"
                              loading="lazy"
                            />
                            <span>
                              <span className="block font-ui text-sm font-bold group-hover:text-brass">
                                {c.label}
                              </span>
                              <span className="block text-xs text-ink/55 dark:text-bone/55">
                                {c.blurb}
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  cn(
                    "font-ui text-sm font-semibold tracking-wide transition-colors hover:text-brass",
                    isActive ? "text-brass" : "text-ink/80 dark:text-bone/80"
                  )
                }
              >
                {l.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="flex items-center gap-1">
          <Link
            to="/shop?focus=search"
            aria-label="Search the catalogue"
            className="rounded-full p-2.5 transition-colors hover:bg-ink/5 dark:hover:bg-bone/10"
          >
            <Search size={19} />
          </Link>
          <button
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="rounded-full p-2.5 transition-colors hover:bg-ink/5 dark:hover:bg-bone/10 cursor-pointer"
          >
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Link
            to="/wishlist"
            aria-label={`Wishlist, ${wishlistIds.length} saved`}
            className="relative rounded-full p-2.5 transition-colors hover:bg-ink/5 dark:hover:bg-bone/10"
          >
            <Heart size={19} />
            {wishlistIds.length > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brass text-[9px] font-bold text-white">
                {wishlistIds.length}
              </span>
            )}
          </Link>
          <button
            onClick={openCart}
            aria-label={`Open cart, ${count} items`}
            className="relative rounded-full p-2.5 transition-colors hover:bg-ink/5 dark:hover:bg-bone/10 cursor-pointer"
          >
            <ShoppingBag size={19} />
            {count > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brass text-[9px] font-bold text-white">
                {count}
              </span>
            )}
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="rounded-full p-2.5 transition-colors hover:bg-ink/5 lg:hidden dark:hover:bg-bone/10 cursor-pointer"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-ink/8 bg-bone lg:hidden dark:border-bone/10 dark:bg-[#0c111c]"
            aria-label="Mobile"
          >
            <div className="space-y-1 px-4 py-4">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className="block rounded-xl px-3 py-3 font-ui text-base font-semibold hover:bg-ink/5 dark:hover:bg-bone/5"
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="grid grid-cols-2 gap-1 pt-2">
                {categories.slice(0, 6).map((c) => (
                  <Link
                    key={c.key}
                    to={`/shop?category=${c.key}`}
                    className="rounded-xl px-3 py-2.5 text-sm text-ink/70 hover:bg-ink/5 dark:text-bone/70 dark:hover:bg-bone/5"
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
