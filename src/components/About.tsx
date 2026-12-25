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

function expandBidiWords(text: string): string[] {
  return text
    .split(" ")
    .flatMap((word) => {
      const m = word.match(/^(و|بـ|لـ|فـ)([A-Za-z].*)$/);
      return m ? [m[1], m[2]] : [word];
    })
    .filter(Boolean);
}

function BidiWord({ word, rtl = false }: { word: string; rtl?: boolean }) {
  const m = word.match(
    /^([A-Za-z0-9](?:[A-Za-z0-9+#/-]|\.(?=[A-Za-z0-9]))*)([.,،؛:!?]*)$/,
  );
  if (!m) return <>{word}</>;
  if (rtl && m[2]) {
    return (
      <span dir="rtl">
        <bdi>{m[1]}</bdi>
        {m[2]}
      </span>
    );
  }
  return (
    <>
      <bdi>{m[1]}</bdi>
      {m[2]}
    </>
  );
}

function ScrubWord({
  progress,
  range,
  rtl,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  rtl?: boolean;
  children: string;
}) {
  const opacity = useTransform(progress, range, [0.13, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      <BidiWord word={children} rtl={rtl} />{" "}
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
      className="rounded-[26px] border border-[#2563eb]/20 bg-white/75 px-4 py-7 text-center shadow-[0_18px_45px_-24px_rgba(30,64,175,0.35)] backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-[#60a5fa] sm:px-6 sm:py-9 dark:border-[#60a5fa]/25 dark:bg-white/[0.045] dark:shadow-none"
    >
      <div className="bg-gradient-to-b from-slate-900 to-[#2563eb] bg-clip-text text-4xl sm:text-5xl font-black text-transparent dark:from-white dark:to-[#60a5fa]">
        {display}+
      </div>
      <p className="mt-2 text-sm font-bold text-slate-600 sm:text-base dark:text-[#9db2d8]">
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
    offset: ["start 0.85", "end 0.35"],
  });

  const words = expandBidiWords(about.text[lang]);

  return (
    <section
      id="about"
      className="relative mx-auto max-w-[1400px] scroll-mt-16 px-5 py-20 sm:scroll-mt-20 sm:px-[6vw] sm:py-[110px]"
    >
      <SectionHeading word="ABOUT ME" label={about.title[lang]} />

      <p
        ref={textRef}
        className="mx-auto max-w-[980px] text-center text-[clamp(1.15rem,5.4vw,2.15rem)] sm:text-[clamp(1.35rem,3vw,2.15rem)] font-bold leading-[1.75] text-slate-900 dark:text-[#eef4ff]"
      >
        {words.map((word, i) => (
          <ScrubWord
            key={`${lang}-${i}`}
            progress={scrollYProgress}
            rtl={lang === "ar"}
            range={[i / words.length, (i + 1) / words.length]}
          >
            {word}
          </ScrubWord>
        ))}
      </p>

      <div className="mt-14 grid grid-cols-2 gap-3.5 sm:mt-[76px] sm:gap-5 md:grid-cols-4">
        {STATS.map((stat) => (
          <StatCard key={stat.en} value={stat.value} label={stat[lang]} />
        ))}
      </div>
    </section>
  );
}
