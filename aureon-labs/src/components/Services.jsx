import { useState } from "react";
import "./Services.css";

const services = [
  {
    num: "01",
    title: "Business Website Development",
    short: "Custom-built websites that establish your digital presence and convert visitors into customers.",
    why: "Your website is your 24/7 storefront — make sure it makes the right first impression.",
    tags: ["Responsive Design", "SEO-Ready", "Fast Loading"],
  },
  {
    num: "02",
    title: "E-commerce Development",
    short: "Secure, scalable online stores with seamless checkout experiences and integrated payment processing.",
    why: "Turn browsers into buyers with frictionless shopping experiences that maximize conversion.",
    tags: ["Razorpay Integration", "Inventory Mgmt", "Customer Accounts"],
  },
  {
    num: "03",
    title: "UI/UX Design",
    short: "Human-centered design that balances aesthetics with functionality. Research-backed, intuitive interfaces.",
    why: "Great design isn't just beautiful — it's strategic, guiding users effortlessly toward your goals.",
    tags: ["Wireframing", "Prototyping", "User Testing"],
  },
  {
    num: "04",
    title: "Web App Development",
    short: "Interactive applications that solve complex business problems — from dashboards to SaaS platforms.",
    why: "Web apps unlock functionality beyond what websites can do — automation, real-time data, powerful integrations.",
    tags: ["React", "Node.js", "API Integrations"],
  },
  {
    num: "05",
    title: "AI Automation & Lead Gen",
    short: "n8n-powered workflows, WhatsApp bots, and AI sales systems that work for you around the clock.",
    why: "Automate repetitive outreach and qualification — convert more leads without more manual effort.",
    tags: ["n8n Workflows", "WhatsApp API", "AI Chatbots"],
  },
  {
    num: "06",
    title: "SEO & Website Maintenance",
    short: "Strategic SEO that makes your website discoverable, plus proactive monitoring and ongoing support.",
    why: "If Google can't find you, neither can customers — organic search drives sustainable growth.",
    tags: ["Keyword Research", "On-Page SEO", "Security Updates"],
  },
];

export default function Services() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="services" style={{ background: "var(--bg-2)" }}>
      <div className="container">
        <div className="services-header reveal">
          <div className="section-label">What We Do</div>
          <h2 className="section-title">
            End-to-End Digital<br />
            <span className="gold-text">Solutions</span>
          </h2>
          <p className="section-desc">
            From concept to launch, Aureon Labs delivers comprehensive web solutions that align with your
            business objectives and exceed user expectations.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s, i) => (
            <div
              key={s.num}
              className={`service-card reveal reveal-delay-${(i % 3) + 1} ${hovered === i ? "active" : ""}`}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="service-num">{s.num}</div>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-short">{s.short}</p>
              <div className="service-why">
                <span className="why-label">Why you need it: </span>
                {s.why}
              </div>
              <div className="service-tags">
                {s.tags.map((t) => (
                  <span key={t} className="service-tag">{t}</span>
                ))}
              </div>
              <div className="service-arrow">→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
