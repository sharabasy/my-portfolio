"use client";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

export default function Background() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 400]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mx.set(e.clientX - 250);
      my.set(e.clientY - 250);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mx, my]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle,#2563eb22_1px,transparent_1px)] bg-[size:28px_28px]" />
      <motion.div style={{ y: y1 }} className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-3xl" />
      <motion.div style={{ y: y2 }} className="absolute -right-40 bottom-0 h-[600px] w-[600px] rounded-full bg-blue-400/15 blur-3xl" />
      <motion.div style={{ x: sx, y: sy }} className="absolute h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-3xl" />
    </div>
  );
}