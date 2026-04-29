"use client";

import {
  Globe,
  Code,
  Smartphone,
  ShoppingCart,
  Rocket,
  Layout,
  Search,
} from "lucide-react";
import { ExpandingCards, CardItem } from "@/components/ui/expanding-cards";

const services: CardItem[] = [
  {
    id: "business-websites",
    title: "Business Websites",
    description:
      "Professional, conversion-focused websites that establish trust and drive growth for your brand.",
    imgSrc:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&auto=format&fit=crop&q=60",
    icon: <Globe size={24} />,
    linkHref: "#",
  },
  {
    id: "landing-pages",
    title: "Landing Pages",
    description:
      "High-converting landing pages designed to capture leads and maximize your marketing ROI.",
    imgSrc:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=900&auto=format&fit=crop&q=60",
    icon: <Layout size={24} />,
    linkHref: "#",
  },
  {
    id: "custom-websites",
    title: "Custom Websites",
    description:
      "Fully bespoke web solutions tailored to your exact specifications and business logic.",
    imgSrc:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop&q=60",
    icon: <Code size={24} />,
    linkHref: "#",
  },
  {
    id: "saas-platforms",
    title: "SaaS Platforms",
    description:
      "End-to-end SaaS product development from MVP to scale with modern cloud architecture.",
    imgSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=60",
    icon: <Rocket size={24} />,
    linkHref: "#",
  },
  {
    id: "mobile-apps",
    title: "Mobile Apps",
    description:
      "Native and cross-platform mobile apps for iOS and Android with seamless UX.",
    imgSrc:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&auto=format&fit=crop&q=60",
    icon: <Smartphone size={24} />,
    linkHref: "#",
  },
  {
    id: "e-commerce",
    title: "E-Commerce",
    description:
      "Full-featured online stores with secure payments, inventory, and order management.",
    imgSrc:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&auto=format&fit=crop&q=60",
    icon: <ShoppingCart size={24} />,
    linkHref: "#",
  },
  {
    id: "seo-performance",
    title: "SEO & Performance",
    description:
      "Technical SEO optimization, Core Web Vitals tuning, and speed enhancements.",
    imgSrc:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=900&auto=format&fit=crop&q=60",
    icon: <Search size={24} />,
    linkHref: "#",
  },
];

export function ExpandingCardsServices() {
  return <ExpandingCards items={services} defaultActiveIndex={0} />;
}
