import React from 'react';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="logo-link" style={{ marginBottom: '1rem', display: 'inline-flex' }}>
              CORNER<span className="logo-dot"></span>
            </a>
            <p>
              Premium functional hydration and energy mixes engineered to fuel your daily mental focus and physical training.
            </p>
            <div className="social-links" id="social-links-container">
              <a href="#" className="social-icon-btn" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="social-icon-btn" aria-label="Twitter">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
              <a href="#" className="social-icon-btn" aria-label="YouTube">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="footer-title">Pre-Launch</h3>
            <ul className="footer-links">
              <li><a href="#hero" className="footer-link">Welcome</a></li>
              <li><a href="#about" className="footer-link">Brand Formula</a></li>
              <li><a href="#benefits" className="footer-link">Product Benefits</a></li>
              <li><a href="#prelaunch" className="footer-link">Request Sample</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="footer-title">Phase 2 Shop (Upcoming)</h3>
            <ul className="footer-links" style={{ opacity: 0.6 }}>
              <li><span className="footer-link" style={{ cursor: 'default' }}>Dynamic Catalog</span></li>
              <li><span className="footer-link" style={{ cursor: 'default' }}>Your Basket / Cart</span></li>
              <li><span className="footer-link" style={{ cursor: 'default' }}>Stripe Secured checkout</span></li>
              <li><span className="footer-link" style={{ cursor: 'default' }}>Customer Support</span></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
          <p>© {new Date().getFullYear()} Corner Hydration. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem', margin: '0.25rem 0' }}>
            <a href="/legal/privacy" className="footer-link" style={{ fontSize: '13px', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="/legal/terms" className="footer-link" style={{ fontSize: '13px', textDecoration: 'none' }}>Terms &amp; Conditions</a>
            <a href="/legal/cookies" className="footer-link" style={{ fontSize: '13px', textDecoration: 'none' }}>Cookie Policy</a>
          </div>
          <p style={{ color: '#444', fontSize: '11px' }}>Designed for peak cognitive performance and cellular hydration.</p>
        </div>
      </div>
    </footer>
  );
}
