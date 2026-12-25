"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { motion, useMotionValue, useScroll, useSpring } from "framer-motion";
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
  const { lang, setLang, theme, toggleTheme, loaded } = useApp();
  const [active, setActive] = useState("home");

  const lockRef = useRef<string | null>(null);
  const lockTimer = useRef<number | undefined>(undefined);

  const unlock = useCallback(() => {
    if (!lockRef.current) return;
    lockRef.current = null;
    window.clearTimeout(lockTimer.current);
    window.dispatchEvent(new CustomEvent("nav-unlock"));
  }, []);

  const handleNavClick = useCallback(
    (id: string) => {
      setActive(id);
      lockRef.current = id;
      window.dispatchEvent(new CustomEvent("nav-lock", { detail: { id } }));
      window.clearTimeout(lockTimer.current);
      lockTimer.current = window.setTimeout(unlock, 2000);
    },
    [unlock],
  );

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>());
  const [pill, setPill] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);

  const measurePill = useCallback(() => {
    const nav = navRef.current;
    const link = linkRefs.current.get(active);
    if (!nav || !link) return;
    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    const next = {
      x: linkRect.left - navRect.left + nav.scrollLeft - nav.clientLeft,
      y: linkRect.top - navRect.top + nav.scrollTop - nav.clientTop,
      width: link.offsetWidth,
      height: link.offsetHeight,
    };
    setPill((prev) =>
      prev &&
      prev.x === next.x &&
      prev.y === next.y &&
      prev.width === next.width &&
      prev.height === next.height
        ? prev
        : next,
    );
  }, [active]);

  useLayoutEffect(measurePill, [measurePill, lang, loaded]);

  useEffect(() => {
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measurePill();
    });
    window.addEventListener("resize", measurePill);
    const observer = new ResizeObserver(measurePill);
    if (navRef.current) observer.observe(navRef.current);
    linkRefs.current.forEach((link) => observer.observe(link));
    return () => {
      cancelled = true;
      window.removeEventListener("resize", measurePill);
      observer.disconnect();
    };
  }, [measurePill]);

  const pillX = useMotionValue(0);
  const pillY = useMotionValue(0);
  const pillW = useMotionValue(0);
  const pillH = useMotionValue(0);
  const pillVel = useRef({ x: 0, y: 0, width: 0, height: 0 });
  const pillPlaced = useRef(false);

  useLayoutEffect(() => {
    if (!pill) return;
    if (!pillPlaced.current) {
      pillPlaced.current = true;
      pillX.set(pill.x);
      pillY.set(pill.y);
      pillW.set(pill.width);
      pillH.set(pill.height);
      return;
    }
    const values = { x: pillX, y: pillY, width: pillW, height: pillH };
    const keys = ["x", "y", "width", "height"] as const;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      let settled = true;
      for (const key of keys) {
        for (let i = 0; i < 2; i++) {
          const h = dt / 2;
          const accel =
            -380 * (values[key].get() - pill[key]) - 34 * pillVel.current[key];
          pillVel.current[key] += accel * h;
          values[key].set(values[key].get() + pillVel.current[key] * h);
        }
        if (
          Math.abs(values[key].get() - pill[key]) > 0.1 ||
          Math.abs(pillVel.current[key]) > 5
        ) {
          settled = false;
        }
      }
      if (settled) {
        keys.forEach((key) => {
          values[key].set(pill[key]);
          pillVel.current[key] = 0;
        });
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [pill, pillX, pillY, pillW, pillH]);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  useEffect(() => {
    if (!loaded) return;
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!sections.length) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      if (lockRef.current) return;
      const probe = window.scrollY + window.innerHeight * 0.42;
      let current = sections[0];
      for (const section of sections) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = section;
      }
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      ) {
        current = sections[sections.length - 1];
      }
      setActive((prev) => (prev === current.id ? prev : current.id));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const onSettled = () => {
      unlock();
      onScroll();
    };
    const onManual = (e: Event) => {
      if (!lockRef.current) return;
      if (
        e.type === "pointerdown" &&
        e.target instanceof Element &&
        e.target.closest("nav")
      ) {
        return;
      }
      if (
        e.type === "keydown" &&
        ![
          "ArrowUp",
          "ArrowDown",
          "PageUp",
          "PageDown",
          "Home",
          "End",
          " ",
        ].includes((e as KeyboardEvent).key)
      ) {
        return;
      }
      unlock();
      onScroll();
    };

    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("scrollend", onSettled);
    window.addEventListener("wheel", onManual, { passive: true });
    window.addEventListener("touchmove", onManual, { passive: true });
    window.addEventListener("pointerdown", onManual);
    window.addEventListener("keydown", onManual);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("scrollend", onSettled);
      window.removeEventListener("wheel", onManual);
      window.removeEventListener("touchmove", onManual);
      window.removeEventListener("pointerdown", onManual);
      window.removeEventListener("keydown", onManual);
    };
  }, [loaded, unlock]);

  return (
    <>
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-[200] h-[3px] origin-left bg-gradient-to-r from-[#2563eb] to-[#60a5fa] shadow-[0_0_14px_#2563eb] rtl:origin-right"
        style={{ scaleX: progress }}
      />

      <motion.header
        initial={{ opacity: 0, y: -28, x: "-50%" }}
        animate={
          loaded
            ? { opacity: 1, y: 0, x: "-50%" }
            : { opacity: 0, y: -28, x: "-50%" }
        }
        transition={{
          duration: 0.8,
          delay: loaded ? 0.15 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ pointerEvents: loaded ? "auto" : "none" }}
        className="fixed left-1/2 top-3 z-[150] max-w-[98vw] sm:top-[18px] sm:max-w-[96vw]"
      >
        <nav
          ref={navRef}
          data-cursor-grow
          className="relative flex items-center gap-0.5 overflow-x-auto rounded-full border border-[#2563eb]/20 bg-white/80 p-1.5 shadow-[0_16px_44px_-18px_rgba(30,64,175,0.4)] backdrop-blur-2xl [scrollbar-width:none] sm:gap-1 sm:p-[7px] dark:border-[#60a5fa]/25 dark:bg-[#080e20]/55 dark:shadow-[0_18px_50px_-18px_rgba(0,0,0,0.8)] [&::-webkit-scrollbar]:hidden"
        >
          {pill && (
            <motion.span
              aria-hidden
              data-nav-pill
              style={{ x: pillX, y: pillY, width: pillW, height: pillH }}
              className="absolute left-0 top-0 z-0 rounded-full bg-gradient-to-br from-[#2563eb] to-[#60a5fa] shadow-[0_8px_26px_-8px_#2563eb]"
            />
          )}
          {LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                ref={(el) => {
                  if (el) linkRefs.current.set(link.id, el);
                  else linkRefs.current.delete(link.id);
                }}
                href={`#${link.id}`}
                onClick={() => handleNavClick(link.id)}
                className={`relative z-10 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-bold sm:px-4 sm:text-sm transition duration-300 hover:text-[var(--accent)] ${
                  isActive
                    ? "text-white hover:text-white"
                    : "text-slate-800 hover:bg-[#2563eb]/10 hover:shadow-[0_0_18px_rgba(37,99,235,0.22)] dark:text-slate-100 dark:hover:bg-[#60a5fa]/15 dark:hover:shadow-[0_0_18px_rgba(96,165,250,0.35)]"
                }`}
              >
                <span className="relative z-10">{link[lang]}</span>
              </a>
            );
          })}

          <button
            type="button"
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            className="relative z-10 whitespace-nowrap rounded-full cursor-pointer border border-[#2563eb]/25 bg-white/60 px-3 py-2 text-[13px] font-extrabold sm:px-3.5 sm:text-sm dark:border-[#60a5fa]/30 text-slate-800 transition duration-300 hover:-translate-y-px hover:border-[#60a5fa] hover:text-[var(--accent)] dark:bg-white/5 dark:text-slate-100"
          >
            {lang === "ar" ? "English" : "العربية"}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Light theme" : "Dark theme"}
            className="relative z-10 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#2563eb]/25 bg-white/60 dark:border-[#60a5fa]/30 text-slate-800 transition duration-300 hover:-translate-y-px hover:rotate-12 hover:border-[#60a5fa] hover:text-[var(--accent)] dark:bg-white/5 dark:text-slate-100"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </nav>
      </motion.header>
    </>
  );
}
