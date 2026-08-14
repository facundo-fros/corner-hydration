'use client';

import React, { useState } from 'react';
import { useCartStore } from '@/lib/store/cartStore';
import { Plus, ShoppingBag } from 'lucide-react';
import { SectionFlavorsContent, DEFAULT_LANDING_CONTENT } from '@/lib/content/defaults';

interface FlavorShowcaseProps {
  onFlavorHover?: (flavor: 'watermelon' | 'blue-raspberry') => void;
  customBadge?: string;
  content?: SectionFlavorsContent;
}

export default function FlavorShowcase({
  onFlavorHover,
  customBadge,
  content = DEFAULT_LANDING_CONTENT.flavors,
}: FlavorShowcaseProps) {
  const [activeFlavor, setActiveFlavor] = useState<'watermelon' | 'blue-raspberry'>('blue-raspberry');
  const { addItem } = useCartStore();

  const data = content || DEFAULT_LANDING_CONTENT.flavors;

  const handleSelect = (flavorId: 'watermelon' | 'blue-raspberry') => {
    setActiveFlavor(flavorId);
    if (onFlavorHover) {
      onFlavorHover(flavorId);
    }
  };

  const flavorsList = data.flavors || DEFAULT_LANDING_CONTENT.flavors.flavors;

  return (
    <div className="max-w-7xl w-full mx-auto flex flex-col items-start text-left my-auto z-10 py-4">
      {/* Left-Aligned Text Header Container */}
      <div className="flex flex-col items-start space-y-3 max-w-xl w-full mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] rounded-none">
          {customBadge ? (
            <span>{customBadge}</span>
          ) : (
            <>
              <span>{data.badgePrefix || 'RD 3'}</span>
              <span className="text-[#8A8A8A]">//</span>
              <span>{data.badgeLabel || 'FLAVOR PROFILE'}</span>
            </>
          )}
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#FFFFFF] font-display uppercase leading-tight">
          {data.headlineLine1 || 'DYNAMIC LAUNCH'} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#007BFF]">
            {data.headlineAccent || 'FLAVORS'}
          </span>
        </h2>

        <p className="text-sm md:text-base text-[#D6D6D6] font-normal leading-relaxed">
          {data.subtitle ||
            'Zero sugar. Zero artificial dyes. Crafted exclusively with organic fruit essences for clean taste between rounds.'}
        </p>
      </div>

      {/* Left-Column Cards Placement */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl w-full z-10">
        {flavorsList.map((flavor) => {
          const isSelected = activeFlavor === flavor.id;
          const accentColor = flavor.id === 'watermelon' ? '#39B54A' : '#007BFF';

          return (
            <div
              key={flavor.id}
              onMouseEnter={() => handleSelect(flavor.id as 'watermelon' | 'blue-raspberry')}
              className={`relative bg-[#0B0B0B]/90 backdrop-blur-md border p-5 md:p-6 flex flex-col justify-between space-y-5 rounded-none cursor-pointer transition-all duration-300 ${
                isSelected
                  ? flavor.id === 'watermelon'
                    ? 'border-[#39B54A]'
                    : 'border-[#007BFF]'
                  : 'border-[#2A2A2A]'
              } ${flavor.id === 'watermelon' ? 'hover:border-[#39B54A]' : 'hover:border-[#007BFF]'}`}
              style={{
                boxShadow: isSelected ? `0 0 35px ${accentColor}20` : 'none',
              }}
            >
              {/* Header Info */}
              <div className="flex flex-col space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-mono font-bold uppercase tracking-widest px-3 py-1 border rounded-none bg-[#0B0B0B]"
                    style={{
                      borderColor: accentColor,
                      color: accentColor,
                    }}
                  >
                    {flavor.badge || 'LAUNCH EDITION'}
                  </span>

                  <span className="text-xs font-mono text-[#8A8A8A] uppercase">
                    LAUNCH EDITION
                  </span>
                </div>

                <div>
                  <h3 className="text-xl md:text-2xl font-black text-white font-display tracking-tight uppercase">
                    {flavor.name}
                  </h3>
                  <p className="text-xs font-mono text-[#8A8A8A] mt-1 tracking-wider">
                    {flavor.subhead || 'CRISP. REFRESHING. CLINICAL.'}
                  </p>
                </div>

                <p className="text-base md:text-lg text-[#D6D6D6] leading-relaxed font-sans font-normal">
                  {flavor.description}
                </p>

                {/* Tactical Features List */}
                <div className="space-y-1.5 pt-1">
                  {(flavor.pills || []).map((pill, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-mono text-[#D6D6D6]">
                      <span style={{ color: accentColor }}>✓</span>
                      <span>{pill.replace(/^✓\s*/, '')}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer: Pricing & Actions */}
              <div className="pt-4 border-t border-[#2A2A2A] flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono text-[#8A8A8A] block">30 SERVINGS</span>
                  <span className="text-xl md:text-2xl font-black text-white font-mono">
                    {flavor.currencySymbol || '£'}{(flavor.priceCents / 100).toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addItem({
                      id: flavor.id,
                      name: flavor.name,
                      flavor: flavor.name,
                      priceCents: flavor.priceCents,
                      image: '/logo-corner-transparent.png',
                    });
                  }}
                  className="px-4 py-2.5 bg-[#141414] hover:bg-[#222222] border border-[#2A2A2A] hover:border-[#00AEEF] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-none transition-all flex items-center gap-2 group/btn cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-[#00AEEF] group-hover/btn:scale-125 transition-transform" />
                  <span>ADD TO CART</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
