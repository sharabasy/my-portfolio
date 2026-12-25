"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { about } from "@/lib/content";
import { useApp } from "@/context/AppProvider";
import SectionHeading from "@/components/SectionHeading";

const STATS = [
  { value: 2, en: "Live production projects", ar: "مشاريع حية على الإنترنت" },
  { value: 18, en: "Technologies", ar: "تقنية" },
  { value: 9, en: "Grade levels taught", ar: "صفوف بدرّسها" },
  { value: 5, en: "Student competitions", ar: "مسابقات طلابية" },
];

function ScrubWord({
  progress,
  range,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  children: string;
}) {
  const opacity = useTransform(progress, range, [0.13, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{" "}
    </motion.span>
  );
}

function StatCard({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5, once: false });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div
      ref={ref}
      className="rounded-[26px] border border-[#60a5fa]/25 bg-white/50 px-6 py-9 text-center backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-[#60a5fa] dark:bg-white/[0.045]"
    >
      <div className="bg-gradient-to-b from-slate-900 to-[#2563eb] bg-clip-text text-5xl font-black text-transparent dark:from-white dark:to-[#60a5fa]">
        {display}+
      </div>
      <p className="mt-2 font-bold text-slate-600 dark:text-[#9db2d8]">
        {label}
      </p>
    </div>
  );
}

export default function About() {
  const { lang } = useApp();
  const textRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 0.88", "end 0.45"],
  });

  const words = about.text[lang].split(" ");

  return (
    <section
      id="about"
      className="relative mx-auto max-w-[1400px] px-[6vw] py-[110px]"
    >
      <SectionHeading word="ABOUT ME" label={about.title[lang]} />

      <p
        ref={textRef}
        className="mx-auto max-w-[980px] text-center text-[clamp(1.35rem,3vw,2.15rem)] font-bold leading-[1.75] text-slate-900 dark:text-[#eef4ff]"
      >
        {words.map((word, i) => (
          <ScrubWord
            key={`${lang}-${i}`}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
          >
            {word}
          </ScrubWord>
        ))}
      </p>

      <div className="mt-[76px] grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-5">
        {STATS.map((stat) => (
          <StatCard key={stat.en} value={stat.value} label={stat[lang]} />
        ))}
      </div>
    </section>
  );
}
