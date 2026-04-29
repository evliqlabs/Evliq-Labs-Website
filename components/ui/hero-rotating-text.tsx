"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

/* 
  Premium rotating text — per-character spring animation
  with a glowing animated underline that draws in on each word
*/

const WORDS = [
  "Business Websites",
  "E-Commerce Stores",
  "Mobile Apps",
  "SaaS Platforms",
  "Landing Pages",
  "Brand Identities",
];

export function HeroRotatingText() {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % WORDS.length);
  }, []);

  useEffect(() => {
    const t = setInterval(next, 3200);
    return () => clearInterval(t);
  }, [next]);

  const word = WORDS[index];

  return (
    <span className="relative inline-flex flex-col items-center">
      {/* Ambient glow blob behind the word */}
      <span className="absolute -inset-x-6 -inset-y-3 bg-white/5 blur-2xl rounded-full pointer-events-none" />

      {/* The animated word */}
      <span
        className={cn(
          "relative inline-flex text-evliqTextPrimary drop-shadow-[0_0_28px_rgba(255,255,255,0.15)]"
        )}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={word}
            className="inline-flex"
          >
            {word.split("").map((char, i) => (
              <motion.span
                key={`${word}-${i}`}
                className="inline-block"
                style={{ whiteSpace: char === " " ? "pre" : undefined }}
                initial={{ y: 36, opacity: 0, filter: "blur(10px)", rotateX: 80 }}
                animate={{
                  y: 0,
                  opacity: 1,
                  filter: "blur(0px)",
                  rotateX: 0,
                  transition: {
                    type: "spring",
                    stiffness: 220,
                    damping: 22,
                    delay: i * 0.038,
                  },
                }}
                exit={{
                  y: -28,
                  opacity: 0,
                  filter: "blur(8px)",
                  transition: { duration: 0.22, delay: i * 0.018 },
                }}
              >
                {char}
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
      </span>

      {/* Animated underline — draws in fresh on each word */}
      <AnimatePresence mode="wait">
        <motion.span
          key={`underline-${word}`}
          className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full"
          style={{
            background:
              "linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.5) 30%, rgba(255,255,255,0.9) 60%, rgba(255,255,255,0) 100%)",
            boxShadow: "0 0 10px 2px rgba(255,255,255,0.1)",
          }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{
            scaleX: 1,
            opacity: 1,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.1 },
          }}
          exit={{ scaleX: 0, opacity: 0, transition: { duration: 0.2 } }}
        />
      </AnimatePresence>
    </span>
  );
}
