import { useState } from "react";
import "./Portfolio.css";

const projects = [
  {
    id: 1,
    name: "We Care Dental",
    category: "Healthcare Website",
    location: "Sakchi, Jamshedpur",
    desc: "A full-featured dental clinic website with warm teal/coral aesthetics, online booking wired to WhatsApp, and a rich animation system including scroll reveals, 3D tilt, and floating blob effects.",
    stack: ["HTML/CSS/JS", "WordPress", "WPForms", "WhatsApp API"],
    color: "#1a9e8f",
    accent: "#f4a444",
    letter: "W",
    link: "#",
    highlights: ["Booking system", "WhatsApp integration", "Mobile-first"],
  },
  {
    id: 2,
    name: "Mediphyme",
    category: "Physiotherapy Clinic",
    location: "Jamshedpur",
    desc: "Multi-page physiotherapy clinic site with dual-tab booking, branded SVG logo, and three clinical PDF assessment forms. Live on GitHub Pages with WordPress + Bookly + WooCommerce planned.",
    stack: ["React", "GitHub Pages", "ReportLab", "Bookly"],
    color: "#2a6fa8",
    accent: "#e05c5c",
    letter: "M",
    link: "https://aaryan5678.github.io/MediphyMe/",
    highlights: ["Clinical forms", "Dual-tab booking", "Live deployed"],
  },
  {
    id: 3,
    name: "Drigo",
    category: "Car Rental Service",
    location: "Jamshedpur",
    desc: "A sleek, high-performance car rental platform with vehicle listings, booking management, and a conversion-focused design that turns visitors into confirmed bookings.",
    stack: ["React", "Vercel", "Booking System", "Maps API"],
    color: "#8a2be2",
    accent: "#c9a84c",
    letter: "D",
    link: "#",
    highlights: ["Vehicle listings", "Instant booking", "Fleet mgmt"],
  },
  {
    id: 4,
    name: "Vivek Sir Coaching",
    category: "Education Platform",
    location: "Basargarh",
    desc: "Custom WordPress theme 'CoachPro' for an academic coaching center targeting UPSC, SSC CGL, RBI Grade B, and IBPS students. Full LMS with Tutor LMS, WooCommerce, and Razorpay.",
    stack: ["WordPress", "Elementor", "Tutor LMS", "Razorpay"],
    color: "#c9a84c",
    accent: "#4a9e6f",
    letter: "V",
    link: "#",
    highlights: ["Course LMS", "Razorpay payments", "Custom theme"],
  },
];

export default function Portfolio() {
  const [active, setActive] = useState(0);

  return (
    <section id="portfolio">
      <div className="container">
        <div className="portfolio-header reveal">
          <div className="section-label">Our Work</div>
          <h2 className="section-title">
            Projects That<br />
            <span className="gold-text">Drive Results</span>
          </h2>
          <p className="section-desc">
            Real businesses. Real outcomes. Every project we take on starts with understanding your goals —
            and ends with measurable digital impact.
          </p>
        </div>

        <div className="portfolio-layout reveal">
          <div className="portfolio-tabs">
            {projects.map((p, i) => (
              <button
                key={p.id}
                className={`portfolio-tab ${active === i ? "active" : ""}`}
                onClick={() => setActive(i)}
              >
                <div className="tab-avatar" style={{ background: p.color + "22", borderColor: p.color + "44" }}>
                  <span style={{ color: p.color }}>{p.letter}</span>
                </div>
                <div className="tab-info">
                  <span className="tab-name">{p.name}</span>
                  <span className="tab-cat">{p.category}</span>
                </div>
                <span className="tab-arrow">›</span>
              </button>
            ))}
          </div>

          <div className="portfolio-detail">
            {projects.map((p, i) => (
              <div key={p.id} className={`project-panel ${active === i ? "active" : ""}`}>
                <div className="project-visual" style={{ "--proj-color": p.color, "--proj-accent": p.accent }}>
                  <div className="project-mock">
                    <div className="mock-bar">
                      <span className="mock-dot" /><span className="mock-dot" /><span className="mock-dot" />
                      <span className="mock-url">aureonlabs.com/{p.name.toLowerCase().replace(/ /g, "-")}</span>
                    </div>
                    <div className="mock-content">
                      <div className="mock-hero-block">
                        <div className="mock-heading" style={{ background: p.color }} />
                        <div className="mock-subheading" />
                        <div className="mock-btn" style={{ background: p.accent }} />
                      </div>
                      <div className="mock-cards">
                        {[1,2,3].map(n => (
                          <div key={n} className="mock-card">
                            <div className="mock-icon" style={{ background: p.color + "33" }} />
                            <div className="mock-lines">
                              <div className="mock-line short" />
                              <div className="mock-line" />
                              <div className="mock-line medium" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="project-info">
                  <div className="project-meta">
                    <span className="project-cat">{p.category}</span>
                    <span className="project-loc">📍 {p.location}</span>
                  </div>
                  <h3 className="project-name">{p.name}</h3>
                  <p className="project-desc">{p.desc}</p>

                  <div className="project-highlights">
                    {p.highlights.map((h) => (
                      <span key={h} className="highlight-pill">
                        <span style={{ color: p.color }}>✓</span> {h}
                      </span>
                    ))}
                  </div>

                  <div className="project-stack">
                    <span className="stack-label">Tech Stack</span>
                    <div className="stack-tags">
                      {p.stack.map((t) => (
                        <span key={t} className="stack-tag">{t}</span>
                      ))}
                    </div>
                  </div>

                  {p.link !== "#" ? (
                    <a href={p.link} target="_blank" rel="noreferrer" className="btn-primary" style={{ marginTop: "28px", display: "inline-flex" }}>
                      View Live Site →
                    </a>
                  ) : (
                    <button className="btn-outline" style={{ marginTop: "28px", border: "1px solid var(--gold-border)" }}>
                      Coming Soon
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
