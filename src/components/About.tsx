"use client";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppProvider";
import { about } from "@/lib/content";

export default function About() {
  const { lang } = useApp();
  const words = about.text[lang].split(" ");
  return (
    <section id="about" className="mx-auto max-w-4xl px-6 py-24 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="text-4xl font-extrabold"
      >
        {about.title[lang]}
      </motion.h2>

      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-60px" }}
        variants={{ visible: { transition: { staggerChildren: 0.02 } } }}
        className="mt-8 text-lg leading-relaxed text-slate-500 dark:text-slate-400"
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
            }}
            className="inline-block"
          >
            {word}
            {"\u00A0"}
          </motion.span>
        ))}
      </motion.p>
    </section>
  );
}