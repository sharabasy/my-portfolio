"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { projects } from "@/lib/content";
import { useApp } from "@/context/AppProvider";
import SectionHeading from "@/components/SectionHeading";

type Project = (typeof projects.items)[number];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function TiltCard({ project, index }: { project: Project; index: number }) {
  const { lang } = useApp();
  const ref = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });
  const [hover, setHover] = useState(false);

  const onMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 11,
      mx: px * 100,
      my: py * 100,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-60px" }}
      transition={{ duration: 0.9, delay: index * 0.15, ease: EASE }}
    >
      <article
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => {
          setHover(false);
          setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
        }}
        className="group relative overflow-hidden rounded-[30px] border border-[#2563eb]/20 bg-white/80 shadow-[0_24px_55px_-28px_rgba(30,64,175,0.4)] backdrop-blur transition-colors duration-300 hover:border-[#60a5fa] dark:border-[#60a5fa]/25 dark:bg-white/[0.045] dark:shadow-none"
        style={{
          transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${hover ? -5 : 0}px)`,
          transformStyle: "preserve-3d",
          transition: hover
            ? "border-color 0.35s"
            : "transform 0.6s cubic-bezier(0.22,1,0.36,1), border-color 0.35s",
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[2] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(420px circle at ${tilt.mx}% ${tilt.my}%, rgba(96,165,250,0.2), transparent 65%)`,
          }}
        />

        <div
          className="relative aspect-video cursor-pointer overflow-hidden"
          data-cursor="عرض"
          onClick={() => window.open(project.liveUrl, "_blank")}
        >
          <Image
            src={project.image}
            alt={project.name[lang]}
            fill
            sizes="(max-width: 860px) 100vw, 50vw"
            className="object-cover object-top transition duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
        </div>

        <div
          className="p-6 sm:p-[30px]"
          style={{ transform: "translateZ(34px)" }}
        >
          <h3 className="mb-3 text-xl font-black sm:text-2xl text-slate-900 dark:text-white">
            {project.name[lang]}
          </h3>
          <p className="leading-[1.8] text-slate-600 dark:text-[#9db2d8]">
            {project.desc[lang]}
          </p>

          <div className="mb-6 mt-5 flex flex-wrap gap-2.5">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-[#2563eb]/10 px-3.5 py-1.5 text-[12.5px] font-extrabold text-[#1d4ed8] dark:bg-[#2563eb]/15 dark:text-[var(--accent)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-gradient-to-br from-[#2563eb] to-[#60a5fa] px-6 py-3 text-sm font-extrabold text-white shadow-[0_12px_32px_-10px_#2563eb] transition duration-300 hover:-translate-y-0.5 hover:scale-[1.03]"
            >
              {lang === "ar" ? "شوفه حي" : "Live Demo"}
            </a>
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#2563eb]/30 bg-white/60 px-6 py-3 text-sm font-extrabold text-slate-800 transition duration-300 hover:-translate-y-0.5 hover:border-[#60a5fa] hover:text-[var(--accent)] dark:border-[#60a5fa]/35 dark:bg-transparent dark:text-slate-100"
            >
              GitHub
            </a>
          </div>
        </div>
      </article>
    </motion.div>
  );
}

export default function Projects() {
  const { lang } = useApp();

  return (
    <section
      id="projects"
      className="relative mx-auto max-w-[1400px] scroll-mt-16 px-5 py-20 sm:scroll-mt-20 sm:px-[6vw] sm:py-[110px]"
    >
      <SectionHeading
        word="MY WORK"
        label={
          projects.title?.[lang] ?? (lang === "ar" ? "مشاريعي" : "My Projects")
        }
      />
      <div className="grid grid-cols-1 gap-6 sm:gap-[30px] md:grid-cols-2">
        {projects.items.map((project, i) => (
          <TiltCard key={project.name.en} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
