"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "@/context/AppProvider";

export default function Preloader() {
  const { setLoaded } = useApp();
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = Date.now();
    let target = 30;
    const stages = [30, 55, 80, 92];
    let i = 0;
    const stageTimer = setInterval(() => {
      if (i < stages.length) target = stages[i++];
    }, 350);
    const tick = setInterval(() => {
      setCount((c) => (c < target ? c + 1 : c));
    }, 16);

    const finish = () => {
      const wait = Math.max(0, 1000 - (Date.now() - start));
      setTimeout(() => {
        clearInterval(stageTimer);
        target = 100;
        setTimeout(() => {
          setLoaded(true);
          setDone(true);
        }, 450);
      }, wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish);
    return () => {
      clearInterval(stageTimer);
      clearInterval(tick);
      window.removeEventListener("load", finish);
    };
  }, [setLoaded]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-white text-slate-900 dark:bg-[#0a0f1e] dark:text-white"
        >
          <div className="absolute h-96 w-96 rounded-full bg-blue-600/20 blur-3xl dark:bg-blue-600/30" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative text-sm font-medium tracking-[0.4em] text-blue-600 dark:text-blue-300"
          >
            FRONTEND ENGINEER
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="relative mt-3 bg-gradient-to-r from-slate-900 via-blue-700 to-blue-500 bg-clip-text px-4 pb-2 text-center text-4xl font-extrabold leading-tight text-transparent dark:from-white dark:via-blue-300 dark:to-blue-600 md:text-6xl"
          >
            Abdelrahman El Sharabasy
          </motion.h1>
          <p className="relative mt-8 text-7xl font-extrabold tabular-nums text-blue-600 dark:text-blue-500">
            {count}%
          </p>
          <div className="relative mt-6 h-1 w-64 overflow-hidden rounded bg-slate-200 dark:bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all duration-150"
              style={{ width: `${count}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}