import Image from "next/image";
import Link from "next/link";
import { everydayLiving } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function EverydayLiving() {
  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-graphite">
      <Image
        src={everydayLiving.image}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-graphite/45" />
      <Container className="relative flex min-h-[70vh] items-center py-20">
        <div className="max-w-lg text-white">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">{everydayLiving.eyebrow}</p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">{everydayLiving.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-white/80">{everydayLiving.description}</p>
          <Button asChild size="lg" className="mt-8 bg-accent text-white hover:bg-accent/90">
            <Link href={everydayLiving.ctaLink}>{everydayLiving.ctaText}</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
