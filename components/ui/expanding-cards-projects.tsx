"use client";

import {
  Truck,
  Sofa,
  CakeSlice,
  Gem,
  BrainCircuit,
} from "lucide-react";
import { ExpandingCards, CardItem } from "@/components/ui/expanding-cards";

const projects: CardItem[] = [
  {
    id: "evliq-logistic",
    title: "Evliq Logistic",
    description:
      "A professional business website for a logistics company, featuring route tracking, service pages, and a modern responsive design.",
    imgSrc: "/projects/logistic.png",
    icon: <Truck size={24} />,
    linkHref: "https://evliq-logistic.vercel.app/",
  },
  {
    id: "evliq-furniture",
    title: "Evliq Furniture",
    description:
      "A full-featured e-commerce store for premium furniture, with product galleries, cart, and seamless checkout experience.",
    imgSrc: "/projects/furniture.png",
    icon: <Sofa size={24} />,
    linkHref: "https://evliq-furniture.vercel.app/",
  },
  {
    id: "evliq-bakery",
    title: "Evliq Bakery",
    description:
      "A high-converting landing page for a bakery brand, designed with warm aesthetics and a focus on driving local orders.",
    imgSrc: "/projects/bakery.png",
    icon: <CakeSlice size={24} />,
    linkHref: "https://evliq-backery.vercel.app/",
  },
  {
    id: "evliq-gems",
    title: "Evliq Gems",
    description:
      "A custom-built website for a gemstone business, featuring a stunning product showcase with elegant design and rich media.",
    imgSrc: "/projects/gems.png",
    icon: <Gem size={24} />,
    linkHref: "https://evliq-gems.vercel.app/",
  },
  {
    id: "logicpath",
    title: "LogicPath",
    description:
      "A SaaS landing page for a tech platform, built with modern UI patterns, analytics integration, and conversion-optimized CTAs.",
    imgSrc: "/projects/logicpath.png",
    icon: <BrainCircuit size={24} />,
    linkHref: "https://logicpath-landing-page.vercel.app/",
  },
];

export function ExpandingCardsProjects() {
  return <ExpandingCards items={projects} defaultActiveIndex={0} />;
}
