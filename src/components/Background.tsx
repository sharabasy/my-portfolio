"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function Background() {
  const { scrollY } = useScroll();

  const glow1X = useTransform(scrollY, (v) => -v * 0.06);
  const glow1Y = useTransform(scrollY, (v) => v * 0.1);
  const glow2X = useTransform(scrollY, (v) => v * 0.05);
  const glow2Y = useTransform(scrollY, (v) => -v * 0.07);

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const glowX = useSpring(mouseX, { stiffness: 60, damping: 20, mass: 0.8 });
  const glowY = useSpring(mouseY, { stiffness: 60, damping: 20, mass: 0.8 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mouseX, mouseY]);

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#f7f9ff] dark:bg-[#050914]"
      >
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            backgroundImage:
              "radial-gradient(1100px 700px at 80% -10%, rgba(37,99,235,0.08), transparent 60%), radial-gradient(900px 600px at 0% 40%, rgba(14,165,233,0.07), transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0 hidden dark:block"
          style={{
            backgroundImage:
              "radial-gradient(1100px 700px at 80% -10%, rgba(37,99,235,0.28), transparent 60%), radial-gradient(900px 600px at 0% 40%, rgba(37,99,235,0.16), transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-30 dark:opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(rgba(96,165,250,0.35) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
            maskImage:
              "radial-gradient(ellipse 90% 70% at 50% 30%, black, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 70% at 50% 30%, black, transparent 75%)",
          }}
        />

        <motion.div
          className="absolute -top-[20vw] end-[-15vw] h-[56vw] w-[56vw] rounded-full bg-[#60a5fa]/14 blur-[110px] dark:bg-[#2563eb]/35"
          style={{ x: glow1X, y: glow1Y }}
        />
        <motion.div
          className="absolute -bottom-[25vw] start-[-18vw] h-[56vw] w-[56vw] rounded-full bg-[#7dd3fc]/15 blur-[110px] dark:bg-[#0ea5e9]/25"
          style={{ x: glow2X, y: glow2Y }}
        />

        <motion.div
          className="absolute left-0 top-0 hidden h-[520px] w-[520px] rounded-full bg-[#60a5fa]/10 blur-[90px] md:block dark:bg-[#60a5fa]/15"
          style={{ x: glowX, y: glowY, marginLeft: -260, marginTop: -260 }}
        />
      </div>

      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[55] opacity-[0.035] dark:opacity-[0.07]"
        style={{ backgroundImage: GRAIN }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[54] bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(30,58,138,0.10))] dark:bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,10,0.55))]"
      />
    </>
  );
}
