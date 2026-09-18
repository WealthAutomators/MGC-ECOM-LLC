import Link from "next/link";
import Image from "next/image";
import { promotionalBanner } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function PromotionalBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[380px] md:min-h-[440px]">
        <Image
          src={promotionalBanner.image}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-graphite/55" />
        <div className="relative mx-auto flex min-h-[380px] max-w-[1400px] items-center px-4 py-16 sm:px-6 md:min-h-[440px] lg:px-8">
          <div className="max-w-xl text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">Travel edit</p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight md:text-5xl">{promotionalBanner.title}</h2>
            <p className="mt-4 leading-relaxed text-white/80">{promotionalBanner.description}</p>
            <Button asChild size="lg" className="mt-8 bg-accent text-white hover:bg-accent/90">
              <Link href={promotionalBanner.buttonLink}>{promotionalBanner.buttonText}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
