import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="nav-logo">
        SR<span>®</span>
      </a>

      <div className="nav-links">
        <a href="#about">ABOUT</a>
        <a href="#skills">SKILLS</a>
        <a href="#experience">EXPERIENCE</a>
        <a href="#projects">PROJECTS</a>
        <a href="#beyond">BEYOND</a>
      </div>

      <a href="#contact" className="nav-cta">
        LET'S TALK ↗
      </a>
    </nav>
  );
}

export default Navbar;