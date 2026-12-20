import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./CustomCursor.css";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = cursorRef.current;
    const dot = dotRef.current;

    const moveCursor = (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.45,
        ease: "power3.out",
      });

      gsap.set(dot, {
        x: e.clientX,
        y: e.clientY,
      });
    };

    const handleEnter = (e) => {
      const target = e.target.closest("a, button, [data-cursor]");

      if (target) {
        cursor.classList.add("cursor-hover");

        if (target.dataset.cursor) {
          cursor.setAttribute("data-label", target.dataset.cursor);
        } else {
          cursor.setAttribute("data-label", "↗");
        }
      }
    };

    const handleLeave = (e) => {
      const target = e.target.closest("a, button, [data-cursor]");

      if (target) {
        cursor.classList.remove("cursor-hover");
        cursor.setAttribute("data-label", "");
      }
    };

    const handleMouseDown = () => {
      cursor.classList.add("cursor-click");
    };

    const handleMouseUp = () => {
      cursor.classList.remove("cursor-click");
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseover", handleEnter);
    document.addEventListener("mouseout", handleLeave);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseover", handleEnter);
      document.removeEventListener("mouseout", handleLeave);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <>
      <div className="custom-cursor" ref={cursorRef} />
      <div className="cursor-dot" ref={dotRef} />
    </>
  );
}