import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import "./Skills.css";

const skillCategories = [
  { name: "DEVELOPMENT", color: "chartreuse", skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Python", "C"] },
  { name: "DATA & AI", color: "lilac", skills: ["Pandas", "AI/ML fundamentals", "Data Science", "SQL"] },
  { name: "TOOLS", color: "coral", skills: ["Git", "GitHub", "VS Code", "PyCharm", "Excel"] },
  { name: "CREATIVE", color: "pistachio", skills: ["UI/UX", "Motion Design", "Video Editing", "Visual Storytelling"] },
];

const details = {
  HTML: "Currently exploring semantic, accessible document structures.",
  CSS: "Intermediate. Used for responsive layouts, visual systems and animation.",
  JavaScript: "Intermediate. Used for interactive interfaces and application logic.",
  React: "Intermediate. Used to build component-based portfolio and application experiences.",
  "Node.js": "Familiar. Used while experimenting with application backends.",
  Python: "Intermediate. Used for data work, projects and problem solving.",
  C: "Familiar. Used for programming fundamentals.",
  Pandas: "Familiar. Used for data manipulation and analysis.",
  "AI/ML fundamentals": "Currently exploring core concepts and practical applications.",
  "Data Science": "Currently exploring analysis, data handling and interpretation.",
  SQL: "Familiar. Used for querying structured data.",
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [activeSkill, setActiveSkill] = useState(null);
  const visible = skillCategories.filter((category) => activeCategory === "ALL" || category.name === activeCategory);

  return (
    <section className="skills section-reveal" id="skills">
      <div className="skills-head"><p className="section-label">Skill constellation / 03</p><h2 className="section-heading">MY CURRENT WEAPONRY.</h2></div>
      <div className="skill-filters" aria-label="Filter skill categories">
        {["ALL", ...skillCategories.map((category) => category.name)].map((category) => (
          <button type="button" key={category} className={activeCategory === category ? "active" : ""} onClick={() => setActiveCategory(category)}>{category}</button>
        ))}
      </div>
      <div className="skill-universe">
        {visible.map((category, categoryIndex) => (
          <div className={`skill-cluster cluster-${categoryIndex}`} key={category.name}>
            <p className="cluster-title">{category.name}</p><div className="cluster-orbit" aria-hidden="true" />
            {category.skills.map((skill, skillIndex) => (
              <motion.button type="button" className={`skill-node skill-${category.color}`} key={skill} onClick={() => setActiveSkill({ name: skill, category: category.name })} initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} whileHover={{ scale: 1.12, rotate: -2 }} transition={{ delay: skillIndex * 0.04 }} data-cursor="CLICK">{skill}</motion.button>
            ))}
          </div>
        ))}
      </div>
      <AnimatePresence>
        {activeSkill && (
          <motion.aside className="skill-panel" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 240, damping: 28 }} aria-label={`${activeSkill.name} details`}>
            <button type="button" className="skill-panel-close" onClick={() => setActiveSkill(null)} aria-label="Close"><X size={22} /></button>
            <p>{activeSkill.category}</p><h3>{activeSkill.name}</h3><p className="skill-description">{details[activeSkill.name] || "Currently exploring this skill through practice and projects."}</p>
          </motion.aside>
        )}
      </AnimatePresence>
    </section>
  );
}