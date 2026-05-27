"use client";

import { motion, type Variants } from "motion/react";
import { type ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "article" | "ul" | "li" | "header" | "footer";
  once?: boolean;
};

const variants: Variants = {
  hidden: { opacity: 0.001, y: 24 },
  shown: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
  once = true,
}: Props) {
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      initial="hidden"
      whileInView="shown"
      viewport={{ once, amount: 0.1 }}
      variants={{
        ...variants,
        hidden: { ...variants.hidden, y },
        shown: {
          ...variants.shown,
          transition: { ...variants.shown.transition, delay },
        },
      }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
