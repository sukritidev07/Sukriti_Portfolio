import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import "./Experience.css";

const experiences = [
  { year: "2026", org: "TECHFEST, IIT BOMBAY", role: "Campus Ambassador", detail: "Campus ambassador role for 2026. Additional responsibilities and certificates can be added here." },
  { year: "2027", org: "IIT KHARAGPUR", role: "Campus Ambassador", detail: "Campus ambassador role for 2027. Additional responsibilities and certificates can be added here." },
  { year: "—", org: "ASCENDRA HACKATHON", role: "Finalist", detail: "Recognised as a finalist at Ascendra Hackathon." },
  { year: "—", org: "TECHNO INTERNATIONAL NEW TOWN", role: "Technical Event Organiser", detail: "Technical event organisation experience. More event details can be added here." },
  { year: "—", org: "UPSKILL CAMPUS", role: "Python Internship / Project Experience", detail: "Python internship and project experience. Project details and certificate links can be added here." },
];

export default function Experience() {
  const [active, setActive] = useState(null);
  return (
    <section className="experience section-reveal" id="experience">
      <div className="experience-head">
        <p className="section-label">Field notes / 04</p>
        <h2 className="section-heading">NOT JUST PARTICIPATING. MAKING THINGS HAPPEN.</h2>
      </div>
      <div className="timeline-shell">
        <div className="timeline-line" aria-hidden="true" />
        {experiences.map((item, index) => (
          <motion.button type="button" className={`timeline-item timeline-${index + 1}`} key={item.org} onClick={() => setActive(item)} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} data-cursor="OPEN">
            <span className="timeline-dot" />
            <span className="timeline-year">{item.year}</span>
            <span className="timeline-role">{item.role}</span>
            <strong>{item.org}</strong>
            <span className="timeline-arrow">↗</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {active && (
          <motion.div className="experience-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
            <motion.article className="experience-modal" initial={{ scale: 0.88, rotate: 2, y: 50 }} animate={{ scale: 1, rotate: 0, y: 0 }} exit={{ scale: 0.92, opacity: 0 }} onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true">
              <button type="button" className="experience-close" onClick={() => setActive(null)} aria-label="Close"><X size={22} /></button>
              <p>{active.year} / {active.role}</p><h3>{active.org}</h3><div className="experience-rule" /><p className="experience-detail">{active.detail}</p>
              <div className="experience-placeholder">SUPPORTING MATERIAL<br /><span>ADD CERTIFICATE / IMAGE</span></div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}