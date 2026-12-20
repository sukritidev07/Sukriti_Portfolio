import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import "./Achievements.css";

const achievements = [
  { title: "HACKATHON FINALIST", tag: "ASCENDRA", text: "Finalist recognition at Ascendra Hackathon. Supporting certificate or image: add when available.", color: "lilac" },
  { title: "CAMPUS AMBASSADOR", tag: "IIT BOMBAY", text: "Campus Ambassador at Techfest, IIT Bombay — 2026. Supporting material can be added here.", color: "pistachio" },
  { title: "CAMPUS AMBASSADOR", tag: "IIT KHARAGPUR", text: "Campus Ambassador at IIT Kharagpur — 2027. Supporting material can be added here.", color: "coral" },
  { title: "EVENT ORGANISER", tag: "TECHNO TINT", text: "Technical event organisation at Techno International New Town. Details and proof can be added here.", color: "chartreuse" },
  { title: "PYTHON EXPERIENCE", tag: "UPSKILL CAMPUS", text: "Python internship and project experience at Upskill Campus. Certificate and project information can be added here.", color: "aubergine" },
];

export default function Achievements() {
  const [active, setActive] = useState(null);
  return (
    <section className="achievements section-reveal" id="achievements">
      <div className="achievements-head"><p className="section-label">Trophy cabinet / 06</p><h2 className="section-heading">COLLECTING EXPERIENCES, NOT JUST CERTIFICATES.</h2></div>
      <div className="achievement-grid">
        {achievements.map((item, index) => (
          <motion.button type="button" className={`achievement-card achievement-${item.color}`} key={`${item.title}-${item.tag}`} onClick={() => setActive(item)} initial={{ opacity: 0, rotate: index % 2 ? 4 : -4, y: 35 }} whileInView={{ opacity: 1, rotate: index % 2 ? 2 : -2, y: 0 }} viewport={{ once: true }} whileHover={{ y: -12, rotate: index % 2 ? -1 : 1 }} data-cursor="FLIP">
            <span className="achievement-index">0{index + 1}</span><p>{item.tag}</p><strong>{item.title}</strong><span className="achievement-seal">✳</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {active && (
          <motion.div className="achievement-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
            <motion.article className={`achievement-view achievement-${active.color}`} initial={{ rotateY: 90, scale: 0.8 }} animate={{ rotateY: 0, scale: 1 }} exit={{ rotateY: -90, scale: 0.8 }} onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true">
              <button type="button" onClick={() => setActive(null)} aria-label="Close"><X size={22} /></button>
              <p>{active.tag}</p><h3>{active.title}</h3><div className="certificate-placeholder">CERTIFICATE / IMAGE<br /><span>ADD WHEN AVAILABLE</span></div><p className="achievement-text">{active.text}</p>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
