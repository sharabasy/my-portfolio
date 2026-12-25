"use client";

import { motion, type Variants } from "framer-motion";

type Props = {
  word: string;
  label: string;
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const wrapper: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055 } },
};

const letter: Variants = {
  hidden: { y: "118%", rotateX: -72, opacity: 0 },
  show: {
    y: 0,
    rotateX: 0,
    opacity: 1,
    transition: { duration: 0.95, ease: EASE },
  },
};

const pill: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.92 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, delay: 0.45, ease: EASE },
  },
};

export default function SectionHeading({ word, label }: Props) {
  return (
    <motion.div
      className="relative mb-10 text-center sm:mb-16"
      variants={wrapper}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.55 }}
    >
      <h2
        aria-label={word}
        dir="ltr"
        className="flex flex-row flex-wrap items-end justify-center text-[clamp(2.4rem,11.5vw,9.5rem)] font-black uppercase leading-[0.98] tracking-tight"
        style={{ perspective: 900 }}
      >
        {word.split("").map((char, i) =>
          char === " " ? (
            <span key={i} aria-hidden className="w-[0.38em]" />
          ) : (
            <span
              key={i}
              aria-hidden
              className="inline-block overflow-hidden px-[0.18em] -mx-[0.16em] pb-[0.1em] -mb-[0.1em] drop-shadow-[0_10px_28px_rgba(37,99,235,0.22)] dark:drop-shadow-[0_0_22px_rgba(37,99,235,0.35)]"
            >
              <motion.span
                variants={letter}
                className="inline-block px-[0.16em] -mx-[0.16em] bg-gradient-to-b from-[#172554] via-[#1d4ed8] to-[#3b82f6] bg-clip-text text-transparent dark:from-white dark:via-[#bfdbfe] dark:to-[#1d4ed8]"
              >
                {char}
              </motion.span>
            </span>
          ),
        )}
      </h2>

      <motion.span
        variants={pill}
        className="mt-6 inline-block rounded-full border border-[#2563eb]/35 bg-white/70 px-5 py-1.5 text-sm font-bold text-[#1d4ed8] backdrop-blur dark:border-[var(--accent)]/50 dark:bg-[var(--accent)]/10 dark:text-[var(--accent)]"
      >
        {label}
      </motion.span>
    </motion.div>
  );
}
