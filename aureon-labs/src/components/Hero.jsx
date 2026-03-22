import { useEffect, useRef, useState } from "react";
import "./Hero.css";

const words = ["Excellence", "Precision", "Innovation", "Impact"];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [cursorX, setCursorX] = useState(0);
  const [cursorY, setCursorY] = useState(0);
  const [ringX, setRingX] = useState(0);
  const [ringY, setRingY] = useState(0);
  const cursorRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onMove = (e) => {
      setCursorX(e.clientX - 4);
      setCursorY(e.clientY - 4);
      cursorRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMove);

    let raf;
    const animateRing = () => {
      setRingX((prev) => prev + (cursorRef.current.x - 16 - prev) * 0.12);
      setRingY((prev) => prev + (cursorRef.current.y - 16 - prev) * 0.12);
      raf = requestAnimationFrame(animateRing);
    };
    raf = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="cursor" style={{ left: cursorX, top: cursorY }} />
      <div className="cursor-ring" style={{ left: ringX, top: ringY }} />

      <section className="hero" id="hero">
        <div className="hero-bg">
          <div className="hero-grid" />
          <div className="hero-glow" />
          <div className="hero-glow hero-glow-2" />
        </div>

        <div className="container hero-inner">
          <div className="hero-content">
            <div className="hero-badge reveal">
              <span className="badge-dot" />
              <span>Jamshedpur · Ranchi · Available Nationwide</span>
            </div>

            <h1 className="hero-title reveal reveal-delay-1">
              Building Digital<br />
              <span className="gold-text word-cycle">{words[wordIndex]}</span>
            </h1>

            <p className="hero-desc reveal reveal-delay-2">
              Aureon Labs is a boutique web development studio combining technical precision with strategic vision.
              We don't just build websites — we craft digital experiences that drive measurable business outcomes.
            </p>

            <div className="hero-actions reveal reveal-delay-3">
              <a href="#portfolio" className="btn-primary">
                View Our Work <span>→</span>
              </a>
              <a href="#contact" className="btn-outline">
                Free Consultation
              </a>
            </div>

            <div className="hero-stats reveal reveal-delay-4">
              <div className="stat">
                <span className="stat-num">3+</span>
                <span className="stat-label">Projects Delivered</span>
              </div>
              <div className="stat-divider" />
              <div className="stat">
                <span className="stat-num">100%</span>
                <span className="stat-label">Client Satisfaction</span>
              </div>
              <div className="stat-divider" />
              <div className="stat">
                <span className="stat-num">Fast</span>
                <span className="stat-label">Time to Market</span>
              </div>
            </div>
          </div>

          <div className="hero-visual reveal reveal-delay-2">
            <div className="hero-card">
              <div className="card-header">
                <span className="card-dot red" />
                <span className="card-dot yellow" />
                <span className="card-dot green" />
                <span className="card-file">aureon_labs.jsx</span>
              </div>
              <div className="card-code">
                <div className="code-line"><span className="c-purple">const</span> <span className="c-blue">agency</span> <span className="c-white">= {'{'}</span></div>
                <div className="code-line indent"><span className="c-gold">name</span><span className="c-white">:</span> <span className="c-green">"Aureon Labs"</span><span className="c-white">,</span></div>
                <div className="code-line indent"><span className="c-gold">tagline</span><span className="c-white">:</span> <span className="c-green">"Building Digital Excellence"</span><span className="c-white">,</span></div>
                <div className="code-line indent"><span className="c-gold">services</span><span className="c-white">: [</span></div>
                <div className="code-line indent2"><span className="c-green">"Web Development"</span><span className="c-white">,</span></div>
                <div className="code-line indent2"><span className="c-green">"UI/UX Design"</span><span className="c-white">,</span></div>
                <div className="code-line indent2"><span className="c-green">"AI Automation"</span><span className="c-white">,</span></div>
                <div className="code-line indent2"><span className="c-green">"E-commerce"</span></div>
                <div className="code-line indent"><span className="c-white">],</span></div>
                <div className="code-line indent"><span className="c-gold">mission</span><span className="c-white">:</span> <span className="c-green">"Drive real outcomes"</span></div>
                <div className="code-line"><span className="c-white">{'}'}</span></div>
                <div className="code-cursor blink">▋</div>
              </div>
            </div>

            <div className="floating-badge badge-1">
              <span>⚡</span> Fast Delivery
            </div>
            <div className="floating-badge badge-2">
              <span>✦</span> Precision-Driven
            </div>
          </div>
        </div>

        <div className="hero-scroll">
          <div className="scroll-line" />
          <span>scroll</span>
        </div>
      </section>
    </>
  );
}
