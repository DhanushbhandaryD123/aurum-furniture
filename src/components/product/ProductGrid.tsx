import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";
import { Reveal } from "@/components/ui/Reveal";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
      {products.map((p, i) => (
        <Reveal key={p.id} delay={Math.min(i % 4, 3) * 0.06}>
          <ProductCard product={p} />
        </Reveal>
      ))}
    </div>
  );
}
