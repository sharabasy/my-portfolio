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
      className="relative -mb-8 mt-2 h-[190px] overflow-hidden"
    >
      <div className="absolute left-[-6%] top-[52px] w-[112%] -rotate-[3.2deg] overflow-hidden bg-gradient-to-r from-[#2563eb] to-[#60a5fa] py-4 text-[1.35rem] font-black text-white shadow-[0_24px_60px_-20px_#2563eb]">
        <Track />
      </div>
      <div className="absolute left-[-6%] top-[78px] w-[112%] rotate-[2.6deg] overflow-hidden border-y-[1.5px] border-[#60a5fa]/55 bg-[#050914]/50 py-4 text-[1.35rem] font-black text-[#60a5fa] backdrop-blur-sm">
        <Track reverse />
      </div>
    </div>
  );
}
