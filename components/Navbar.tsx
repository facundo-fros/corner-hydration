'use client';

import React from 'react';
import Image from 'next/image';
import { ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/lib/store/cartStore';

export default function Navbar() {
  const { openCart, getItemCount } = useCartStore();
  const itemCount = getItemCount();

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
              <a href="/formula" className="nav-link text-white font-bold hover:text-[#00AEEF]">
                The Formula
              </a>
            </li>
            <li>
              <a href="/v2" className="nav-link text-[#00AEEF] font-bold">
                Shop
              </a>
            </li>
            <li>
              <a href="#prelaunch" className="nav-link">
                Early Access
              </a>
            </li>
          </ul>
        </nav>
        <div className="flex items-center space-x-4">
          <button
            onClick={openCart}
            className="relative p-2.5 bg-[#141414] border border-[#2A2A2A] hover:bg-[#222222] hover:border-[#00AEEF] text-white rounded-none transition-all flex items-center justify-center group"
            aria-label="Open shopping cart"
          >
            <ShoppingBag className="w-5 h-5 text-white group-hover:text-[#00AEEF] transition-colors" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#00AEEF] text-black font-mono font-black text-[10px] w-5 h-5 flex items-center justify-center rounded-none shadow-[0_0_10px_rgba(0,174,239,0.5)]">
                {itemCount}
              </span>
            )}
          </button>

          <a href="#prelaunch" className="btn btn-primary" id="nav-cta-btn">
            Request Sample
          </a>
        </div>
      </div>
    </header>
  );
}
