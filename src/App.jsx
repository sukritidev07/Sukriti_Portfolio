import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Achievements from "./sections/Achievements";
import Beyond from "./sections/Beyond";
import Contact from "./sections/Contact";
import CustomCursor from "./components/CustomCursor";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.12,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.1,
      autoRaf: false,
    });

    const update = (time) => lenis.raf(time * 1000);
    const updateScrollTrigger = () => ScrollTrigger.update();

    lenis.on("scroll", updateScrollTrigger);
    gsap.ticker.add(update);

    const context = gsap.context(() => {
      gsap.to(".scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      gsap.utils.toArray(".section-reveal").forEach((section) => {
        gsap.from(section, {
          y: 45,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        });
      });

      ScrollTrigger.refresh();
    });

    return () => {
      gsap.ticker.remove(update);
      lenis.off("scroll", updateScrollTrigger);
      lenis.destroy();
      context.revert();
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <div className="scroll-progress" aria-hidden="true" />

      <main className="website">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Beyond />
        <Contact />
      </main>

      {!entered && <Intro onEnter={() => setEntered(true)} />}
    </>
  );
}

export default App;