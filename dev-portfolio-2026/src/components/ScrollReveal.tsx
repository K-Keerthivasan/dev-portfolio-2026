"use client";

import { motion, type Variants } from "framer-motion";

type RevealType = "header" | "text" | "card" | "chip" | "section";

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
  type?: RevealType;
  delay?: number;
};

const variants: Record<RevealType, Variants> = {
  header: {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  },
  text: {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  },
  card: {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: "easeOut" } },
  },
  chip: {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
  },
  section: {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  },
};

export default function ScrollReveal({ children, className, type = "section", delay = 0 }: ScrollRevealProps) {
  return (
    <motion.div
      className={className}
      variants={variants[type]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
