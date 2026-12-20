import { useState } from "react";
import { motion } from "framer-motion";
import "./Contact.css";

export default function Contact() {
  const [open, setOpen] = useState(false);
  return (
    <section className="contact section-reveal" id="contact">
      <div className="contact-grid">
        <div className="contact-copy"><p className="section-label">Postscript / 08</p><h2 className="section-heading">GOT SOMETHING INTERESTING?</h2><p className="contact-support">An opportunity, a collaboration, a crazy idea or just a conversation. My inbox is open.</p></div>
        <button type="button" className={`envelope ${open ? "open" : ""}`} onClick={() => setOpen((value) => !value)} aria-expanded={open} data-cursor="OPEN">
          <motion.div className="letter" animate={{ y: open ? -170 : 25 }} transition={{ type: "spring", stiffness: 220, damping: 22 }}>
            <span>TO: SUKRITI</span><strong>LET'S MAKE<br />SOMETHING<br />UNEXPECTED.</strong><i>✳</i>
          </motion.div>
          <div className="envelope-back" /><div className="envelope-flap" /><div className="envelope-front" />
        </button>
      </div>
      <div className="contact-links">
        <a href="mailto:roysukriti07@gmail.com"><span>EMAIL</span><p>roysukriti07@gmail.com</p></a>
        <a href="https://www.linkedin.com/in/sukriti-roy-0217a8397" target="_blank" rel="noopener noreferrer"><span>LINKEDIN ↗</span><p>www.linkedin.com/in/sukriti-roy-0217a8397</p></a>
        <a href="https://github.com/sukritidev07" target="_blank" rel="noopener noreferrer"><span>GITHUB ↗</span><p>https://github.com/sukritidev07</p></a>
        <a href="https://www.instagram.com/sukritididwhat/" target="_blank" rel="noopener noreferrer"><span>INSTAGRAM ↗</span><p>https://www.instagram.com/sukritididwhat/</p></a>
      </div>
      <footer className="footer"><a href="#home">SR®</a><p>KOLKATA / INDIA</p><a href="#home">BACK TO TOP ↑</a></footer>
    </section>
  );
}