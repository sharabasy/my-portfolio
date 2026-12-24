"use client";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppProvider";
import { skills } from "@/lib/content";

export default function Skills() {
  const { lang } = useApp();
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="text-center text-4xl font-extrabold"
      >
        {lang === "ar" ? "مهاراتي" : "My Skills"}
      </motion.h2>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-60px" }}
        variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
        className="mt-12 flex flex-wrap justify-center gap-3"
      >
        {skills.items.map((skill) => (
          <motion.span
            key={skill}
            variants={{
              hidden: { opacity: 0, y: 24, scale: 0.9 },
              visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: "easeOut" } },
            }}
            whileHover={{ scale: 1.1, y: -3 }}
            className="cursor-default rounded-full border border-slate-300 px-5 py-2.5 font-medium transition-colors hover:border-blue-600 hover:bg-blue-600 hover:text-white hover:shadow-lg hover:shadow-blue-600/30 dark:border-slate-700"
          >
            {skill}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
}