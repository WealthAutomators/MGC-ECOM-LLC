"use client";

import { homepageSecondarySlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

export function SecondaryCollection() {
  const products = getProductsBySlugs(homepageSecondarySlugs);

  return (
    <section className="bg-card py-16 md:py-24">
      <Container>
        <div className="mb-10 max-w-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">Further looking</p>
          <h2 className="mt-2 font-serif text-3xl tracking-tight md:text-4xl">A second edit</h2>
          <p className="mt-3 text-muted-foreground">
            Travel leather, a watch that only tells time, a lamp for the chair, a chess set for the table.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
