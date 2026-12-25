"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useApp } from "@/context/AppProvider";

const LINKS = [
  { id: "home", en: "Home", ar: "الرئيسية" },
  { id: "about", en: "About", ar: "عني" },
  { id: "projects", en: "Projects", ar: "المشاريع" },
  { id: "skills", en: "Skills", ar: "المهارات" },
  { id: "experience", en: "Experience", ar: "الخبرة" },
  { id: "contact", en: "Contact", ar: "تواصل" },
];

export default function Navbar() {
  const { lang, setLang, theme, toggleTheme } = useApp();
  const [active, setActive] = useState("home");

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[200] h-[3px] origin-left bg-gradient-to-r from-[#2563eb] to-[#60a5fa] shadow-[0_0_14px_#2563eb] rtl:origin-right"
        style={{ scaleX: progress }}
      />

      <header className="fixed left-1/2 top-[18px] z-[150] max-w-[96vw] -translate-x-1/2">
        <nav className="flex items-center gap-1 overflow-x-auto rounded-full border border-[#60a5fa]/25 bg-white/60 p-[7px] shadow-[0_18px_50px_-18px_rgba(0,0,0,0.8)] backdrop-blur-2xl [scrollbar-width:none] dark:bg-[#080e20]/55 [&::-webkit-scrollbar]:hidden">
          {LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setActive(link.id)}
                className={`relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition-colors duration-300 hover:text-[var(--accent)] ${
                  isActive
                    ? "text-white hover:text-white"
                    : "text-slate-800 dark:text-slate-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-br from-[#2563eb] to-[#60a5fa] shadow-[0_8px_26px_-8px_#2563eb]"
                  />
                )}
                <span className="relative z-10">{link[lang]}</span>
              </a>
            );
          })}

          <button
            type="button"
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            className="whitespace-nowrap rounded-full border border-[#60a5fa]/30 bg-white/40 px-3.5 py-2 text-sm font-extrabold text-slate-800 transition duration-300 hover:-translate-y-px hover:border-[#60a5fa] hover:text-[var(--accent)] dark:bg-white/5 dark:text-slate-100"
          >
            {lang === "ar" ? "English" : "العربية"}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Light theme" : "Dark theme"}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#60a5fa]/30 bg-white/40 text-slate-800 transition duration-300 hover:-translate-y-px hover:rotate-12 hover:border-[#60a5fa] hover:text-[var(--accent)] dark:bg-white/5 dark:text-slate-100"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </nav>
      </header>
    </>
  );
}