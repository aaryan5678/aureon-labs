import "./Process.css";

const steps = [
  { num: "01", title: "Discovery & Planning", desc: "Deep dive into your business, competitors, and goals. Define scope, timeline, and deliverables with crystal clarity." },
  { num: "02", title: "Design & Prototyping", desc: "Wireframes, mockups, and interactive prototypes that visualize the experience before development begins." },
  { num: "03", title: "Development & Testing", desc: "Clean code architecture, rigorous testing across devices, and quality assurance at every milestone." },
  { num: "04", title: "Launch & Optimization", desc: "Seamless deployment, training, documentation, and post-launch monitoring to ensure lasting success." },
];

export default function Process() {
  return (
    <section id="process" style={{ background: "var(--bg-2)" }}>
      <div className="container">
        <div className="process-header reveal">
          <div className="section-label">How We Work</div>
          <h2 className="section-title">
            Our Development<br />
            <span className="gold-text">Process</span>
          </h2>
          <p className="section-desc">
            A structured yet flexible approach that balances efficiency with creative exploration.
            Each phase builds upon the last, ensuring alignment with your business objectives.
          </p>
        </div>

        <div className="process-steps">
          {steps.map((s, i) => (
            <div key={s.num} className={`process-step reveal reveal-delay-${i + 1}`}>
              <div className="step-num">{s.num}</div>
              <div className="step-connector" />
              <div className="step-content">
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
