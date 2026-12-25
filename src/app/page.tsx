"use client";

import { useEffect, useRef } from "react";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Marquee from "@/components/Marquee";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useApp } from "@/context/AppProvider";

export default function Home() {
  const { loaded } = useApp();
  const hashRef = useRef("");

  useEffect(() => {
    if (!loaded) return;
    const id = window.location.hash.replace("#", "");
    hashRef.current = id;
    if (!id) return;
    const el = document.getElementById(id);
    if (el) {
      requestAnimationFrame(() =>
        el.scrollIntoView({ behavior: "instant" as ScrollBehavior }),
      );
    }
  }, [loaded]);

  useEffect(() => {
    if (!loaded) return;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id]"),
    );
    if (!sections.length) return;

    let lockUntil = 0;
    const onLock = (e: Event) => {
      const id = (e as CustomEvent<{ id: string }>).detail?.id;
      if (id) hashRef.current = id;
      lockUntil = performance.now() + 2000;
    };
    const onUnlock = () => {
      lockUntil = 0;
      onScroll();
    };

    let raf = 0;
    const update = () => {
      raf = 0;
      if (performance.now() < lockUntil) return;
      const probe = window.scrollY + window.innerHeight * 0.42;
      let current = sections[0];
      for (const section of sections) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = section;
      }
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      ) {
        current = sections[sections.length - 1];
      }
      if (current.id !== hashRef.current) {
        hashRef.current = current.id;
        history.replaceState(null, "", `#${current.id}`);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("nav-lock", onLock);
    window.addEventListener("nav-unlock", onUnlock);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("nav-lock", onLock);
      window.removeEventListener("nav-unlock", onUnlock);
    };
  }, [loaded]);

  return (
    <main className="relative">
      <Cursor />
      <Preloader />
      <Background />
      <Navbar />
      <Hero />
      <About />
      <Marquee />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
