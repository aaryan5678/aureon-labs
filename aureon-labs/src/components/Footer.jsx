import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-icon">⬡</span>
              <span className="footer-logo-text">Aureon <span className="gold-text">Labs</span></span>
            </div>
            <p className="footer-tagline">Building Digital Excellence</p>
            <p className="footer-about">
              A boutique web development studio combining technical precision with strategic vision.
              Based in Jamshedpur, serving businesses across India.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <h4>Services</h4>
              <ul>
                <li><a href="#services">Website Development</a></li>
                <li><a href="#services">E-commerce</a></li>
                <li><a href="#services">UI/UX Design</a></li>
                <li><a href="#services">Web App Development</a></li>
                <li><a href="#services">AI Automation</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#about">About</a></li>
                <li><a href="#portfolio">Portfolio</a></li>
                <li><a href="#process">Process</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <ul>
                <li><a href="mailto:labsaureon@gmail.com">labsaureon@gmail.com</a></li>
                <li><a href="https://wa.me/919835162684">+91 98351 62684</a></li>
                <li><a href="https://linkedin.com/company/aureonlabs" target="_blank" rel="noreferrer">LinkedIn</a></li>
                <li><a href="https://twitter.com/aureonlabs" target="_blank" rel="noreferrer">Twitter</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Aureon Labs. All rights reserved.</p>
          <p className="footer-quote">"Building digital experiences that make a real difference."</p>
        </div>
      </div>
    </footer>
  );
}
