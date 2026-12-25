"use client";

import { useEffect } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { profile } from "@/lib/content";
import { useApp } from "@/context/AppProvider";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const { lang, loaded } = useApp();

  const { scrollY } = useScroll();
  const wordY = useTransform(scrollY, [0, 900], [0, 300]);
  const wordOpacity = useTransform(scrollY, [0, 900], [0.9, 0.15]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const portraitX = useSpring(
    useTransform(mx, (v) => v * 22),
    {
      stiffness: 60,
      damping: 18,
    },
  );
  const portraitY = useSpring(
    useTransform(my, (v) => v * 18),
    {
      stiffness: 60,
      damping: 18,
    },
  );
  const wordMouse = useSpring(
    useTransform(mx, (v) => v * -30),
    {
      stiffness: 50,
      damping: 18,
    },
  );
  const wordX = useTransform(wordMouse, (v) => `calc(-50% + ${v}px)`);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mx, my]);

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 44, filter: "blur(14px)" },
    animate: loaded
      ? { opacity: 1, y: 0, filter: "blur(0px)" }
      : { opacity: 0, y: 44, filter: "blur(14px)" },
    transition: { duration: 1, delay, ease: EASE },
  });

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-screen max-w-[1400px] flex-col justify-center overflow-hidden px-[6vw] pb-28 pt-36"
    >
      <motion.div
        aria-hidden
        dir="ltr"
        className="pointer-events-none absolute left-1/2 top-[13%] whitespace-nowrap bg-gradient-to-b from-[#dbeafe] via-[#60a5fa] to-[#1d4ed8] bg-clip-text text-[clamp(4.5rem,15.5vw,15rem)] font-black leading-none tracking-tight text-transparent drop-shadow-[0_0_34px_rgba(37,99,235,0.4)]"
        style={{ x: wordX, y: wordY, opacity: wordOpacity }}
      >
        PORTFOLIO
      </motion.div>

      <motion.span
        {...rise(0.15)}
        className="absolute start-[6vw] top-24 z-10 inline-flex items-center gap-2.5 rounded-full border border-[#60a5fa]/30 bg-white/50 px-4 py-2 text-sm font-bold text-slate-800 backdrop-blur dark:bg-white/5 dark:text-slate-100"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-70" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
        </span>
        {lang === "ar"
          ? "متاح لوظائف الفرونت إند"
          : "Available for frontend roles"}
      </motion.span>

      <div className="relative mt-[14vh] grid items-center gap-12 md:grid-cols-[1.28fr_0.72fr]">
        <div className="min-w-0 text-center md:text-start">
          <motion.h1
            {...rise(0.3)}
            className="mt-6 text-[clamp(1.9rem,4vw,3.9rem)] font-black leading-[1.04] text-slate-900 md:whitespace-nowrap dark:text-white"
          >
            {profile.name[lang]}
          </motion.h1>

          <motion.div
            {...rise(0.45)}
            className="mt-3 bg-gradient-to-r from-[#60a5fa] via-[#93c5fd] to-[#2563eb] bg-clip-text text-[clamp(1.15rem,2.2vw,1.7rem)] font-extrabold text-transparent"
          >
            {profile.role[lang]}
          </motion.div>

          <motion.p
            {...rise(0.6)}
            className="mx-auto mt-5 max-w-[620px] text-lg leading-[1.85] text-slate-600 md:mx-0 dark:text-[#9db2d8]"
          >
            {profile.location[lang]}
            {lang === "ar"
              ? " — ببني تطبيقات ويب حية شغالة فعليًا، وحاليًا بدرّس ICT وCapstone وRobotics وبصمم واجهات تفضل في الذاكرة."
              : " — I build live production web apps, currently teaching ICT, Capstone and Robotics while crafting interfaces people remember."}
          </motion.p>

          <motion.div
            {...rise(0.78)}
            className="mt-9 flex flex-wrap justify-center gap-3.5 md:justify-start"
          >
            <a
              href="#projects"
              className="rounded-full bg-gradient-to-br from-[#2563eb] to-[#60a5fa] px-8 py-4 font-extrabold text-white shadow-[0_16px_40px_-12px_#2563eb] transition duration-300 hover:-translate-y-1 hover:scale-[1.02]"
            >
              {lang === "ar" ? "شوف شغلي" : "View my work"}
            </a>
            <a
              href="#contact"
              className="rounded-full border border-[#60a5fa]/35 bg-white/50 px-8 py-4 font-extrabold text-slate-800 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#60a5fa] hover:text-[var(--accent)] dark:bg-white/5 dark:text-slate-100"
            >
              {lang === "ar" ? "كلمني" : "Contact me"}
            </a>
            <a
              href="/cv/CV-Saudi.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-[#60a5fa]/35 bg-white/50 px-6 py-4 font-extrabold text-slate-800 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#60a5fa] hover:text-[var(--accent)] dark:bg-white/5 dark:text-slate-100"
            >
              <Download size={17} />
              {lang === "ar" ? "CV السعودية" : "CV — Saudi"}
            </a>
            <a
              href="/cv/CV-Egypt.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-[#60a5fa]/35 bg-white/50 px-6 py-4 font-extrabold text-slate-800 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#60a5fa] hover:text-[var(--accent)] dark:bg-white/5 dark:text-slate-100"
            >
              <Download size={17} />
              {lang === "ar" ? "CV مصر" : "CV — Egypt"}
            </a>
          </motion.div>
        </div>

        <motion.div
          {...rise(0.45)}
          className="relative mx-auto w-[min(340px,78vw)]"
        >
          <motion.div
            className="relative aspect-square w-full"
            style={{ x: portraitX, y: portraitY }}
          >
            <div
              aria-hidden
              className="animate-orbit-spin absolute inset-0 rounded-full border-[1.5px] border-[#60a5fa]/40"
            >
              <span className="absolute -top-[7px] left-1/2 h-[13px] w-[13px] -translate-x-1/2 rounded-full bg-[#93c5fd] shadow-[0_0_20px_6px_#60a5fa]" />
            </div>
            <div className="absolute inset-[7%] overflow-hidden rounded-full border-2 border-[#93c5fd]/40 shadow-[0_40px_90px_-25px_rgba(37,99,235,0.65)]">
              <Image
                src="/images/profile.jpg"
                alt={profile.name[lang]}
                fill
                priority
                sizes="340px"
                className="object-cover"
              />
            </div>
            <span className="animate-floaty absolute start-[2%] top-[-3%] rounded-full border border-[#60a5fa]/30 bg-white/60 px-4 py-2 text-[13px] font-extrabold text-slate-800 backdrop-blur dark:bg-[#080e20]/60 dark:text-slate-100">
              React.js
            </span>
            <span
              className="animate-floaty absolute end-[-12%] top-[22%] rounded-full border border-[#60a5fa]/30 bg-white/60 px-4 py-2 text-[13px] font-extrabold text-slate-800 backdrop-blur dark:bg-[#080e20]/60 dark:text-slate-100"
              style={{ animationDelay: "0.7s" }}
            >
              Tailwind CSS
            </span>
            <span
              className="animate-floaty absolute bottom-[6%] end-[-8%] rounded-full border border-[#60a5fa]/30 bg-white/60 px-4 py-2 text-[13px] font-extrabold text-slate-800 backdrop-blur dark:bg-[#080e20]/60 dark:text-slate-100"
              style={{ animationDelay: "1.2s" }}
            >
              Next.js
            </span>
            <span
              className="animate-floaty absolute -bottom-[5%] start-[10%] rounded-full border border-[#60a5fa]/30 bg-white/60 px-4 py-2 text-[13px] font-extrabold text-slate-800 backdrop-blur dark:bg-[#080e20]/60 dark:text-slate-100"
              style={{ animationDelay: "2.1s" }}
            >
              TypeScript
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-9 end-[6vw] flex items-center gap-2 text-xs font-extrabold tracking-[0.35em] text-slate-500 dark:text-[#9db2d8]"
        dir="ltr"
      >
        SCROLL
        <ArrowDown size={15} className="animate-bounce" />
      </motion.div>
    </section>
  );
}
