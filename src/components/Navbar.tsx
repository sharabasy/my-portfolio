"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "@/context/AppProvider";

const LINKS = [
  { id: "home", en: "Home", ar: "الرئيسية" },
  { id: "about", en: "About", ar: "عني" },
  { id: "projects", en: "Projects", ar: "المشاريع" },
  { id: "skills", en: "Skills", ar: "المهارات" },
  { id: "experience", en: "Experience", ar: "الخبرة" },
  { id: "contact", en: "Contact", ar: "تواصل" },
];

/**
 * Floating glass pill nav. The active link is marked by a blue fill that
 * slides between items, tracked by a scroll-spy. A thin gradient
 * progress bar runs along the top edge.
 *
 * The fill is ONE persistent element that springs to the active link's
 * measured position — deliberately not layoutId on a conditionally
 * rendered span: that unmounts/remounts on every active change, and
 * when changes batch (fast scroll) or layout is measured inside this
 * overflow-x-auto container, the shared-layout animation could restart
 * from the origin instead of sliding from the previous tab.
 *
 * Gated on `loaded`: nav and progress bar stay hidden (and unclickable)
 * while the preloader runs, then slide/fade in — same signal Hero uses.
 *
 * Mobile (<sm): no horizontal-scrolling pill. The bar shows language,
 * theme and a hamburger; the hamburger opens a glass dropdown panel
 * under the bar with the six section links stacked. Desktop is the
 * original pill, unchanged.
 *
 * Logo: fixed at the top start corner (mirrors in RTL), level with
 * the pill but outside it, light/dark SVG variants, click goes home.
 */
export default function Navbar() {
  const { lang, setLang, theme, toggleTheme, loaded } = useApp();
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // Mobile menu: close on outside tap, Escape, or resize up to desktop.
  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (
        e.target instanceof Element &&
        headerRef.current &&
        !headerRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 640) setMenuOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  // Click lock: clicking a far tab sets `active` immediately, but the
  // smooth scroll then passes intermediate sections and the scroll-spy
  // would override active back/forth during transit (pill jumps a
  // little before moving). While locked, the spy is suppressed and
  // the pill slides straight to the clicked tab. The lock releases
  // when scrolling settles (scrollend, timeout fallback) or the user
  // takes over manually (wheel / touch / scrollbar / scroll keys).
  // page.tsx listens for nav-lock/nav-unlock so its hash spy doesn't
  // flicker through intermediate hashes during the same transit.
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
      // Fallback for browsers without scrollend; manual input cancels
      // sooner, so a generous window is safe.
      lockTimer.current = window.setTimeout(unlock, 2000);
    },
    [unlock],
  );

  // Measured position of the active link inside the nav, in physical
  // pixels (correct in RTL too). Null until first measured; the pill
  // mounts already at that spot so it never slides in from a corner.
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
    // Mobile: desktop links are display:none (width 0) — skip measuring
    // so the pill is never placed at a zero-size corner position.
    if (!nav || !link || !link.offsetWidth) return;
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

  // Re-measure when the active tab, language (labels/RTL flip) or the
  // loaded gate changes, on resize, when webfonts land (label widths
  // change), and whenever the nav or a link itself resizes.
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

  // Pill motion: the same spring as before (stiffness 380, damping 34),
  // but integrated per frame with the frame time clamped to 32ms.
  // A time-based spring catches up in one visible leap when section
  // entrance animations drop frames for ~100ms — exactly the reported
  // "jumps instead of sliding". Clamping dt keeps the identical feel
  // at 60fps and guarantees the pill always passes through the
  // intermediate positions, however janky the scroll gets. Velocity
  // is kept across target changes, so reversing direction mid-slide
  // stays smooth.
  const pillX = useMotionValue(0);
  const pillY = useMotionValue(0);
  const pillW = useMotionValue(0);
  const pillH = useMotionValue(0);
  const pillVel = useRef({ x: 0, y: 0, width: 0, height: 0 });
  const pillPlaced = useRef(false);

  useLayoutEffect(() => {
    if (!pill) return;
    if (!pillPlaced.current) {
      // First measurement: place instantly, never slide from a corner.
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
        // Two substeps keep the stiff spring stable at clamped dt.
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

  // Scroll-spy: identical deterministic computation to the hash spy in
  // page.tsx (last section whose top passed 42% of the viewport), so
  // the pill and the URL hash always agree — at scroll top, Home.
  // IntersectionObserver with a thin band could stick on About.
  useEffect(() => {
    if (!loaded) return;
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!sections.length) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      // Click lock: pill stays on the clicked tab during transit.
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

    // Lock release: scroll settled, or the user grabbed the page back.
    // Pointerdown inside the nav is excluded so re-clicking another
    // tab mid-transit re-locks cleanly instead of flashing the
    // intermediate section between pointerdown and click.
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
      {/* Scroll progress — hidden until the preloader finishes */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-[200] h-[3px] origin-left bg-gradient-to-r from-[#2563eb] to-[#60a5fa] shadow-[0_0_14px_#2563eb] rtl:origin-right"
        style={{ scaleX: progress }}
      />

      {/* Logo — top start corner, level with the pill, outside it.
          Logical `start` so it mirrors to the right in Arabic/RTL.
          The wrapper height matches the pill (50px mobile / 52px sm+)
          so the logo centers on the same line. Width is capped so a
          wide wordmark can never slide under the centered pill:
          20vw on mobile, 180px on desktop. Hidden between sm and xl:
          there the centered pill is wide enough to reach the corner
          (measured overlap at 768/1024px, clear from 1280px up), so
          the logo shows on mobile and large desktop only. */}
      <motion.a
        href="#home"
        onClick={() => handleNavClick("home")}
        data-cursor-grow
        aria-label={lang === "ar" ? "الرئيسية" : "Home"}
        initial={{ opacity: 0, y: -28 }}
        animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: -28 }}
        transition={{
          duration: 0.8,
          delay: loaded ? 0.15 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ pointerEvents: loaded ? "auto" : "none" }}
        className="fixed start-[6vw] top-3 z-[150] flex h-[50px] items-center transition duration-300 hover:scale-[1.03] hover:opacity-90 sm:top-[18px] sm:hidden sm:h-[52px] xl:flex"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/sharabasy-light.png"
          alt="Sharabasy"
          draggable={false}
          className="h-8 w-auto max-w-[20vw] select-none object-contain sm:h-10 sm:max-w-[180px] dark:hidden"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/sharabasy-dark.png"
          alt="Sharabasy"
          draggable={false}
          className="hidden h-8 w-auto max-w-[20vw] select-none object-contain sm:h-10 sm:max-w-[180px] dark:block"
        />
      </motion.a>

      <motion.header
        ref={headerRef}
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
          className="relative flex items-center gap-1.5 rounded-full border border-[#2563eb]/20 bg-white/80 p-1.5 shadow-[0_16px_44px_-18px_rgba(30,64,175,0.4)] backdrop-blur-2xl sm:gap-1 sm:overflow-x-auto sm:p-[7px] sm:[scrollbar-width:none] dark:border-[#60a5fa]/25 dark:bg-[#080e20]/55 dark:shadow-[0_18px_50px_-18px_rgba(0,0,0,0.8)] sm:[&::-webkit-scrollbar]:hidden"
        >
          {pill && (
            <motion.span
              aria-hidden
              data-nav-pill
              style={{ x: pillX, y: pillY, width: pillW, height: pillH }}
              className="absolute left-0 top-0 z-0 hidden rounded-full bg-gradient-to-br from-[#2563eb] to-[#60a5fa] shadow-[0_8px_26px_-8px_#2563eb] sm:block"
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
                className={`relative z-10 hidden whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-bold sm:block sm:px-4 sm:text-sm transition duration-300 hover:text-[var(--accent)] ${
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
            className="relative z-10 whitespace-nowrap rounded-full border border-[#2563eb]/25 bg-white/60 px-3 py-2 text-[13px] font-extrabold sm:px-3.5 sm:text-sm dark:border-[#60a5fa]/30 text-slate-800 transition duration-300 hover:-translate-y-px hover:border-[#60a5fa] hover:text-[var(--accent)] dark:bg-white/5 dark:text-slate-100"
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

          {/* Mobile hamburger — desktop keeps the full pill */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={
              menuOpen
                ? lang === "ar"
                  ? "اقفل القائمة"
                  : "Close menu"
                : lang === "ar"
                  ? "افتح القائمة"
                  : "Open menu"
            }
            aria-expanded={menuOpen}
            className="relative z-10 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#2563eb]/25 bg-white/60 text-slate-800 transition duration-300 hover:border-[#60a5fa] hover:text-[var(--accent)] sm:hidden dark:border-[#60a5fa]/30 dark:bg-white/5 dark:text-slate-100"
          >
            <motion.span
              key={menuOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -60, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </motion.span>
          </button>
        </nav>

        {/* Mobile dropdown panel */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, x: "-50%", height: 0 }}
              animate={{ opacity: 1, y: 0, x: "-50%", height: "auto" }}
              exit={{ opacity: 0, y: -10, x: "-50%", height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 top-full mt-2 w-[min(340px,92vw)] overflow-hidden sm:hidden"
            >
              <div className="flex flex-col gap-1 rounded-[26px] border border-[#2563eb]/20 bg-white/85 p-2 shadow-[0_24px_55px_-20px_rgba(30,64,175,0.45)] backdrop-blur-2xl dark:border-[#60a5fa]/25 dark:bg-[#080e20]/85 dark:shadow-[0_24px_55px_-20px_rgba(0,0,0,0.85)]">
                {LINKS.map((link, i) => {
                  const isActive = active === link.id;
                  return (
                    <motion.a
                      key={link.id}
                      href={`#${link.id}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.04 * i,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={(e) => {
                        // Not a plain anchor jump: closing the menu
                        // unmounts the tapped link, which cancels the
                        // browser's smooth anchor scroll (hash changes,
                        // page stays put). Blur + scroll programmatically.
                        e.preventDefault();
                        e.currentTarget.blur();
                        setMenuOpen(false);
                        handleNavClick(link.id);
                        history.pushState(null, "", `#${link.id}`);
                        // Scroll after the panel's exit animation: a
                        // smooth scroll started synchronously here is
                        // cancelled when the panel unmounts. Cancel the
                        // delayed scroll if the user grabs the page.
                        const timer = window.setTimeout(() => {
                          window.removeEventListener("wheel", cancel);
                          window.removeEventListener("touchmove", cancel);
                          document.getElementById(link.id)?.scrollIntoView({
                            behavior: window.matchMedia(
                              "(prefers-reduced-motion: reduce)",
                            ).matches
                              ? "auto"
                              : "smooth",
                          });
                        }, 400);
                        const cancel = () => window.clearTimeout(timer);
                        window.addEventListener("wheel", cancel, {
                          once: true,
                          passive: true,
                        });
                        window.addEventListener("touchmove", cancel, {
                          once: true,
                          passive: true,
                        });
                      }}
                      className={`rounded-2xl px-4 py-3 text-start text-base font-bold transition duration-300 ${
                        isActive
                          ? "bg-gradient-to-br from-[#2563eb] to-[#60a5fa] text-white shadow-[0_10px_28px_-10px_#2563eb]"
                          : "text-slate-800 hover:bg-[#2563eb]/10 hover:text-[var(--accent)] dark:text-slate-100 dark:hover:bg-[#60a5fa]/15"
                      }`}
                    >
                      {link[lang]}
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
