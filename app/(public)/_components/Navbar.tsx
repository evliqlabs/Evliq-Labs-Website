"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Services", anchor: "services" },
  { name: "Process", anchor: "process" },
  { name: "Pricing", anchor: "pricing" },
  { name: "Why Us", anchor: "why" },
  { name: "Gem Industry", anchor: null, href: "/gems" },
  { name: "Contact", anchor: "contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isGemPage = pathname === "/gems";

  function getHref(link: typeof navLinks[0]) {
    if (link.anchor === null) return link.href!;
    // On gem page — go back to homepage section
    if (isGemPage) return `/#${link.anchor}`;
    return `#${link.anchor}`;
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 backdrop-blur-md bg-evliqBackground/90 border-b border-white/8"
    >
      {/* Logo */}
      <a href="/" className="group">
        <span className="text-xl font-bold tracking-tight">
          <span className="text-evliqMain">Evliq</span>
          <span className="text-evliqTextPrimary group-hover:text-evliqMain transition-colors duration-300"> Labs</span>
        </span>
      </a>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-7 text-sm text-evliqTextSecondary">
        {navLinks.map((link, i) => (
          <motion.a
            key={link.name}
            href={getHref(link)}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.07 }}
            className={`hover:text-evliqMain transition-colors duration-200 font-medium
              ${link.name === "Gem Industry" ? "text-evliqMain" : ""}
            `}
          >
            {link.name}
          </motion.a>
        ))}
      </div>

      {/* CTA */}
      <motion.a
        href={isGemPage ? "/#contact" : "#contact"}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.04, boxShadow: "0 0 16px rgba(61,190,108,0.35)" }}
        whileTap={{ scale: 0.97 }}
        className="hidden md:flex bg-evliqMain text-evliqBackground px-5 py-2 rounded-md text-sm font-semibold hover:bg-evliqMainHover transition-colors"
      >
        Get a Free Quote
      </motion.a>

      {/* Mobile Menu Button */}
      <button className="md:hidden text-evliqTextPrimary" onClick={() => setMenuOpen(!menuOpen)}>
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {menuOpen
            ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          }
        </svg>
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-evliqBackground border-b border-white/8 px-6 py-6 flex flex-col gap-5 md:hidden"
        >
          {navLinks.map((link) => (
            <a key={link.name} href={getHref(link)} onClick={() => setMenuOpen(false)}
              className={`hover:text-evliqMain transition-colors text-sm font-medium
                ${link.name === "Gem Industry" ? "text-evliqMain" : "text-evliqTextSecondary"}`}>
              {link.name}
            </a>
          ))}
          <a href={isGemPage ? "/#contact" : "#contact"} onClick={() => setMenuOpen(false)}
            className="bg-evliqMain text-evliqBackground px-5 py-2.5 rounded-md text-sm font-semibold text-center">
            Get a Free Quote
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}
