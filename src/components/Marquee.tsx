"use client";
import { skills } from "@/lib/content";

export default function Marquee() {
  const row = [...skills.items, ...skills.items];
  return (
    <div className="overflow-hidden border-y border-slate-200 py-4 dark:border-slate-800" dir="ltr">
      <div className="animate-marquee flex w-max gap-8">
        {row.map((skill, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap text-lg font-semibold text-slate-400">
            {skill}
            <span className="text-blue-600">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}