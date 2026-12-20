import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./Intro.css";

const POINTS = 120;

const randomValue = (index) => {
  const value = Math.sin(index * 127.1 + 311.7) * 43758.5453;
  return (value - Math.floor(value)) * 2 - 1;
};

function createTearPath(radius) {
  const center = 500;
  const points = [];

  for (let i = 0; i < POINTS; i++) {
    const angle = (i / POINTS) * Math.PI * 2;

    const roughness =
      randomValue(i) * 0.12 +
      randomValue(i + 50) * 0.055 +
      Math.sin(i * 0.73) * 0.035;

    const r = radius * (1 + roughness);

    const x = center + Math.cos(angle) * r;
    const y = center + Math.sin(angle) * r;

    points.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }

  return `M ${points.join(" L ")} Z`;
}

export default function Intro({ onEnter }) {
  const introRef = useRef(null);
  const paperRef = useRef(null);
  const holeRef = useRef(null);
  const shadowRef = useRef(null);
  const highlightRef = useRef(null);
  const contentRef = useRef(null);
  const buttonRef = useRef(null);

  const started = useRef(false);

  useEffect(() => {
    const elements = contentRef.current?.children;

    if (elements) {
      gsap.fromTo(
        elements,
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          delay: 0.3,
        }
      );
    }

    return () => gsap.killTweensOf("*");
  }, []);

  const updateTear = (radius) => {
    const path = createTearPath(radius);

    if (holeRef.current) holeRef.current.setAttribute("d", path);
    if (shadowRef.current) shadowRef.current.setAttribute("d", path);
    if (highlightRef.current) highlightRef.current.setAttribute("d", path);
  };

  const punchThrough = () => {
    if (started.current) return;
    started.current = true;

    const timeline = gsap.timeline({
      onComplete: () => {
        onEnter?.();
      },
    });

    const radius = { value: 2 };

    timeline
      .to(introRef.current, {
        x: 5,
        duration: 0.045,
        repeat: 5,
        yoyo: true,
        ease: "power1.inOut",
      })
      .to(
        contentRef.current,
        {
          scale: 0.88,
          opacity: 0,
          y: -25,
          duration: 0.2,
          ease: "power3.in",
        },
        0
      )
      .to(
        radius,
        {
          value: 65,
          duration: 0.18,
          ease: "power4.in",
          onUpdate: () => updateTear(radius.value),
        },
        0.12
      )
      .to(radius, {
        value: 420,
        duration: 0.38,
        ease: "power3.in",
        onUpdate: () => updateTear(radius.value),
      })
      .to(radius, {
        value: 1500,
        duration: 0.55,
        ease: "power4.in",
        onUpdate: () => updateTear(radius.value),
      })
      .to(
        paperRef.current,
        {
          opacity: 0,
          duration: 0.12,
          ease: "none",
        },
        "-=0.12"
      );
  };

  return (
    <div className="intro-screen" ref={introRef}>
      <svg
        className="paper-layer"
        ref={paperRef}
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <mask
            id="paper-mask"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1000"
            height="1000"
          >
            <rect width="1000" height="1000" fill="white" />
            <path ref={holeRef} d={createTearPath(2)} fill="black" />
          </mask>

          <filter id="tear-shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        <rect
          width="1000"
          height="1000"
          fill="#FF654D"
          mask="url(#paper-mask)"
        />

        <path
          ref={shadowRef}
          d={createTearPath(2)}
          className="tear-shadow"
        />

        <path
          ref={highlightRef}
          d={createTearPath(2)}
          className="tear-highlight"
        />
      </svg>

      <div className="intro-content" ref={contentRef}>
        <p className="intro-eyebrow">
          PORTFOLIO EXPERIENCE — 2027
        </p>

        <h1>
          READY TO
          <br />
          BLOW UP
          <br />
          <span>YOUR MIND?</span>
        </h1>

        <p className="intro-subtitle">
          YOU HAVE NO IDEA WHAT'S COMING.
        </p>

        <button
          ref={buttonRef}
          className="intro-button"
          onClick={punchThrough}
        >
          LET'S GO <span>↗</span>
        </button>

        <div className="intro-footer">
          <span>DESIGNED TO BE DIFFERENT</span>
          <span>CLICK TO BREAK THROUGH ↓</span>
        </div>
      </div>
    </div>
  );
}