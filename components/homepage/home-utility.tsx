"use client";

import { homepageUtilitySlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import Link from "next/link";

export function HomeUtility() {
  const products = getProductsBySlugs(homepageUtilitySlugs);

  return (
    <section className="bg-mist/40 py-16 md:py-24">
      <Container>
        <div className="mb-10 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">Home & utility</p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight md:text-4xl">Put the house in order.</h2>
            <p className="mt-3 max-w-lg text-muted-foreground">
              Baskets, hooks, light, and a clock you can read from the hallway. Small systems that keep rooms usable.
            </p>
          </div>
          <Link href="/categories/organization" className="text-sm text-accent hover:underline">
            Shop organization
          </Link>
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
