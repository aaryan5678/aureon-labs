import "./Testimonials.css";

const testimonials = [
  {
    quote: "Aureon Labs transformed our clinic's online presence completely. The website they built feels premium and has actually brought in new patients through online bookings.",
    author: "Dr. Sharma",
    role: "We Care Dental, Sakchi",
    initial: "W",
    color: "#1a9e8f",
  },
  {
    quote: "From the branding to the booking system, everything was thought through. The assessment forms they built as PDFs are things we use daily now. Exceptional work.",
    author: "Mediphyme Team",
    role: "Physiotherapy Clinic, Jamshedpur",
    initial: "M",
    color: "#2a6fa8",
  },
  {
    quote: "They didn't just build us a website — they built us a growth engine. The Razorpay integration and LMS work seamlessly. Our students love the experience.",
    author: "Vivek Sir",
    role: "Coaching Center, Basargarh",
    initial: "V",
    color: "#c9a84c",
  },
];

const reasons = [
  { icon: "⚡", title: "Fast Delivery", desc: "Agile methodology and lean processes mean faster time-to-market without compromising quality." },
  { icon: "$", title: "Transparent Pricing", desc: "No surprises, no upsells — clear project quotes with itemized deliverables you can trust." },
  { icon: "◎", title: "Dedicated Support", desc: "Your project manager is always available for questions and updates throughout the engagement." },
  { icon: "⬡", title: "Modern Tech Stack", desc: "Latest frameworks ensuring performance, security, and future-proof solutions." },
  { icon: "◈", title: "Strategic Planning", desc: "Every project starts with understanding your business goals and target audience first." },
  { icon: "∞", title: "End-to-End Service", desc: "From concept to launch to ongoing optimization — we're with you every step of the way." },
];

export default function Testimonials() {
  return (
    <section id="testimonials">
      <div className="container">
        <div className="testimonials-header reveal">
          <div className="section-label">Why Aureon Labs</div>
          <h2 className="section-title">
            Trusted by Growing<br />
            <span className="gold-text">Businesses</span>
          </h2>
        </div>

        <div className="testi-grid reveal">
          {testimonials.map((t) => (
            <div key={t.author} className="testi-card">
              <div className="testi-quote">"</div>
              <p className="testi-text">{t.quote}</p>
              <div className="testi-author">
                <div className="testi-avatar" style={{ background: t.color + "22", borderColor: t.color + "44", color: t.color }}>
                  {t.initial}
                </div>
                <div>
                  <div className="testi-name">{t.author}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="reasons-section">
          <div className="reasons-label reveal">Why Choose Us</div>
          <div className="reasons-grid">
            {reasons.map((r, i) => (
              <div key={r.title} className={`reason-card reveal reveal-delay-${(i % 3) + 1}`}>
                <span className="reason-icon">{r.icon}</span>
                <h4 className="reason-title">{r.title}</h4>
                <p className="reason-desc">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
