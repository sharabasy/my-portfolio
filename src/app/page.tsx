import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Preloader from "@/components/Preloader";
import Stats from "@/components/Stats";
import Marquee from "@/components/Marquee";
import Background from "@/components/Background";

export default function Home() {
  return (
    <main>
      <Background />
      <Preloader />
      <Navbar />
      <Hero />
      <Reveal>
        <Stats />
      </Reveal>
      <Reveal>
        <Marquee />
      </Reveal>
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
