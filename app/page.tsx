import React from 'react';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import LeadForm from '@/components/LeadForm';

export default function Home() {
  return (
    <div className="locked-landing-wrapper" id="locked-landing">
      {/* Background Mood Board Grid */}
      <div className="moodboard-bg-grid" id="bg-moodboard-grid">
        <div className="moodboard-img-container">
          <img 
            src="/mood-board.jpeg" 
            alt="Corner Hydration Mood Board Grid 1" 
            className="moodboard-img" 
          />
        </div>
        <div className="moodboard-img-container">
          <img 
            src="/mood-board2.jpeg" 
            alt="Corner Hydration Mood Board Grid 2" 
            className="moodboard-img" 
          />
        </div>
      </div>
      
      {/* Background Overlay (Gradients and Backdrop Blur) */}
      <div className="moodboard-overlay"></div>

      {/* Main Glassmorphic Lead Capture Card */}
      <div className="overlay-card" id="prelaunch-access-card">
        <header className="overlay-header">
          <div className="overlay-brand">
            <Image
              src="/logo-corner.jpeg"
              alt="CORNER Hydration Logo"
              width={600}
              height={240}
              className="overlay-logo-img"
              priority
            />
          </div>



          <h1 className="overlay-title">Pre-Launch Early Access</h1>
          <p className="overlay-desc">
            Welcome to Corner Hydration LTD, where your performance is taken seriously! Join our waiting list for the latest news &amp; offers to our Premium science backed Hydration support.
          </p>
        </header>

        {/* Benefits Highlight Panel */}
        <div className="overlay-perks" id="perks-panel">
          <div className="overlay-perk-item">
            <Sparkles className="overlay-perk-icon" size={16} />
            <span>25% Launch Discount code sent to email</span>
          </div>
          <div className="overlay-perk-item">
            <Sparkles className="overlay-perk-icon" size={16} />
            <span>Exclusive early notifications for flavor drops</span>
          </div>
        </div>

        {/* Integrated Lead Capture Form */}
        <LeadForm />
      </div>
    </div>
  );
}
