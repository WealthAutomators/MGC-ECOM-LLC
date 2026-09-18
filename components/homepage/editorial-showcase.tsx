"use client";

import Image from "next/image";
import Link from "next/link";
import { homepageEditorialSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { formatPrice } from "@/lib/format";

export function EditorialShowcase() {
  const products = getProductsBySlugs(homepageEditorialSlugs);
  const [hero, ...rest] = products;

  if (!hero) return null;

  return (
    <section className="border-y border-border bg-card py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Link href={`/product/${hero.slug}`} className="group relative aspect-[4/5] overflow-hidden bg-muted">
            <Image
              src={hero.images[0]}
              alt={hero.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </Link>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">At the table</p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight md:text-5xl">The kitchen, kept simple.</h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
              Copper, stoneware, and a board you will actually use. A small edit for cooking and gathering — no extra gadgets.
            </p>
            <Link href={`/product/${hero.slug}`} className="mt-6 inline-block">
              <h3 className="text-lg font-medium hover:text-accent">{hero.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{formatPrice(hero.salePrice ?? hero.price)}</p>
            </Link>
            <ul className="mt-8 divide-y divide-border border-t border-border">
              {rest.map((product) => (
                <li key={product.id}>
                  <Link href={`/product/${product.slug}`} className="flex items-center gap-4 py-4 transition-colors hover:text-accent">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-muted">
                      <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="64px" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{product.name}</p>
                      <p className="text-xs text-muted-foreground">{product.category}</p>
                    </div>
                    <span className="text-sm">{formatPrice(product.salePrice ?? product.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/categories/kitchen-dining" className="mt-6 inline-block text-sm text-accent hover:underline">
              Shop Kitchen & Dining
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
