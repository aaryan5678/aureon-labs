import "./About.css";

const pillars = [
  {
    icon: "◈",
    title: "Small Team, Big Output",
    desc: "Handpicked experts who wear multiple hats and deliver enterprise-grade results — without the enterprise overhead.",
  },
  {
    icon: "◎",
    title: "Strategic Partners",
    desc: "We consult on your business goals, not just technical implementation. Every line of code serves a purpose.",
  },
  {
    icon: "◇",
    title: "Precision-Driven",
    desc: "Every decision backed by data, every pixel intentional, every feature purposeful. No bloat, no filler.",
  },
];

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="about-inner">
          <div className="about-left reveal">
            <div className="section-label">Who We Are</div>
            <h2 className="section-title">
              Not Just Coders.<br />
              <span className="gold-text">Digital Partners.</span>
            </h2>
            <div className="gold-line" />
            <p className="section-desc">
              Aureon Labs is a boutique web development studio that combines technical precision with strategic vision.
              We understand that every pixel and line of code serves a business purpose.
            </p>
            <p className="about-desc-2">
              Our small team operates with the agility of a startup and the expertise of seasoned professionals,
              delivering enterprise-grade solutions without the enterprise markup. We build lasting partnerships, not just websites.
            </p>
            <a href="#contact" className="btn-primary" style={{ marginTop: "36px" }}>
              Start a Partnership →
            </a>
          </div>

          <div className="about-right">
            {pillars.map((p, i) => (
              <div className={`pillar-card reveal reveal-delay-${i + 1}`} key={p.title}>
                <div className="pillar-icon">{p.icon}</div>
                <div>
                  <h3 className="pillar-title">{p.title}</h3>
                  <p className="pillar-desc">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
