import React from 'react';
import Image from 'next/image';

export default function Navbar() {
  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        <a href="#" className="logo-link">
          <Image
            src="/logo-corner.jpeg"
            alt="CORNER Hydration Logo"
            width={140}
            height={36}
            className="navbar-logo-img"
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
