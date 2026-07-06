"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Direction the element travels in from. */
  direction?: "up" | "down" | "left" | "right" | "none";
  delay?: number;
  /** Render as a different element (e.g. "li", "article"). */
  as?: "div" | "li" | "article" | "section" | "span";
}

const offset = 28;

/**
 * Scroll-triggered fade + slide reveal. Respects prefers-reduced-motion
 * by collapsing to a simple fade. Animates once when it enters the viewport.
 */
export function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  const hidden = reduce
    ? { opacity: 0 }
    : {
        opacity: 0,
        y: direction === "up" ? offset : direction === "down" ? -offset : 0,
        x: direction === "left" ? offset : direction === "right" ? -offset : 0,
      };

  const variants: Variants = {
    hidden,
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <MotionTag
      className={cn(className)}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </MotionTag>
  );
}
