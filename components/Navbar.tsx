import React from 'react';
import Image from 'next/image';

export default function Navbar() {
  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        <a href="#" className="logo-link">
          <Image
            src="/logo-corner-transparent.png"
            alt="CORNER Hydration Logo"
            width={400}
            height={120}
            className="h-20 md:h-28 w-auto object-contain rounded-none drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]"
            priority
          />
        </a>

        <nav aria-label="Main Navigation">
          <ul className="nav-links">
            <li>
              <a href="#about" className="nav-link">
                Brand
              </a>
            </li>
            <li>
              <a href="#benefits" className="nav-link">
                Benefits
              </a>
            </li>
            <li>
              <a href="#prelaunch" className="nav-link">
                Early Access
              </a>
            </li>
          </ul>
        </nav>
        <div>
          <a href="#prelaunch" className="btn btn-primary" id="nav-cta-btn">
            Request Sample
          </a>
        </div>
      </div>
    </header>
  );
}
