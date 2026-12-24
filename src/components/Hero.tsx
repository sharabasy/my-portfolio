"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppProvider";
import { profile } from "@/lib/content";

const roles = {
  en: [
    "Frontend Engineer",
    "React.js Developer",
    "Next.js Developer",
    "UI Builder",
  ],
  ar: ["مهندس واجهات أمامية", "مطور React.js", "مطور Next.js", "صانع واجهات"],
};

function Typing() {
  const { lang, loaded } = useApp();
  const [text, setText] = useState("");
  useEffect(() => {
    if (!loaded) return;
    const words = roles[lang];
    let word = 0,
      char = 0,
      deleting = false;
    const timer = setInterval(() => {
      const current = words[word];
      char += deleting ? -1 : 1;
      setText(current.slice(0, Math.max(0, char)));
      if (!deleting && char === current.length) {
        deleting = true;
        char = current.length + 14;
      } else if (deleting && char <= 0) {
        deleting = false;
        word = (word + 1) % words.length;
      }
    }, 65);
    return () => clearInterval(timer);
  }, [lang, loaded]);
  return (
    <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
      {text}
      <span className="animate-pulse text-blue-600">|</span>
    </span>
  );
}

export default function Hero() {
  const { lang, loaded } = useApp();
  const show = loaded ? "visible" : "hidden";
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 36 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-screen max-w-6xl flex-col-reverse items-center justify-center gap-14 px-6 pt-28 md:flex-row"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate={show}
        className="flex-1 text-center md:text-start"
      >
        <motion.p
          variants={item}
          className="inline-flex items-center gap-2 rounded-full border border-blue-600/30 bg-blue-600/10 px-4 py-1.5 text-sm font-medium text-blue-600"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
            <span className="h-2 w-2 rounded-full bg-green-500" />
          </span>
          {lang === "ar"
            ? "متاح لوظائف فرونت إند"
            : "Available for Frontend roles"}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 whitespace-nowrap text-[clamp(1.9rem,4.2vw,3.4rem)] font-extrabold leading-[1.2]"
        >
          {lang === "ar" ? (
            "عبد الرحمن الشرباصي"
          ) : (
            <>
              Abdelrahman El Sharabasy
            </>
          )}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-2 text-2xl font-semibold md:text-3xl"
        >
          <Typing />
        </motion.p>
        <motion.p
          variants={item}
          className="mt-3 text-slate-500 dark:text-slate-400"
        >
          {profile.location[lang]}
        </motion.p>

        <motion.div
          variants={item}
          className="mx-auto mt-9 grid max-w-md grid-cols-2 gap-3 md:mx-0"
        >
          <a
            href="#projects"
            className="group relative overflow-hidden rounded-full bg-blue-600 px-5 py-3.5 text-center font-medium text-white shadow-lg shadow-blue-600/30 transition hover:scale-105"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition duration-700 group-hover:translate-x-full" />
            {lang === "ar" ? "شوف شغلي" : "View my work"}
          </a>
          <a
            href="#contact"
            className="rounded-full border border-slate-300 px-5 py-3.5 text-center font-medium transition hover:scale-105 hover:border-blue-600 hover:text-blue-600 dark:border-slate-700"
          >
            {lang === "ar" ? "تواصل معي" : "Contact me"}
          </a>
          <a
            href="/cv/CV-Saudi.pdf"
            download
            className="rounded-full border border-slate-300 px-5 py-3.5 text-center font-medium transition hover:scale-105 hover:border-blue-600 hover:text-blue-600 dark:border-slate-700"
          >
            {lang === "ar" ? "تحميل CV (السعودية)" : "Download CV (Saudi)"}
          </a>
          <a
            href="/cv/CV-Egypt.pdf"
            download
            className="rounded-full border border-slate-300 px-5 py-3.5 text-center font-medium transition hover:scale-105 hover:border-blue-600 hover:text-blue-600 dark:border-slate-700"
          >
            {lang === "ar" ? "تحميل CV (مصر)" : "Download CV (Egypt)"}
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
        animate={loaded ? { opacity: 1, scale: 1, rotate: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative shrink-0"
      >
        <div className="absolute -inset-3 animate-[spin_14s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,#2563eb,#60a5fa,transparent,#2563eb)] opacity-80 blur-[2px]" />
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/images/profile.jpg"
            alt={profile.name[lang]}
            width={380}
            height={380}
            preload
            className="relative h-72 w-72 rounded-full object-cover shadow-2xl md:h-96 md:w-96"
          />
        </motion.div>
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white shadow-lg shadow-blue-600/40"
        >
          React · Next.js · TypeScript
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-slate-400 md:flex"
      >
        {lang === "ar" ? "انزل" : "Scroll"}
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="block h-8 w-5 rounded-full border-2 border-slate-400 p-1"
        >
          <span className="block h-2 w-1 rounded-full bg-blue-600" />
        </motion.span>
      </motion.a>
    </section>
  );
}
