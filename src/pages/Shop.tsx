import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products, categories } from "@/data/products";
import { ProductGrid } from "@/components/product/ProductGrid";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { cn } from "@/lib/utils";

type Sort = "featured" | "price-asc" | "price-desc" | "rating";

const sorts: { key: Sort; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "rating", label: "Top rated" },
];

const priceBands = [
  { key: "all", label: "Any price", min: 0, max: Infinity },
  { key: "u50", label: "Under ₹50,000", min: 0, max: 50000 },
  { key: "50-120", label: "₹50,000 – ₹1,20,000", min: 50000, max: 120000 },
  { key: "120p", label: "Above ₹1,20,000", min: 120000, max: Infinity },
];

export default function Shop() {
  useDocumentTitle("Shop the catalogue");
  const [params, setParams] = useSearchParams();
  const category = params.get("category") ?? "all";
  const room = params.get("room");
  const tag = params.get("tag");
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [sort, setSort] = useState<Sort>("featured");
  const [band, setBand] = useState("all");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (params.get("focus") === "search") searchRef.current?.focus();
  }, [params]);

  const filtered = useMemo(() => {
    const b = priceBands.find((x) => x.key === band)!;
    let list = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (room && p.room !== room) return false;
      if (tag && !p.tags.includes(tag as never)) return false;
      if (p.price < b.min || p.price >= b.max) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.category.includes(q)
        );
      }
      return true;
    });
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b2) => a.price - b2.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b2) => b2.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b2) => b2.rating - a.rating);
        break;
    }
    return list;
  }, [category, room, tag, band, query, sort]);

  const setCategory = (key: string) => {
    const next = new URLSearchParams(params);
    if (key === "all") next.delete("category");
    else next.set("category", key);
    next.delete("tag");
    next.delete("room");
    setParams(next, { replace: true });
  };

  const roomLabels: Record<string, string> = {
    living: "The Living Room",
    bedroom: "The Bedroom",
    dining: "The Dining Room",
    office: "The Study",
    outdoor: "The Verandah",
  };

  const activeLabel =
    room && roomLabels[room]
      ? roomLabels[room]
      : tag === "new"
      ? "New arrivals"
      : tag === "bestseller"
        ? "Bestsellers"
        : category === "all"
          ? "The full catalogue"
          : categories.find((c) => c.key === category)?.label ?? "Shop";

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 md:px-8 md:pt-36">
      <p className="eyebrow mb-3">Shop</p>
      <h1 className="keyline font-display text-4xl font-medium md:text-6xl">{activeLabel}</h1>
      <p className="mt-6 max-w-lg text-sm leading-relaxed text-ink/60 dark:text-bone/60">
        {filtered.length} {filtered.length === 1 ? "piece" : "pieces"} · every one covered by our
        25-year structural warranty and delivered white-glove, assembled, packaging removed.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 basis-64">
          <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40 dark:text-bone/40" />
          <label htmlFor="shop-search" className="sr-only">Search products</label>
          <input
            id="shop-search"
            ref={searchRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, wood, room…"
            className="h-11 w-full rounded-full border border-ink/15 bg-transparent pl-11 pr-10 text-sm focus:border-brass focus:outline-none dark:border-bone/20"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink/40 hover:text-ink dark:text-bone/40 dark:hover:text-bone cursor-pointer"
            >
              <X size={14} />
            </button>
          )}
        </div>
        <label htmlFor="shop-sort" className="sr-only">Sort products</label>
        <select
          id="shop-sort"
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          className="h-11 cursor-pointer rounded-full border border-ink/15 bg-transparent px-5 font-ui text-sm font-semibold focus:border-brass focus:outline-none dark:border-bone/20 dark:bg-transparent dark:[&>option]:bg-ink"
        >
          {sorts.map((s) => (
            <option key={s.key} value={s.key}>{s.label}</option>
          ))}
        </select>
        <button
          onClick={() => setFiltersOpen((v) => !v)}
          className={cn(
            "inline-flex h-11 items-center gap-2 rounded-full border px-5 font-ui text-sm font-semibold transition-colors cursor-pointer",
            filtersOpen || band !== "all"
              ? "border-brass text-brass"
              : "border-ink/15 dark:border-bone/20"
          )}
          aria-expanded={filtersOpen}
        >
          <SlidersHorizontal size={15} /> Filters
        </button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => setCategory("all")}
          className={cn(
            "rounded-full px-4 py-2 font-ui text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer",
            category === "all" && !tag
              ? "bg-ink text-bone dark:bg-bone dark:text-ink"
              : "bg-ink/6 hover:bg-ink/12 dark:bg-bone/10 dark:hover:bg-bone/15"
          )}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.key}
            onClick={() => setCategory(c.key)}
            className={cn(
              "rounded-full px-4 py-2 font-ui text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer",
              category === c.key
                ? "bg-ink text-bone dark:bg-bone dark:text-ink"
                : "bg-ink/6 hover:bg-ink/12 dark:bg-bone/10 dark:hover:bg-bone/15"
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      {filtersOpen && (
        <div className="mt-5 flex flex-wrap gap-2 rounded-2xl border border-ink/8 p-4 dark:border-bone/10">
          {priceBands.map((b) => (
            <button
              key={b.key}
              onClick={() => setBand(b.key)}
              className={cn(
                "rounded-full px-4 py-2 font-ui text-xs font-semibold transition-colors cursor-pointer",
                band === b.key
                  ? "bg-brass text-white"
                  : "bg-ink/6 hover:bg-ink/12 dark:bg-bone/10 dark:hover:bg-bone/15"
              )}
            >
              {b.label}
            </button>
          ))}
        </div>
      )}

      <div className="mt-12">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ink/20 py-24 text-center dark:border-bone/20">
            <p className="font-display text-2xl">Nothing matches that yet</p>
            <p className="mt-2 text-sm text-ink/55 dark:text-bone/55">
              Try a broader search, or clear the price filter to see the full catalogue.
            </p>
          </div>
        ) : (
          <ProductGrid products={filtered} />
        )}
      </div>
    </div>
  );
}
