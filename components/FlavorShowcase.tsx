'use client';

import React, { useState } from 'react';
import { useCartStore } from '@/lib/store/cartStore';
import { Plus, ShoppingBag } from 'lucide-react';

interface FlavorShowcaseProps {
  onFlavorHover?: (flavor: 'watermelon' | 'blue-raspberry') => void;
  customBadge?: string;
}

export default function FlavorShowcase({ onFlavorHover, customBadge }: FlavorShowcaseProps) {
  const [activeFlavor, setActiveFlavor] = useState<'watermelon' | 'blue-raspberry'>('blue-raspberry');
  const { addItem } = useCartStore();

  const handleSelect = (flavorId: 'watermelon' | 'blue-raspberry') => {
    setActiveFlavor(flavorId);
    if (onFlavorHover) {
      onFlavorHover(flavorId);
    }
  };

  const flavors = [
    {
      id: 'watermelon',
      name: 'WATERMELON & MINT',
      tagline: 'CRISP. REFRESHING. CLINICAL.',
      accentColor: '#39B54A',
      hoverBorderClass: 'hover:border-[#39B54A]',
      activeBorderClass: 'border-[#39B54A]',
      description:
        'Infused with cold-pressed natural watermelon extract and crisp peppermint leaves. Delivers explosive hydration with zero artificial sweetener aftertaste.',
      notes: ['100% Real Fruit Electrolytes', 'Zero Sugar', 'Organic Mint Extract'],
      badge: 'FLAVOR 01',
      priceCents: 4500,
    },
    {
      id: 'blue-raspberry',
      name: 'BLUE RASPBERRY',
      tagline: 'ELECTRIFYING. SMOOTH. TARGETED.',
      accentColor: '#007BFF',
      hoverBorderClass: 'hover:border-[#007BFF]',
      activeBorderClass: 'border-[#007BFF]',
      description:
        'A sharp, tart blue raspberry blend formulated with essential amino acids and organic caffeine from green coffee beans for sustained peak focus.',
      notes: ['Bio-Available Magnesium', 'L-Theanine Nootropic', 'Natural Berry Extract'],
      badge: 'FLAVOR 02',
      priceCents: 4500,
    },
  ];

  return (
    <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left my-auto z-10 py-4">
      {/* Left-Aligned Text Header Container */}
      <div className="flex flex-col items-start space-y-3 max-w-xl w-full mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] rounded-none">
          {customBadge ? (
            <span>{customBadge}</span>
          ) : (
            <>
              <span>RD 3</span>
              <span className="text-[#8A8A8A]">//</span>
              <span>FLAVOR PROFILE</span>
            </>
          )}
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#FFFFFF] font-display uppercase leading-tight">
          DYNAMIC LAUNCH <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#007BFF]">
            FLAVORS
          </span>
        </h2>

        <p className="text-sm md:text-base text-[#D6D6D6] font-normal leading-relaxed">
          Zero sugar. Zero artificial dyes. Crafted exclusively with organic fruit essences for clean taste between rounds.
        </p>
      </div>

      {/* Left-Column Cards Placement */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl w-full z-10">
        {flavors.map((flavor) => {
          const isSelected = activeFlavor === flavor.id;

          return (
            <div
              key={flavor.id}
              onMouseEnter={() => handleSelect(flavor.id as 'watermelon' | 'blue-raspberry')}
              className={`relative bg-[#0B0B0B]/90 backdrop-blur-md border p-5 md:p-6 flex flex-col justify-between space-y-5 rounded-none cursor-pointer transition-all duration-300 ${
                isSelected ? flavor.activeBorderClass : 'border-[#2A2A2A]'
              } ${flavor.hoverBorderClass}`}
              style={{
                boxShadow: isSelected ? `0 0 35px ${flavor.accentColor}20` : 'none',
              }}
            >
              {/* Header Info */}
              <div className="flex flex-col space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-mono font-bold uppercase tracking-widest px-3 py-1 border rounded-none bg-[#0B0B0B]"
                    style={{
                      borderColor: flavor.accentColor,
                      color: flavor.accentColor,
                    }}
                  >
                    {flavor.badge}
                  </span>

                  <span className="text-xs font-mono text-[#8A8A8A] uppercase">
                    LAUNCH EDITION
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-wide text-[#FFFFFF] font-display uppercase">
                    {flavor.name}
                  </h3>
                  <p
                    className="text-xs font-mono tracking-widest uppercase mt-2 font-bold"
                    style={{ color: flavor.accentColor }}
                  >
                    {flavor.tagline}
                  </p>
                </div>

                <p className="text-xs text-[#D6D6D6] leading-relaxed font-sans">
                  {flavor.description}
                </p>
              </div>

              {/* Key Flavor Notes */}
              <div className="pt-4 border-t border-[#2A2A2A] space-y-4">
                <div>
                  <p className="text-xs font-mono text-[#8A8A8A] uppercase tracking-widest mb-2">
                    FORMULA HIGHLIGHTS:
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {flavor.notes.map((note, idx) => (
                      <li
                        key={idx}
                        className="text-xs font-mono px-2 py-1 border border-[#2A2A2A] text-[#D6D6D6] rounded-none bg-[#0B0B0B]"
                      >
                        ✓ {note}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Add to Cart Action */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addItem({
                      id: flavor.id,
                      name: `CORNER™ ${flavor.name}`,
                      flavor: flavor.name,
                      priceCents: flavor.priceCents,
                    });
                  }}
                  className="w-full py-3 px-4 bg-[#141414] hover:bg-[#222222] border border-[#2A2A2A] hover:border-[#00AEEF] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-none transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-2">
                    <ShoppingBag className="w-4 h-4 text-[#00AEEF]" />
                    <span>ADD TO CART</span>
                  </div>
                  <span className="text-[#00AEEF] group-hover:text-white transition-colors">
                    ${(flavor.priceCents / 100).toFixed(2)} USD
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
