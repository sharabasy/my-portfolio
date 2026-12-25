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
      className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-center overflow-hidden px-5 pb-20 pt-32 sm:px-[6vw] sm:pb-28 sm:pt-36"
    >
      <motion.div
        aria-hidden
        dir="ltr"
        className="pointer-events-none absolute left-1/2 top-[11%] whitespace-nowrap bg-gradient-to-b from-[#60a5fa] via-[#2563eb] to-[#1e40af] bg-clip-text text-[clamp(3.3rem,15vw,15rem)] font-black leading-none tracking-tight text-transparent drop-shadow-[0_12px_32px_rgba(37,99,235,0.28)] sm:top-[13%] dark:from-[#dbeafe] dark:via-[#60a5fa] dark:to-[#1d4ed8] dark:drop-shadow-[0_0_34px_rgba(37,99,235,0.4)]"
        style={{ x: wordX, y: wordY, opacity: wordOpacity }}
      >
        PORTFOLIO
      </motion.div>

      <motion.span
        {...rise(0.15)}
        className="absolute start-5 top-[5.5rem] z-10 inline-flex items-center gap-2.5 rounded-full border border-[#2563eb]/25 bg-white/80 px-4 py-2 text-sm font-bold text-slate-800 backdrop-blur sm:start-[6vw] sm:top-24 dark:border-[#60a5fa]/30 dark:bg-white/5 dark:text-slate-100"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-70" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
        </span>
        {lang === "ar"
          ? "متاح لوظائف الفرونت إند"
          : "Available for frontend roles"}
      </motion.span>

      <div className="relative mt-[10vh] grid items-center gap-10 sm:mt-[14vh] sm:gap-12 md:grid-cols-[1.28fr_0.72fr]">
        <div className="min-w-0 text-center md:text-start">
          <motion.h1
            {...rise(0.3)}
            className="mt-6 text-[clamp(1.8rem,8.6vw,3.9rem)] font-black leading-[1.08] sm:leading-[1.04] text-slate-900 md:whitespace-nowrap dark:text-white"
          >
            {profile.name[lang]}
          </motion.h1>

          <motion.div
            {...rise(0.45)}
            className="mt-3 bg-gradient-to-r from-[#1d4ed8] via-[#2563eb] to-[#0284c7] bg-clip-text text-[clamp(1.05rem,4.6vw,1.7rem)] dark:from-[#60a5fa] dark:via-[#93c5fd] dark:to-[#2563eb] font-extrabold text-transparent"
          >
            {profile.role[lang]}
          </motion.div>

          <motion.p
            {...rise(0.6)}
            className="mx-auto mt-5 max-w-[620px] text-base leading-[1.85] text-slate-600 sm:text-lg md:mx-0 dark:text-[#9db2d8]"
          >
            {profile.location[lang]}
            {lang === "ar" ? (
              <>
                {" — ببني تطبيقات ويب حية شغالة فعليًا، وحاليًا بدرّس "}
                <bdi>ICT</bdi>
                {" و "}
                <bdi>Capstone</bdi>
                {" و "}
                <bdi>Robotics</bdi>
                {" وبصمم واجهات تفضل في الذاكرة."}
              </>
            ) : (
              " — I build live production web apps, currently teaching ICT, Capstone and Robotics while crafting interfaces people remember."
            )}
          </motion.p>

          <motion.div
            {...rise(0.78)}
            className="mx-auto mt-9 grid w-full max-w-[430px] grid-cols-2 gap-3 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center sm:gap-3.5 md:mx-0 md:justify-start"
          >
            <a
              href="#projects"
              data-cursor-grow
              className="flex items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-br from-[#2563eb] to-[#60a5fa] px-4 py-3.5 text-sm font-extrabold text-white shadow-[0_16px_40px_-12px_#2563eb] transition duration-300 hover:-translate-y-1 hover:scale-[1.02] sm:px-8 sm:py-4 sm:text-base"
            >
              {lang === "ar" ? "شوف شغلي" : "View my work"}
            </a>
            <a
              href="#contact"
              data-cursor-grow
              className="flex items-center justify-center whitespace-nowrap rounded-full border border-[#2563eb]/30 bg-white/75 px-4 py-3.5 text-sm font-extrabold text-slate-800 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#60a5fa] hover:text-[var(--accent)] sm:px-8 sm:py-4 sm:text-base dark:border-[#60a5fa]/35 dark:bg-white/5 dark:text-slate-100"
            >
              {lang === "ar" ? "كلمني" : "Contact me"}
            </a>
            <a
              href="/cv/CV-Saudi.pdf"
              download
              data-cursor-grow
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#2563eb]/30 bg-white/75 px-4 py-3.5 text-sm font-extrabold text-slate-800 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#60a5fa] hover:text-[var(--accent)] sm:px-6 sm:py-4 sm:text-base dark:border-[#60a5fa]/35 dark:bg-white/5 dark:text-slate-100"
            >
              <Download size={17} />
              {lang === "ar" ? "CV السعودية" : "CV — Saudi"}
            </a>
            <a
              href="/cv/CV-Egypt.pdf"
              download
              data-cursor-grow
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#2563eb]/30 bg-white/75 px-4 py-3.5 text-sm font-extrabold text-slate-800 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#60a5fa] hover:text-[var(--accent)] sm:px-6 sm:py-4 sm:text-base dark:border-[#60a5fa]/35 dark:bg-white/5 dark:text-slate-100"
            >
              <Download size={17} />
              {lang === "ar" ? "CV مصر" : "CV — Egypt"}
            </a>
          </motion.div>
        </div>

        <motion.div
          {...rise(0.45)}
          className="relative mx-auto w-[min(300px,76vw)] sm:w-[min(340px,78vw)]"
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
            <span className="animate-floaty absolute start-0 top-[-3%] sm:start-[2%] rounded-full border border-[#2563eb]/25 bg-white/85 px-3.5 py-1.5 text-xs font-extrabold text-slate-800 shadow-[0_10px_28px_-12px_rgba(30,64,175,0.45)] backdrop-blur sm:px-4 sm:py-2 sm:text-[13px] dark:border-[#60a5fa]/30 dark:bg-[#080e20]/60 dark:shadow-none dark:text-slate-100">
              React.js
            </span>
            <span
              className="animate-floaty absolute bottom-[6%] end-0 sm:end-[-8%] rounded-full border border-[#2563eb]/25 bg-white/85 px-3.5 py-1.5 text-xs font-extrabold text-slate-800 shadow-[0_10px_28px_-12px_rgba(30,64,175,0.45)] backdrop-blur sm:px-4 sm:py-2 sm:text-[13px] dark:border-[#60a5fa]/30 dark:bg-[#080e20]/60 dark:shadow-none dark:text-slate-100"
              style={{ animationDelay: "1.2s" }}
            >
              Next.js
            </span>
            <span
              className="animate-floaty absolute -bottom-[5%] start-[6%] sm:start-[10%] rounded-full border border-[#2563eb]/25 bg-white/85 px-3.5 py-1.5 text-xs font-extrabold text-slate-800 shadow-[0_10px_28px_-12px_rgba(30,64,175,0.45)] backdrop-blur sm:px-4 sm:py-2 sm:text-[13px] dark:border-[#60a5fa]/30 dark:bg-[#080e20]/60 dark:shadow-none dark:text-slate-100"
              style={{ animationDelay: "2.1s" }}
            >
              TypeScript
            </span>
            <span
              className="animate-floaty absolute end-0 top-[22%] rounded-full border border-[#2563eb]/25 bg-white/85 px-3.5 py-1.5 text-xs font-extrabold text-slate-800 shadow-[0_10px_28px_-12px_rgba(30,64,175,0.45)] backdrop-blur sm:px-4 sm:py-2 sm:text-[13px] dark:border-[#60a5fa]/30 dark:bg-[#080e20]/60 dark:shadow-none dark:text-slate-100 sm:end-[-12%]"
              style={{ animationDelay: "0.7s" }}
            >
              Tailwind CSS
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
