"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/content";
import { useApp } from "@/context/AppProvider";
import SectionHeading from "@/components/SectionHeading";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Skills() {
  const { lang } = useApp();

  return (
    <section
      id="skills"
      className="relative mx-auto max-w-[1400px] scroll-mt-16 px-5 py-20 sm:scroll-mt-20 sm:px-[6vw] sm:py-[110px]"
    >
      <SectionHeading
        word="SKILLS"
        label={
          skills.title?.[lang] ?? (lang === "ar" ? "مهاراتي" : "My Skills")
        }
      />
      <div className="mx-auto flex max-w-[1000px] flex-wrap justify-center gap-2.5 sm:gap-3.5">
        {skills.items.map((skill, i) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, margin: "-40px" }}
            transition={{ duration: 0.6, delay: i * 0.045, ease: EASE }}
            whileHover={{ y: -4, scale: 1.05 }}
            data-cursor-grow
            className="cursor-default rounded-full border border-[#2563eb]/25 bg-white/75 px-5 py-2.5 text-sm font-extrabold text-slate-800 shadow-[0_12px_30px_-18px_rgba(30,64,175,0.4)] backdrop-blur transition-colors duration-300 hover:border-transparent hover:bg-[#2563eb] hover:text-white hover:shadow-[0_16px_36px_-12px_#2563eb] sm:px-7 sm:py-3.5 sm:text-[1.05rem] dark:border-[#60a5fa]/30 dark:bg-white/[0.045] dark:shadow-none dark:text-slate-100"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </section>
  );
}
