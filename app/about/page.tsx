import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Check, Heart, Home, ShoppingBag } from "lucide-react";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${company.name}`}
        description={company.description}
        breadcrumbs={[{ label: "About Us" }]}
      />

      <Container className="pb-16">
        <div className="grid items-center gap-10 py-12 md:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden border border-border">
            <Image src="/banners/about.jpg" alt={`About ${company.name}`} fill className="object-cover" sizes="50vw" />
          </div>
          <PageSection title="Our approach">
            <p>
              MGC ECOM LLC is a contemporary retailer for modern everyday living. We gather
              practical products for the home, the table, the desk, and the hours spent outside —
              selected for function, comfort, and a restrained sense of quality.
            </p>
            <p className="mt-4">
              The assortment is meant to feel like a well-edited store, not a warehouse. We look
              for pieces that work in real rooms: useful, well made, and easy to live with.
            </p>
            <p className="mt-4">
              {company.name}
              <br />
              {company.address.street}
              <br />
              {company.address.city}, {company.address.state} {company.address.zip}
            </p>
          </PageSection>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Home, title: "Practical living", desc: "Home, kitchen, and everyday utility chosen for how they work." },
            { icon: ShoppingBag, title: "Considered assortment", desc: "A broad catalog that stays contemporary — not a specialty shop." },
            { icon: Heart, title: "Straightforward service", desc: "30-day returns and a team that answers by email." },
            { icon: Check, title: "Clear shopping", desc: "One store, one cart, from browse to checkout." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="border border-border bg-card p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center bg-muted">
                <Icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="font-medium">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <PageSection title="What customers say" className="mt-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {testimonials.map((t) => (
              <div key={t.id} className="border border-border bg-card p-6">
                <StarRating rating={t.rating} showCount={false} size="md" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/shop">Shop the collection</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
