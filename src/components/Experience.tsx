"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { useApp } from "@/context/AppProvider";
import { experience } from "@/lib/content";

export default function Experience() {
  const { lang } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-24">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="text-center text-4xl font-extrabold"
      >
        {experience.title[lang]}
      </motion.h2>

      <div ref={ref} className="relative mt-14 ps-8">
        <div className="absolute bottom-0 start-0 top-0 w-0.5 bg-slate-200 dark:bg-slate-800" />
        <motion.div
          style={{ scaleY }}
          className="absolute bottom-0 start-0 top-0 w-0.5 origin-top bg-gradient-to-b from-blue-600 to-blue-400"
        />

        {experience.items.map((job, i) => (
          <motion.div
            key={job.role.en}
            initial={{ opacity: 0, x: lang === "ar" ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative pb-12 last:pb-0"
          >
            <span className="absolute -start-8 top-1.5 flex h-4 w-4 -translate-x-1/2 rtl:translate-x-1/2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-blue-600 opacity-40" />
              <span className="h-4 w-4 rounded-full border-2 border-white bg-blue-600 shadow-lg shadow-blue-600/40 dark:border-[#0a0f1e]" />
            </span>
            <p className="text-sm font-medium text-blue-600">{job.period[lang]}</p>
            <h3 className="mt-1 text-2xl font-bold">{job.role[lang]}</h3>
            <p className="mt-1 font-medium text-slate-500 dark:text-slate-400">{job.place[lang]}</p>
            <ul className="mt-3 space-y-1.5 text-slate-500 dark:text-slate-400">
              {job.points[lang].map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="text-blue-600">▸</span>
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}