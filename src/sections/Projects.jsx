import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import "./Projects.css";

const projects = [
  { number: "01", title: "ARTIVIDO", summary: "An AI-powered photo and video editing application.", type: "AI / CREATIVE TOOLS", problem: "People need faster ways to edit photos and video with intelligent assistance.", contribution: "Project and interface work across the application experience.", stack: "To be confirmed", features: "AI-powered photo and video editing concepts.", color: "chartreuse" },
  { number: "02", title: "TECHFEST PARALLAX", summary: "An experimental landing page featuring parallax effects and visual storytelling.", type: "EXPERIMENTAL WEB", problem: "The brief was to make a campaign landing experience feel dimensional and memorable.", contribution: "Frontend and visual interaction design.", stack: "HTML, CSS, JavaScript", features: "Parallax composition, visual storytelling and layered motion.", color: "lilac" },
  { number: "03", title: "SMART BANK MANAGEMENT SYSTEM", summary: "A Python-based banking management project.", type: "PYTHON / SYSTEMS", problem: "Create a structured system for core banking management operations.", contribution: "Python project implementation.", stack: "Python", features: "Banking management workflows.", color: "coral" },
  { number: "04", title: "KHOJ", summary: "A concept for an accessible voice-assisted document organisation application.", type: "ACCESSIBLE AI CONCEPT", problem: "Document organisation can be difficult for people who benefit from voice-assisted interaction.", contribution: "Concept, information structure and interface direction.", stack: "To be confirmed", features: "Voice-assisted document organisation concept.", color: "aubergine" },
];

export default function Projects() {
  const [active, setActive] = useState(null);
  return (
    <section className="projects section-reveal" id="projects">
      <div className="projects-head"><p className="section-label">Selected work / 05</p><h2 className="section-heading">THINGS I'VE BUILT INSTEAD OF SLEEPING.</h2></div>
      <div className="project-gallery">
        {projects.map((project) => (
          <motion.article className={`project-card project-${project.color}`} key={project.title} onPointerMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            event.currentTarget.style.setProperty("--tilt-x", `${y * -7}deg`);
            event.currentTarget.style.setProperty("--tilt-y", `${x * 7}deg`);
          }} onPointerLeave={(event) => { event.currentTarget.style.setProperty("--tilt-x", "0deg"); event.currentTarget.style.setProperty("--tilt-y", "0deg"); }} onClick={() => setActive(project)} data-cursor="VIEW ↗" role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setActive(project); }}>
            <div className="project-meta"><span>{project.number}</span><span>{project.type}</span></div>
            <div className="project-preview"><span>PROJECT<br />PREVIEW</span><b>{project.number}</b></div>
            <div className="project-copy"><h3>{project.title}</h3><p>{project.summary}</p><ArrowUpRight size={28} /></div>
          </motion.article>
        ))}
      </div>
      <AnimatePresence>
        {active && (
          <motion.div className="case-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
            <motion.article className="case-study" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", stiffness: 180, damping: 24 }} onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label={`${active.title} case study`}>
              <button type="button" className="case-close" onClick={() => setActive(null)} aria-label="Close"><X size={24} /></button>
              <div className="case-hero"><span>{active.number}</span><h3>{active.title}</h3></div>
              <div className="case-grid">
                <div><h4>OVERVIEW</h4><p>{active.summary}</p></div>
                <div><h4>PROBLEM</h4><p>{active.problem}</p></div>
                <div><h4>MY CONTRIBUTION</h4><p>{active.contribution}</p></div>
                <div><h4>TECHNOLOGY</h4><p>{active.stack}</p></div>
              </div>
              <div className="case-screenshots"><span>SCREENSHOTS / PREVIEW</span><p>ADD PROJECT IMAGES</p></div>
              <div className="case-links"><span>GITHUB / LIVE DEMO: <b>LINK NOT PROVIDED</b></span></div>
              <div className="case-features"><h4>KEY FEATURES</h4><p>{active.features}</p></div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}