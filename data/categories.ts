import { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "1",
    slug: "home",
    name: "Home",
    image: "/categories/home.jpg",
    description: "Quiet rooms, considered textiles, and pieces that settle in.",
    productCount: 7,
  },
  {
    id: "2",
    slug: "kitchen-dining",
    name: "Kitchen & Dining",
    image: "/categories/kitchen-dining.jpg",
    description: "Tableware and tools for everyday cooking and gathering.",
    productCount: 7,
  },
  {
    id: "3",
    slug: "workspace",
    name: "Workspace",
    image: "/categories/workspace.jpg",
    description: "Clear desks, useful paper, and light that works.",
    productCount: 2,
  },
  {
    id: "4",
    slug: "organization",
    name: "Organization",
    image: "/categories/organization.jpg",
    description: "Hooks, baskets, and storage that keep rooms usable.",
    productCount: 2,
  },
  {
    id: "5",
    slug: "outdoor-living",
    name: "Outdoor Living",
    image: "/categories/outdoor-living.jpg",
    description: "Picnic, garden, and easy hours outside.",
    productCount: 4,
  },
  {
    id: "6",
    slug: "travel",
    name: "Travel",
    image: "/categories/travel.jpg",
    description: "Bags built for weekends, commutes, and the next trip.",
    productCount: 3,
  },
  {
    id: "7",
    slug: "fitness-wellness",
    name: "Fitness & Wellness",
    image: "/categories/fitness-wellness.jpg",
    description: "Simple gear for daily movement and recovery.",
    productCount: 3,
  },
  {
    id: "8",
    slug: "apparel",
    name: "Apparel",
    image: "/categories/apparel.jpg",
    description: "Everyday knits in colors you can actually wear.",
    productCount: 1,
  },
  {
    id: "9",
    slug: "accessories",
    name: "Accessories",
    image: "/categories/accessories.jpg",
    description: "Wallets, watches, and the small things you carry.",
    productCount: 4,
  },
  {
    id: "10",
    slug: "personal-essentials",
    name: "Personal Essentials",
    image: "/categories/personal-essentials.jpg",
    description: "Towels, bathing, and grooming for the morning routine.",
    productCount: 3,
  },
  {
    id: "11",
    slug: "lighting",
    name: "Lighting",
    image: "/categories/lighting.jpg",
    description: "Lamps that shape a room without asking for attention.",
    productCount: 2,
  },
  {
    id: "12",
    slug: "gifts",
    name: "Gifts",
    image: "/categories/gifts.jpg",
    description: "Considered pieces for giving — boxed, wrapped, or ready.",
    productCount: 4,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
