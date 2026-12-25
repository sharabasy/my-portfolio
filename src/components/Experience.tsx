"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experience } from "@/lib/content";
import { useApp } from "@/context/AppProvider";
import SectionHeading from "@/components/SectionHeading";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Experience() {
  const { lang } = useApp();
  const lineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start 0.75", "end 0.55"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.5,
  });

  return (
    <section
      id="experience"
      className="relative mx-auto max-w-[1400px] px-[6vw] py-[110px]"
    >
      <SectionHeading word="JOURNEY" label={experience.title[lang]} />

      <div ref={lineRef} className="relative mx-auto max-w-[860px] ps-[38px]">
        <div
          aria-hidden
          className="absolute bottom-0 start-[9px] top-0 w-[2.5px] rounded bg-[#60a5fa]/20"
        />
        <motion.div
          aria-hidden
          className="absolute bottom-0 start-[9px] top-0 w-[2.5px] origin-top rounded bg-gradient-to-b from-[#60a5fa] to-transparent"
          style={{ scaleY: lineScale }}
        />

        {experience.items.map((item, i) => (
          <motion.article
            key={item.role.en}
            initial={{ opacity: 0, x: lang === "ar" ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-60px" }}
            transition={{ duration: 0.85, delay: i * 0.12, ease: EASE }}
            className="relative mb-[26px] rounded-[26px] border border-[#60a5fa]/25 bg-white/50 p-[30px] backdrop-blur transition-colors duration-300 hover:border-[#60a5fa] dark:bg-white/[0.045]"
          >
            <span
              aria-hidden
              className="absolute -start-[38px] top-[38px] h-[15px] w-[15px] rounded-full bg-[#60a5fa] shadow-[0_0_0_6px_rgba(37,99,235,0.2),0_0_22px_#2563eb]"
            />
            <h3 className="text-[1.35rem] font-black text-slate-900 dark:text-white">
              {item.role[lang]}
            </h3>
            <div className="my-2 font-extrabold text-[var(--accent)]">
              {item.place[lang]} · {item.period[lang]}
            </div>
            <ul className="space-y-2 leading-[1.85] text-slate-600 dark:text-[#9db2d8]">
              {item.points[lang].map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span aria-hidden className="text-[var(--accent)]">
                    ▸
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
