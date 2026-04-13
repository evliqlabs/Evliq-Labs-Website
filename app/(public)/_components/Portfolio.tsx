"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    id: "01",
    title: "RetailPro POS System",
    category: "Point of Sale",
    description: "Multi-branch POS with real-time inventory sync, daily sales reports, and offline mode for a retail chain.",
    tags: ["React", "Electron", "Node.js", "SQLite"],
    result: "3× faster checkout",
    bg: "from-evliqMain/20 via-evliqMain/5 to-transparent",
    accent: "#3dbe6c",
  },
  {
    id: "02",
    title: "DeliverNow Mobile App",
    category: "Mobile Application",
    description: "Full delivery management app for iOS & Android with live driver tracking and push notifications.",
    tags: ["React Native", "Firebase", "Expo"],
    result: "4.8★ App Store rating",
    bg: "from-blue-500/20 via-blue-500/5 to-transparent",
    accent: "#3b82f6",
  },
  {
    id: "03",
    title: "LogiCore ERP Platform",
    category: "Business Management",
    description: "Custom ERP covering inventory, HR, payroll, and fleet management across 3 warehouses.",
    tags: ["React", "Laravel", "MySQL", "Docker"],
    result: "60% less manual work",
    bg: "from-purple-500/20 via-purple-500/5 to-transparent",
    accent: "#a855f7",
  },
  {
    id: "04",
    title: "MediBook Web Platform",
    category: "Enterprise Platform",
    description: "Online appointment and patient management for a private clinic with SMS reminders and doctor dashboards.",
    tags: ["Next.js", "PostgreSQL", "AWS"],
    result: "2× more bookings",
    bg: "from-orange-500/20 via-orange-500/5 to-transparent",
    accent: "#f97316",
  },
  {
    id: "05",
    title: "AI Support Assistant",
    category: "AI & Automation",
    description: "Custom AI chatbot integrated into a SaaS platform, handling customer queries automatically.",
    tags: ["Python", "OpenAI API", "FastAPI"],
    result: "70% fewer tickets",
    bg: "from-pink-500/20 via-pink-500/5 to-transparent",
    accent: "#ec4899",
  },
  {
    id: "06",
    title: "CloudScale Infrastructure",
    category: "Cloud & DevOps",
    description: "Auto-scaling AWS infrastructure for a SaaS startup with CI/CD pipelines and zero-downtime deploys.",
    tags: ["AWS", "Terraform", "GitHub Actions"],
    result: "99.9% uptime",
    bg: "from-cyan-500/20 via-cyan-500/5 to-transparent",
    accent: "#06b6d4",
  },
];

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="relative flex-shrink-0 w-[320px] md:w-[380px] rounded-2xl overflow-hidden border border-evliqLightBorder bg-white hover:border-evliqMain/30 transition-colors duration-300 cursor-pointer group"
    >
      {/* Gradient top area */}
      <div className={`h-48 bg-gradient-to-br ${project.bg} flex items-center justify-center relative overflow-hidden`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: hovered ? 1.2 : 1, opacity: hovered ? 0.3 : 0.15 }}
            transition={{ duration: 0.5 }}
            className="w-32 h-32 rounded-full border"
            style={{ borderColor: project.accent }}
          />
          <motion.div
            animate={{ scale: hovered ? 1.4 : 1, opacity: hovered ? 0.2 : 0.1 }}
            transition={{ duration: 0.6 }}
            className="absolute w-48 h-48 rounded-full border"
            style={{ borderColor: project.accent }}
          />
        </div>
        <div className="relative z-10 text-center">
          <span
            className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full border"
            style={{ color: project.accent, borderColor: `${project.accent}40`, backgroundColor: `${project.accent}15` }}
          >
            {project.category}
          </span>
        </div>
        <div className="absolute top-4 right-4 font-mono text-4xl font-bold opacity-10" style={{ color: project.accent }}>
          {project.id}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-evliqLightText mb-2 group-hover:text-white transition-colors">
          {project.title}
        </h3>
        <p className="text-evliqLightTextSecondary text-sm leading-relaxed mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs font-mono px-2 py-0.5 rounded bg-evliqLightSurface border border-evliqLightBorder text-evliqLightTextSecondary">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-evliqLightBorder">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: project.accent }} />
            <span className="text-sm font-semibold" style={{ color: project.accent }}>{project.result}</span>
          </div>
          <motion.span
            animate={{ x: hovered ? 0 : -6, opacity: hovered ? 1 : 0 }}
            className="text-evliqMain text-sm"
          >→</motion.span>
        </div>
      </div>

      <motion.div
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left"
        style={{ backgroundColor: project.accent }}
      />
    </motion.div>
  );
}

export default function Portfolio() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef(0);
  const scrollStart = useRef(0);

  function onMouseDown(e: React.MouseEvent) {
    setIsDragging(true);
    dragStart.current = e.pageX;
    scrollStart.current = scrollRef.current?.scrollLeft ?? 0;
  }
  function onMouseMove(e: React.MouseEvent) {
    if (!isDragging || !scrollRef.current) return;
    scrollRef.current.scrollLeft = scrollStart.current - (e.pageX - dragStart.current);
  }
  function onMouseUp() { setIsDragging(false); }

  return (
    <section id="portfolio" className="py-24 relative bg-evliqLightSurface overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[400px] bg-evliqMain/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-evliqMain font-semibold uppercase tracking-widest text-sm mb-4">Our Work</p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-evliqLightText leading-tight mb-4">
                Real projects. <span className="text-evliqMain">Real results.</span>
              </h2>
              <p className="text-evliqLightTextSecondary text-lg leading-relaxed">
                Every project we take on is built with one goal — to make a measurable difference for your business.
              </p>
            </div>
            <div className="flex items-center gap-2 text-evliqLightTextSecondary text-sm flex-shrink-0">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
              <span>Drag to explore</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </div>
          </div>
        </div>

        {/* Horizontal scrolling strip */}
        <div
          ref={scrollRef}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          className={`flex gap-6 overflow-x-auto pb-6 px-6 md:px-12 select-none ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div className="flex-shrink-0 w-2" />
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
          <div className="flex-shrink-0 w-2" />
        </div>

        {/* Bottom */}
        <div className="max-w-7xl mx-auto px-6 mt-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-evliqLightTextSecondary text-sm">
            These are sample showcases.{" "}
            <a href="#contact" className="text-evliqMain hover:underline underline-offset-4">Contact us</a>{" "}
            to discuss your project.
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 border border-evliqMain/50 text-evliqMain px-6 py-3 rounded-md text-sm font-semibold hover:bg-evliqMain hover:text-evliqBackground transition-all duration-300"
          >
            Start Your Project →
          </motion.a>
        </div>
      </div>
    </section>
  );
}
