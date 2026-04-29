"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface RotatingTextProps {
  words: string[];
  className?: string;
  interval?: number;
}

export function RotatingText({ words, className, interval = 3000 }: RotatingTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % words.length);
  }, [words.length]);

  useEffect(() => {
    const timer = setInterval(next, interval);
    return () => clearInterval(timer);
  }, [next, interval]);

  const currentWord = words[currentIndex];

  return (
    <span className={cn("inline-flex overflow-hidden", className)}>
      <AnimatePresence mode="wait">
        <motion.span
          key={currentWord}
          className="inline-flex"
          initial="enter"
          animate="visible"
          exit="exit"
        >
          {currentWord.split("").map((char, i) => (
            <motion.span
              key={`${currentWord}-${i}`}
              className="inline-block"
              style={{ whiteSpace: char === " " ? "pre" : undefined }}
              variants={{
                enter: {
                  y: 40,
                  opacity: 0,
                  filter: "blur(8px)",
                  scale: 0.8,
                  rotateX: 90,
                },
                visible: {
                  y: 0,
                  opacity: 1,
                  filter: "blur(0px)",
                  scale: 1,
                  rotateX: 0,
                  transition: {
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                    delay: i * 0.04,
                  },
                },
                exit: {
                  y: -30,
                  opacity: 0,
                  filter: "blur(6px)",
                  scale: 0.9,
                  rotateX: -60,
                  transition: {
                    duration: 0.25,
                    delay: i * 0.02,
                  },
                },
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
