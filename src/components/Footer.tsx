"use client";
import { useState } from "react";
import { useApp } from "@/context/AppProvider";
import { profile } from "@/lib/content";

export default function Footer() {
  const { lang } = useApp();
  const [year] = useState(() =>
    typeof window === "undefined" ? 2026 : new Date().getFullYear(),
  );
  return (
    <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
      {"©"} {year} {profile.name[lang]} ·{" "}
      {lang === "ar"
        ? "بُني بـ Next.js & Tailwind CSS"
        : "Built with Next.js & Tailwind CSS"}
    </footer>
  );
}
