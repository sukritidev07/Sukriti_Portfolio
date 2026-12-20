import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import "./About.css";

const identities = [
  { number: "01", title: "THE DEVELOPER", text: "Interested in building digital products, exploring frontend development and experimenting with AI-powered applications.", color: "lilac", className: "identity-developer" },
  { number: "02", title: "THE CREATIVE", text: "Interested in UI/UX, visual storytelling, video editing and experimental digital experiences.", color: "pistachio", className: "identity-creative" },
  { number: "03", title: "THE DANCER", text: "Professional Bharatanatyam dancer.", color: "coral", className: "identity-dancer" },
  { number: "04", title: "THE GAMER", text: "Gaming enthusiast. Has played Free Fire since 2020.", color: "aubergine", className: "identity-gamer" },
  { number: "05", title: "THE EXPLORER", text: "Interested in emerging technologies, unconventional ideas and creative experimentation.", color: "chartreuse", className: "identity-explorer" },
];

export default function About() {
  const [active, setActive] = useState(null);

  return (
    <section className="about section-reveal" id="about">
      <div className="about-heading-wrap">
        <p className="section-label">Identity board / 02</p>
        <h2 className="section-heading">A LITTLE BIT OF EVERYTHING. A LOT OF CURIOSITY.</h2>
      </div>
      <div className="identity-board">
        <div className="board-grid" aria-hidden="true" />
        {identities.map((item) => (
          <motion.button key={item.title} type="button" className={`identity-patch ${item.className} identity-${item.color}`} onClick={() => setActive(item)} drag dragConstraints={{ left: -40, right: 40, top: -30, bottom: 30 }} dragElastic={0.12} whileTap={{ scale: 0.96 }} data-cursor="DRAG" aria-label={`Open details for ${item.title}`}>
            <span>{item.number}</span><strong>{item.title}</strong>
          </motion.button>
        ))}
        <p className="board-note board-note-one">tap a piece<br />to reveal its story</p>
        <p className="board-note board-note-two">drag + explore ↗</p>
      </div>
      <AnimatePresence>
        {active && (
          <motion.div className="identity-panel-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
            <motion.article className={`identity-panel identity-${active.color}`} initial={{ y: 80, rotate: -2, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ type: "spring", stiffness: 220, damping: 24 }} onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label={active.title}>
              <button className="panel-close" type="button" onClick={() => setActive(null)} aria-label="Close"><X size={22} /></button>
              <span className="panel-number">{active.number}</span><h3>{active.title}</h3><p>{active.text}</p>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}