import { products } from "@/data/products";
import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { CraftBanner } from "@/components/home/CraftBanner";
import { Testimonials } from "@/components/home/Testimonials";
import { Newsletter } from "@/components/home/Newsletter";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function Home() {
  useDocumentTitle();
  const bestSellers = products.filter((p) => p.tags.includes("bestseller")).slice(0, 4);
  const newArrivals = products.filter((p) => p.tags.includes("new")).slice(0, 4);

  return (
    <>
      <Hero />
      <CategoryGrid />
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">
        <SectionHeader
          eyebrow="Most reviewed"
          title="The bestsellers"
          link="/shop?tag=bestseller"
        />
        <ProductGrid products={bestSellers} />
      </section>
      <CraftBanner />
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <SectionHeader
          eyebrow="Just landed"
          title="New arrivals"
          link="/shop?tag=new"
        />
        <ProductGrid products={newArrivals} />
      </section>
      <Testimonials />
      <Newsletter />
    </>
  );
}
