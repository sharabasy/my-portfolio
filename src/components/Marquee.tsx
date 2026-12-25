"use client";

const ITEMS = [
  "REACT.JS",
  "NEXT.JS",
  "TYPESCRIPT",
  "TAILWIND",
  "SUPABASE",
  "REDUX TOOLKIT",
  "REST APIS",
  "FRAMER MOTION",
];

function Track({ reverse = false }: { reverse?: boolean }) {
  const line = ITEMS.map((item) => `${item} ✦ `).join("");
  return (
    <span
      className="animate-marquee inline-block whitespace-nowrap will-change-transform"
      style={reverse ? { animationDirection: "reverse" } : undefined}
    >
      {line.repeat(3)}
      {line.repeat(3)}
    </span>
  );
}

export default function Marquee() {
  return (
    <div
      aria-hidden
      dir="ltr"
      className="relative -mb-6 mt-2 h-[150px] overflow-hidden sm:-mb-8 sm:h-[190px]"
    >
      <div className="absolute left-[-8%] top-[40px] w-[116%] -rotate-[3.2deg] overflow-hidden bg-gradient-to-r from-[#2563eb] to-[#60a5fa] py-3 text-base font-black text-white shadow-[0_24px_60px_-20px_#2563eb] sm:left-[-6%] sm:top-[52px] sm:w-[112%] sm:py-4 sm:text-[1.35rem]">
        <Track />
      </div>
      <div className="absolute left-[-8%] top-[64px] w-[116%] rotate-[2.6deg] overflow-hidden border-y-[1.5px] border-[#2563eb]/40 bg-white/70 py-3 text-base font-black text-[#1d4ed8] backdrop-blur-sm sm:left-[-6%] sm:top-[78px] sm:w-[112%] sm:py-4 sm:text-[1.35rem] dark:border-[#60a5fa]/55 dark:bg-[#050914]/50 dark:text-[#60a5fa]">
        <Track reverse />
      </div>
    </div>
  );
}
