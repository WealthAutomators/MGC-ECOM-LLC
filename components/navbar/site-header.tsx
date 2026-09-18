"use client";

import { Navbar } from "@/components/navbar/navbar";
import { company } from "@/data/company";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { CartDrawer } from "@/components/cart/cart-drawer";

export function SiteHeader() {
  return (
    <div className="sticky top-0 z-50 bg-card">
      <div className="border-b border-border bg-graphite text-[11px] uppercase tracking-[0.16em] text-primary-foreground">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
          <p className="truncate">Complimentary shipping on orders over ${FREE_SHIPPING_THRESHOLD}</p>
          <p className="hidden truncate sm:block">
            {company.address.city}, {company.address.state}
          </p>
          <a href={`mailto:${company.email}`} className="hidden truncate hover:text-white md:block">
            {company.email}
          </a>
        </div>
      </div>
      <Navbar />
      <CartDrawer />
    </div>
  );
}
