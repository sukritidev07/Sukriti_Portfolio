import "./Beyond.css";

const captions = [
  ["01", "BHARATANATYAM", "Movement with intention."],
  ["02", "GAMING", "Another world, another strategy."],
  ["03", "FASHION", "Experimenting with form and personality."],
  ["04", "VIDEO EDITING", "Finding rhythm in the cut."],
];

export default function Beyond() {
  return (
    <section className="beyond section-reveal" id="beyond">
      <div className="beyond-head"><p className="section-label">Off screen / 07</p><h2 className="section-heading">THERE'S MORE TO ME THAN MY GITHUB.</h2></div>
      <div className="beyond-collage">
        <div className="collage-main"><span>PORTRAIT / PERSONAL IMAGE</span><b>SR</b></div>
        {captions.map(([number, title, text], index) => (
          <article className={`collage-caption caption-${index + 1}`} key={title}><span>{number}</span><strong>{title}</strong><p>{text}</p></article>
        ))}
        <div className="collage-sticker">LOGIC ×<br />CREATIVITY</div>
        <div className="collage-type">BUILDING WITH LOGIC.<br />THINKING WITH CREATIVITY.<br />LIVING WITH CURIOSITY.</div>
      </div>
    </section>
  );
}
