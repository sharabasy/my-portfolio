"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useApp } from "@/context/AppProvider";

export default function Cursor() {
  const { lang } = useApp();
  const [label, setLabel] = useState<string | null>(null);
  const [grow, setGrow] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 24, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 260, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target as HTMLElement;
      const tagged = target.closest<HTMLElement>("[data-cursor]");
      setLabel(tagged ? (tagged.dataset.cursor ?? null) : null);
      setGrow(Boolean(target.closest("[data-cursor-grow]")));
    };
    const leave = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    window.addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", leave);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [x, y]);

  const expanded = label !== null;
  const size = expanded ? 76 : grow ? 58 : 36;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[300] hidden md:block"
        style={{ x, y }}
      >
        <div
          className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] transition-opacity duration-200"
          style={{ opacity: visible && !expanded ? 1 : 0 }}
        />
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[299] hidden md:block"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          data-cursor-ring
          animate={{
            width: size,
            height: size,
            scale: pressed ? 0.85 : 1,
            opacity: visible ? 1 : 0,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-[11px] font-bold tracking-wide transition-colors duration-300 ${
            expanded
              ? "border-transparent bg-[var(--accent)] text-white shadow-[0_10px_40px_-10px_var(--accent)]"
              : grow
                ? "border-[var(--accent)] bg-[var(--accent)]/10 text-transparent shadow-[0_0_24px_-4px_var(--accent)]"
                : "border-[var(--accent)]/60 bg-transparent text-transparent"
          }`}
        >
          {expanded
            ? lang === "ar"
              ? label
              : label === "عرض"
                ? "View"
                : label
            : ""}
        </motion.div>
      </motion.div>
    </>
  );
}
