import { Feature, HeroSlide, PromoBanner } from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "Living well, made practical.",
    description:
      "Contemporary pieces for the home, table, workspace, and weekend — selected for how they work, not how they trend.",
    ctaText: "Shop the collection",
    ctaLink: "/shop",
    secondaryCtaText: "Explore Home",
    secondaryCtaLink: "/categories/home",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Free shipping over $75",
    description: "Standard delivery in 3–5 business days.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure checkout",
    description: "Encrypted payment on every order.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "30-day returns",
    description: "Send it back unused, in original packaging.",
  },
  {
    id: "4",
    icon: "headphones",
    title: "Direct support",
    description: "Write us and we typically reply within one business day.",
  },
];

export const homepageFeaturedSlugs = [
  "canvas-weekender",
  "linen-duvet-set",
  "everyday-ceramic-mugs",
  "studio-ceramic-planter",
  "compact-leather-bifold",
  "seagrass-floor-basket",
] as const;

export const homepageEditorialSlugs = [
  "hammered-copper-kettle",
  "stoneware-teapot",
  "celadon-serving-plate",
  "bamboo-cutting-board",
] as const;

export const homepageNewArrivalSlugs = [
  "round-cord-mirror",
  "celadon-bud-vase",
  "celadon-serving-plate",
  "ruled-desk-notebook",
  "linen-week-planner",
  "lakeside-picnic-set",
  "indoor-hammock-swing",
  "field-canvas-pack",
] as const;

export const homepageEverydaySlugs = [
  "riverton-bath-towels",
  "quiet-reed-diffuser",
  "jar-soy-candle",
  "everyday-knit-tees",
] as const;

export const homepageUtilitySlugs = [
  "seagrass-floor-basket",
  "entryway-coat-hook",
  "northline-task-lamp",
  "quiet-wall-clock",
] as const;

export const homepageBestsellerSlugs = [
  "canvas-weekender",
  "everyday-ceramic-mugs",
  "riverton-bath-towels",
  "shoreline-practice-mat",
  "compact-leather-bifold",
  "heather-knit-throw",
  "cast-iron-skillet",
  "compact-room-speaker",
] as const;

export const homepageSecondarySlugs = [
  "leather-commuter-satchel",
  "analog-wristwatch",
  "tripod-floor-lamp",
  "classic-chess-set",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Pack for the hours between.",
  description:
    "Weekenders, satchels, and the small things that make a trip feel considered — without turning it into gear.",
  buttonText: "Shop Travel",
  buttonLink: "/categories/travel",
  image: "/banners/promo.jpg",
};

export const aboutSection = {
  title: "Useful things, quietly made.",
  description:
    "MGC ECOM LLC is a contemporary retailer for modern everyday living. We gather practical pieces for the home, the table, the desk, and the open air — selected for function, comfort, and a restrained sense of quality.",
  checklist: [
    "Practical products for rooms you actually use",
    "A broad assortment across home, outdoor, travel, and everyday utility",
    "Clear details, honest materials, and prices that make sense",
    "A shopping experience that stays simple from browse to checkout",
  ],
  buttonText: "Read our story",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "Featured collection",
  description: "Pieces we keep coming back to — useful at home, easy to live with.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home" },
  { label: "Kitchen", slug: "kitchen-dining" },
  { label: "Travel", slug: "travel" },
  { label: "Outdoor", slug: "outdoor-living" },
];

export const newsletter = {
  title: "Notes from the shop",
  description: "New arrivals, considered edits, and the occasional offer — sent sparingly.",
  placeholder: "Email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export const everydayLiving = {
  eyebrow: "Everyday living",
  title: "Rooms that work as hard as you do.",
  description:
    "Bedding, light, and the small objects that make a weekday feel less hurried. Nothing theatrical — just pieces that settle in.",
  ctaText: "Shop Home",
  ctaLink: "/categories/home",
  image: "/banners/everyday-living.jpg",
};

export const lifestyleEditorial = {
  eyebrow: "Time outside",
  title: "The weekend, packed with care.",
  description:
    "A picnic cloth, a lined basket, a long afternoon. Outdoor living here is about ease — not equipment.",
  ctaText: "Shop Outdoor Living",
  ctaLink: "/categories/outdoor-living",
  image: "/banners/lifestyle-editorial.jpg",
};
