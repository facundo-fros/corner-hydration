import React from 'react';

export default function Hero() {
  return (
    <section className="section" id="hero">
      <div className="ambient-glow-1"></div>
      <div className="container">
        <div className="hero-wrapper animate-fade-in-up">
          <div className="hero-content">
            <div className="hero-tagline" id="hero-tagline">
              <span className="logo-dot"></span> Pre-Launch Lead Capture Active
            </div>
            <h1 className="hero-title" id="hero-main-title">
              CLEAN HYDRATION.<br />
              <span className="text-gradient">ENDLESS ENERGY.</span>
            </h1>
            <p className="hero-desc" id="hero-description">
              Zero sugar. 100% real fruit electrolytes. Infused with organic green coffee beans and adaptogens. The premium formula engineered to elevate your daily physical and mental peak performance.
            </p>
            <div className="hero-actions">
              <a href="#prelaunch" className="btn btn-primary" id="hero-primary-cta">
                Get Free Samples
              </a>
              <a href="#about" className="btn btn-secondary" id="hero-secondary-cta">
                Our Story
              </a>
            </div>
          </div>
          
          <div className="hero-visual" id="hero-visual-showcase">
            <div className="visual-glow"></div>
            <div className="can-container" id="mockup-can">
              <div className="can-top-rim"></div>
              
              <div className="can-logo">
                <div className="can-logo-text">CORNER</div>
                <div className="can-logo-sub">HYDRATION</div>
              </div>
              
              <div className="can-details">
                <span className="can-badge">Neon Melon</span>
                <span className="can-volume">12 FL OZ (355ML)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
