"use client";

import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/container";

const homepageCategorySlugs = [
  "home",
  "kitchen-dining",
  "outdoor-living",
  "travel",
  "workspace",
  "gifts",
];

export function CategoryCarousel() {
  const tiles = categories.filter((c) => homepageCategorySlugs.includes(c.slug));

  return (
    <section className="border-b border-border bg-card py-16 md:py-20">
      <Container>
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">Shop by category</p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight md:text-4xl">Find your room.</h2>
          </div>
          <Link href="/categories" className="hidden text-sm text-accent hover:underline md:inline">
            All collections
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-6">
          {tiles.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group relative overflow-hidden bg-muted"
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 16vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite/80 via-graphite/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="text-sm font-medium text-white md:text-base">{category.name}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
