import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Hello Aureon Labs!%0A%0AName: ${form.name}%0AEmail: ${form.email}%0APhone: ${form.phone}%0AService: ${form.service}%0A%0AMessage: ${form.message}`;
    window.open(`https://wa.me/919835162684?text=${msg}`, "_blank");
    setSent(true);
  };

  return (
    <section id="contact" style={{ background: "var(--bg-2)" }}>
      <div className="container">
        <div className="contact-inner">
          <div className="contact-left reveal">
            <div className="section-label">Get In Touch</div>
            <h2 className="section-title">
              Let's Build Something<br />
              <span className="gold-text">Great Together</span>
            </h2>
            <div className="gold-line" />
            <p className="section-desc">
              Ready to transform your digital presence? We offer free consultations to explore
              how we can help you achieve your business goals.
            </p>

            <div className="contact-details">
              <a href="mailto:labsaureon@gmail.com" className="contact-item">
                <span className="contact-icon">✉</span>
                <div>
                  <div className="contact-label">Email</div>
                  <div className="contact-value">labsaureon@gmail.com</div>
                </div>
              </a>
              <a href="https://wa.me/919835162684" target="_blank" rel="noreferrer" className="contact-item">
                <span className="contact-icon">📱</span>
                <div>
                  <div className="contact-label">WhatsApp / Phone</div>
                  <div className="contact-value">+91 98351 62684</div>
                </div>
              </a>
              <div className="contact-item">
                <span className="contact-icon">🌐</span>
                <div>
                  <div className="contact-label">Website</div>
                  <div className="contact-value">www.aureonlabs.com</div>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <div className="contact-label">Based In</div>
                  <div className="contact-value">Jamshedpur, Jharkhand</div>
                </div>
              </div>
            </div>

            <div className="social-links">
              <a href="https://linkedin.com/company/aureonlabs" target="_blank" rel="noreferrer" className="social-link">LinkedIn</a>
              <span className="social-divider">·</span>
              <a href="https://twitter.com/aureonlabs" target="_blank" rel="noreferrer" className="social-link">Twitter</a>
            </div>
          </div>

          <div className="contact-right reveal reveal-delay-2">
            {sent ? (
              <div className="form-success">
                <div className="success-icon">✓</div>
                <h3>Message sent!</h3>
                <p>We've opened WhatsApp with your message. We'll get back to you within 24 hours.</p>
                <button className="btn-outline" onClick={() => setSent(false)} style={{ marginTop: "24px" }}>
                  Send another
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="John Doe" required />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@company.com" required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div className="form-group">
                    <label>Service Interested In</label>
                    <select name="service" value={form.service} onChange={handleChange}>
                      <option value="">Select a service</option>
                      <option>Business Website</option>
                      <option>E-commerce Store</option>
                      <option>Web App Development</option>
                      <option>UI/UX Design</option>
                      <option>AI Automation</option>
                      <option>SEO & Maintenance</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Tell us about your project</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Describe your project, goals, and timeline..." required />
                </div>
                <button type="submit" className="btn-primary form-submit">
                  Send via WhatsApp →
                </button>
                <p className="form-note">We respond within 24 hours · Free consultation included</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
