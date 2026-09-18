import Image from "next/image";
import Link from "next/link";
import { lifestyleEditorial } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function LifestyleEditorial() {
  return (
    <section className="grid min-h-[640px] lg:grid-cols-2">
      <div className="relative min-h-[420px] lg:min-h-full">
        <Image
          src={lifestyleEditorial.image}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
      <div className="flex items-center bg-graphite px-8 py-16 text-white md:px-16 lg:px-20">
        <div className="max-w-md">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
            {lifestyleEditorial.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-4xl tracking-tight md:text-5xl">{lifestyleEditorial.title}</h2>
          <p className="mt-5 leading-relaxed text-white/75">{lifestyleEditorial.description}</p>
          <Button asChild size="lg" className="mt-8 bg-accent text-white hover:bg-accent/90">
            <Link href={lifestyleEditorial.ctaLink}>{lifestyleEditorial.ctaText}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
