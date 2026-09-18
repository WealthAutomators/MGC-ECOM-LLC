"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import { getEffectivePrice } from "@/data/products";
import { Button } from "@/components/ui/button";
import { QuantitySelector } from "@/components/ui/quantity-selector";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";

export function CartDrawer() {
  const { items, removeFromCart, updateQuantity, subtotal, itemCount, isCartOpen, closeCart } = useCart();
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <button
        type="button"
        className="absolute inset-0 bg-graphite/40"
        aria-label="Close cart"
        onClick={closeCart}
      />
      <aside
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-border bg-card shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 id="cart-drawer-title" className="font-serif text-xl">
            Cart {itemCount > 0 && <span className="text-muted-foreground">({itemCount})</span>}
          </h2>
          <Button variant="ghost" size="icon" onClick={closeCart} aria-label="Close cart">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="text-muted-foreground">Your cart is empty.</p>
            <Button asChild className="mt-6" onClick={closeCart}>
              <Link href="/shop">Continue shopping</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="border-b border-border px-5 py-3 text-xs uppercase tracking-[0.14em] text-muted-foreground">
              {remaining > 0
                ? `${formatPrice(remaining)} away from complimentary shipping`
                : "Complimentary shipping applied"}
            </div>
            <ul className="flex-1 overflow-y-auto px-5 py-4">
              {items.map((item) => (
                <li key={item.product.id} className="flex gap-4 border-b border-border py-4 last:border-0">
                  <Link href={`/product/${item.product.slug}`} onClick={closeCart} className="relative h-24 w-20 shrink-0 overflow-hidden bg-muted">
                    <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="80px" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/product/${item.product.slug}`} onClick={closeCart} className="text-sm font-medium leading-snug hover:text-accent">
                        {item.product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-xs uppercase tracking-wider text-muted-foreground hover:text-accent"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="mt-1 text-sm">{formatPrice(getEffectivePrice(item.product))}</p>
                    <div className="mt-3">
                      <QuantitySelector
                        quantity={item.quantity}
                        onChange={(q) => updateQuantity(item.product.id, q)}
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-border px-5 py-5">
              <div className="mb-4 flex items-center justify-between text-sm">
                <span className="uppercase tracking-[0.14em] text-muted-foreground">Subtotal</span>
                <span className="text-lg font-medium">{formatPrice(subtotal)}</span>
              </div>
              <Button asChild className="w-full" size="lg" onClick={closeCart}>
                <Link href="/checkout">Checkout</Link>
              </Button>
              <Button asChild variant="outline" className="mt-2 w-full" onClick={closeCart}>
                <Link href="/cart">View cart</Link>
              </Button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
