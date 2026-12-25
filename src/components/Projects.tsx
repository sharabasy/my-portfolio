"use client";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useApp } from "@/context/AppProvider";
import { projects } from "@/lib/content";
import type { MouseEvent, ReactNode } from "react";

function TiltCard({ children }: { children: ReactNode }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-7, 7]), {
    stiffness: 200,
    damping: 20,
  });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white/60 shadow-lg backdrop-blur transition-shadow hover:shadow-2xl hover:shadow-blue-600/20 dark:border-slate-800 dark:bg-slate-900/60"
    >
      {children}
    </motion.div>
  );
}

export default function Projects() {
  const { lang } = useApp();
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-6 py-24"
      style={{ perspective: 1200 }}
    >
      <h2 className="text-center text-4xl font-extrabold">
        {lang === "ar" ? "مشاريعي" : "My Projects"}
      </h2>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {projects.items.map((project, i) => (
          <motion.div
            key={project.name.en}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-60px" }}
            transition={{
              duration: 0.7,
              delay: i * 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <TiltCard>
              <div
                className="relative aspect-video overflow-hidden"
                data-cursor="عرض"
                onClick={() => window.open(project.liveUrl, "_blank")}
              >
                <Image
                  src={project.image}
                  alt={project.name[lang]}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
              </div>
              <div className="p-6" style={{ transform: "translateZ(30px)" }}>
                <h3 className="text-2xl font-bold">{project.name[lang]}</h3>
                <p className="mt-2 text-slate-500 dark:text-slate-400">
                  {project.desc[lang]}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-blue-600/10 px-3 py-1 text-xs font-medium text-blue-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-blue-600 px-5 py-2.5 font-medium text-white shadow-lg shadow-blue-600/30 transition hover:scale-105"
                  >
                    {lang === "ar" ? "الموقع الحي" : "Live Demo"}
                  </a>
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-slate-300 px-5 py-2.5 font-medium transition hover:scale-105 hover:border-blue-600 hover:text-blue-600 dark:border-slate-700"
                  >
                    {lang === "ar" ? "الكود" : "Code"}
                  </a>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
