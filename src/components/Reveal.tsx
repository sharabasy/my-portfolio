"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

const variants = {
  up: { opacity: 0, y: 100 },
  left: { opacity: 0, x: -120 },
  right: { opacity: 0, x: 120 },
  scale: { opacity: 0, scale: 0.92 },
};

export default function Reveal({
  children,
  delay = 0,
  from = "up",
}: {
  children: ReactNode;
  delay?: number;
  from?: keyof typeof variants;
}) {
  return (
    <motion.div
      initial={variants[from]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: false, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
