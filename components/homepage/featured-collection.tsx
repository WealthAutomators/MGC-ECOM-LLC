"use client";

import Image from "next/image";
import Link from "next/link";
import { featuredCollection, homepageFeaturedSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";

export function FeaturedCollection() {
  const products = getProductsBySlugs(homepageFeaturedSlugs);
  const lead = products[0];
  const rest = products.slice(1, 5);

  return (
    <section className="bg-background py-16 md:py-24">
      <Container>
        <div className="mb-12 max-w-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">Featured</p>
          <h2 className="mt-2 font-serif text-3xl tracking-tight md:text-4xl">{featuredCollection.title}</h2>
          <p className="mt-3 text-muted-foreground">{featuredCollection.description}</p>
        </div>

        <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
          {lead && (
            <div className="relative min-h-[420px] overflow-hidden bg-muted lg:col-span-5 lg:min-h-full">
              <Image
                src={featuredCollection.bannerImage}
                alt={lead.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite/80 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/70">Lead piece</p>
                <h3 className="mt-2 font-serif text-3xl">{lead.name}</h3>
                <Button asChild size="sm" className="mt-5 bg-accent text-white hover:bg-accent/90">
                  <Link href={`/product/${lead.slug}`}>View product</Link>
                </Button>
              </div>
            </div>
          )}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-7">
            {rest.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
