import { useRef } from "react";
import "./Hero.css";
import heroImage from "../assets/hero.png";

export default function Hero() {
  const visualRef = useRef(null);

  const handlePointerMove = (event) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect) return;
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    visualRef.current?.style.setProperty("--portrait-x", `${x * 0.018}px`);
    visualRef.current?.style.setProperty("--portrait-y", `${y * 0.018}px`);
  };

  return (
    <section className="hero" id="home" onPointerMove={handlePointerMove}>
      <div className="hero-topline">
        <span>INDEPENDENT CREATIVE DEVELOPER</span>
        <span>KOLKATA, INDIA ↗</span>
      </div>

      <div className="hero-main">
        <div className="hero-heading">
          <p className="hero-intro">HEY THERE, I'M</p>

          <h1 className="hero-name">
            <span className="hero-first-name">
              SUKRITI<span className="hero-star">✳</span>
            </span>
            <br />
            <span className="hero-outline">ROY.</span>
          </h1>

          <div className="hero-bottom">
            <p>
              I BUILD DIGITAL EXPERIENCES
              <br />
              THAT REFUSE TO BE ORDINARY.
            </p>

            <a href="#projects" className="hero-cta" data-cursor="EXPLORE">
              EXPLORE MY WORK <span>↘</span>
            </a>
          </div>
        </div>

        <div className="hero-visual" ref={visualRef}>
          <div className="hero-image-frame">
            <img src={heroImage} alt="Sukriti Roy" />
          </div>

          <div className="hero-sticker hero-sticker-one">
            CREATIVE<br />MIND ↗
          </div>

          <div className="hero-sticker hero-sticker-two">
            NOT YOUR<br />AVERAGE DEVELOPER ✳
          </div>

          <div className="hero-number">01 / 06</div>
        </div>
      </div>

      <div className="hero-marquee">
        <div className="hero-marquee-track">
          CREATIVE DEVELOPER ✳ AI & DATA SCIENCE ✳ DIGITAL EXPERIMENTS ✳
          CREATIVE DEVELOPER ✳ AI & DATA SCIENCE ✳ DIGITAL EXPERIMENTS ✳
        </div>
      </div>
    </section>
  );
}