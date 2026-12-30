"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type RevealVariant = "fade-up" | "scale-in" | "slide-left" | "slide-right";

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

const INITIAL_MAP: Record<RevealVariant, { opacity: number; x?: number; y?: number; scale?: number }> = {
  "fade-up": { opacity: 0, y: 22 },
  "scale-in": { opacity: 0, scale: 0.96 },
  "slide-left": { opacity: 0, x: -24 },
  "slide-right": { opacity: 0, x: 24 },
};

export function ScrollReveal({
  children,
  variant = "fade-up",
  delay = 0,
  className,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={INITIAL_MAP[variant]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.52,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
