"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { heroSlides } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function HeroBanner() {
  const reduceMotion = useReducedMotion();
  const slide = heroSlides[0];

  return (
    <section className="relative min-h-[78vh] w-full overflow-hidden bg-graphite md:min-h-[86vh]">
      <Image
        src={slide.image}
        alt={slide.headline}
        fill
        className="object-cover object-[center_30%]"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/45 to-graphite/15" />
      <Container className="relative flex min-h-[78vh] items-end pb-16 pt-28 md:min-h-[86vh] md:pb-24">
        <motion.div
          className="max-w-2xl text-white"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
            Contemporary American retail
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            {slide.headline}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/80 md:text-lg">
            {slide.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-accent text-white hover:bg-accent/90">
              <Link href={slide.ctaLink}>{slide.ctaText}</Link>
            </Button>
            {slide.secondaryCtaText && slide.secondaryCtaLink && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/50 text-white hover:bg-white hover:text-graphite"
              >
                <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
              </Button>
            )}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
