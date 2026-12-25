"use client";
import { useEffect } from "react";
import { useApp } from "@/context/AppProvider";
import Preloader from "@/components/Preloader";
import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Cursor from "@/components/Cursor";

export default function Home() {
  const { loaded } = useApp();

  useEffect(() => {
    if (!loaded) return;
    const hash = window.location.hash;
    if (hash) {
      document
        .querySelector(hash)
        ?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
    }
  }, [loaded]);

  useEffect(() => {
    const sections = ["about", "projects", "skills", "experience", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            history.replaceState(null, "", `#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <Cursor />
      <Preloader />
      <Background />
      <Navbar />
      <Hero />
      <Reveal>
        <Stats />
      </Reveal>
      <Marquee />
      <Reveal from="left">
        <About />
      </Reveal>
      <Reveal from="scale">
        <Projects />
      </Reveal>
      <Reveal from="right">
        <Skills />
      </Reveal>
      <Reveal from="left">
        <Experience />
      </Reveal>
      <Reveal from="scale">
        <Contact />
      </Reveal>
      <Footer />
    </main>
  );
}
