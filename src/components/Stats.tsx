"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useApp } from "@/context/AppProvider";

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = Date.now();
    const timer = setInterval(() => {
      const p = Math.min(1, (Date.now() - start) / 1200);
      setValue(Math.round(to * p));
      if (p === 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, to]);
  return <span ref={ref}>{value}</span>;
}

export default function Stats() {
  const { lang } = useApp();
  const items = [
    { to: 2, label: { en: "Live production projects", ar: "مشروعان حيان في الإنتاج" } },
    { to: 18, label: { en: "Technologies in my stack", ar: "تقنية في أدواتي" } },
    { to: 2, label: { en: "Languages, full RTL support", ar: "لغتان بدعم كامل للعربية" } },
    { to: 9, label: { en: "Grade levels I teach", ar: "صفوف أدرّسها" } },
  ];
  return (
    <section className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-16 text-center md:grid-cols-4">
      {items.map((item) => (
        <div key={item.label.en} className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-600/10 dark:border-slate-800">
          <p className="text-5xl font-extrabold text-blue-600">
            <Counter to={item.to} />
          </p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{item.label[lang]}</p>
        </div>
      ))}
    </section>
  );
}