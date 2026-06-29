import { useState } from "react";
import logo from "./assets/money-sarthi-logo.png";
import "./App.css";

function Wheel({ className }) {
  const spokes = Array.from({ length: 8 });
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="100" cy="100" r="68" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <circle cx="100" cy="100" r="10" fill="currentColor" />
      {spokes.map((_, i) => {
        const angle = (i * 360) / spokes.length;
        return (
          <line
            key={i}
            x1="100"
            y1="100"
            x2={100 + 92 * Math.cos((angle * Math.PI) / 180)}
            y2={100 + 92 * Math.sin((angle * Math.PI) / 180)}
            stroke="currentColor"
            strokeWidth="2"
          />
        );
      })}
    </svg>
  );
}

function App() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <nav className="navbar">
        <div className="logo-section">
          <img src={logo} alt="Money Sarathi" className="logo" />
          <span className="brand-name">Money Sarathi</span>
        </div>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#about">About Us</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <main className="hero-section">
        <Wheel className="hero-wheel" />

        <span className="eyebrow">Your guide on the road ahead</span>
        <h1>
          Coming <span className="accent">soon</span>
        </h1>
        <p>
          We're building a smarter platform to guide your financial journey —
          steady advice, clear numbers, no detours.
        </p>

        {submitted ? (
          <p className="confirm">You're on the list. We'll write when the road opens.</p>
        ) : (
          <form className="notify-form" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
            />
            <button type="submit">Notify me</button>
          </form>
        )}
      </main>

      {/* Services Section */}

      <section id="services" className="services-section">
        <h2>Our Services</h2>
      
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">📈</div>
            <h3>Mutual Funds</h3>
            <p>
              Invest in carefully selected mutual funds and grow your wealth
              with expert guidance.
            </p>
          </div>
      
          <div className="service-card">
            <div className="service-icon">💰</div>
            <h3>SIP Investments</h3>
            <p>
              Build long-term wealth through disciplined monthly SIP
              investments.
            </p>
          </div>
      
          <div className="service-card">
            <div className="service-icon">🛡️</div>
            <h3>Financial Planning</h3>
            <p>
              Personalized financial planning designed around your goals.
            </p>
          </div>
        </div>
      </section>
      
      {/* Trust Banner */}
      
      <section className="trust-section">
        <div className="trust-box">
          <h2>आपके पैसे का रखें पूर्ण ख्याल</h2>
          <p>ईमानदारी से • पारदर्शिता के साथ • आपके हित में</p>
        </div>
      </section>
      
      {/* Why Choose Us */}
      
      <section className="why-section">
        <h2>Why Choose Money Sarathi?</h2>
      
        <div className="why-grid">
          <div className="why-card">
            <span>🛡️</span>
            <h3>विश्वास की गारंटी</h3>
            <p>
              Trusted financial guidance backed by transparency.
            </p>
          </div>
      
          <div className="why-card">
            <span>🤝</span>
            <h3>ईमानदारी हमारी पहचान</h3>
            <p>
              Honest recommendations focused on your benefit.
            </p>
          </div>
      
          <div className="why-card">
            <span>⭐</span>
            <h3>आपका फायदा हमारी प्राथमिकता</h3>
            <p>
              Every decision is made keeping your financial growth first.
            </p>
          </div>
        </div>
      </section>
      
      {/* About Section */}
      
      <section id="about" className="about-section">
  <div className="about-inner">
    <span className="about-mark">Your Trusted Financial Partner</span>

    <h2>Building Wealth Through Smart Mutual Fund Investing</h2>

    <p>
      At Money Sarathi, we help investors achieve their financial goals
      through carefully selected mutual fund investments and personalized
      guidance. Our focus is on long-term wealth creation, financial
      discipline, and transparent investment solutions that put your
      interests first.
    </p>

    <div className="about-features">
      <div className="about-feature">
        <div className="about-feature-icon">🛡️</div>
        <h3>Trusted Guidance</h3>
        <p>
          Transparent and investor-first advice to help you make confident
          financial decisions.
        </p>
      </div>

      <div className="about-feature">
        <div className="about-feature-icon">📈</div>
        <h3>Wealth Creation</h3>
        <p>
          Goal-based mutual fund strategies designed for long-term growth.
        </p>
      </div>

      <div className="about-feature">
        <div className="about-feature-icon">🎯</div>
        <h3>Financial Goals</h3>
        <p>
          From retirement planning to education and wealth building, we help
          you stay on track.
        </p>
      </div>
    </div>
  </div>
</section>
      
      {/* Contact Section */}
      
      <section id="contact" className="contact-section">
        <div className="contact-wrapper">
          <div className="contact-info">
            <h2>Contact Us</h2>
      
            <div className="info-card">
              <h3>Corporate & Registered Office</h3>
      
              <p>
                <strong>📍 Address</strong><br />
                JobSarathi Building,<br />
                Ground Floor,<br />
                Takkhu Ji Bauli Bazaar,<br />
                Just Before Sewapuri Station Road,<br />
                Varanasi, Uttar Pradesh - 221403
              </p>
      
              <p>
                <strong>📞 Mobile</strong><br />
                <a href="tel:+919125502600">+91 9125502600</a>
              </p>
            </div>
          </div>
      
          <div className="contact-form-wrapper">
            <h2>Send us a Message</h2>
      
            <form className="contact-form">
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
              <textarea rows="6" placeholder="Your Message"></textarea>
      
              <button type="submit">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-left">
          © Copyright 2026 MoneySarathi
        </div>
      
        <div className="footer-right">
          TRB Fintech Private Limited, AMFI Registered Mutual Fund Distributor
        </div>
      </footer>
    </>
  );
}

export default App;