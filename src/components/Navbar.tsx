"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useApp } from "@/context/AppProvider";

const links = [
  { href: "#about", en: "About", ar: "عني" },
  { href: "#projects", en: "Projects", ar: "المشاريع" },
  { href: "#skills", en: "Skills", ar: "المهارات" },
  { href: "#experience", en: "Experience", ar: "الخبرة" },
  { href: "#contact", en: "Contact", ar: "تواصل" },
];

export default function Navbar() {
  const { lang, setLang, theme, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const btn =
    "cursor-pointer rounded-full border border-slate-300 transition hover:scale-105 hover:border-blue-600 hover:text-blue-600 dark:border-slate-700";
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-[#0a0f1e]/80">
      <motion.div style={{ scaleX }} className="h-1 origin-left bg-blue-600" />
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#top" className="text-lg font-bold transition hover:text-blue-600">
          {lang === "ar" ? "ع. الشرباصي" : "A. El Sharabasy"}
        </a>
        <div className="hidden gap-6 text-sm md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-blue-600">
              {l[lang]}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setLang(lang === "en" ? "ar" : "en")} className={`${btn} px-4 py-2 text-sm`}>
            {lang === "en" ? "العربية" : "English"}
          </button>
          <button onClick={toggleTheme} aria-label="Theme" className={`${btn} px-3 py-2`}>
            {theme === "dark" ? "☀" : "☾"}
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className={`${btn} p-2 md:hidden`}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="flex flex-col gap-1 px-6 pb-4 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
               className="rounded-lg px-3 py-2 transition hover:bg-slate-100 hover:text-blue-600 dark:hover:bg-slate-800">
              {l[lang]}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}