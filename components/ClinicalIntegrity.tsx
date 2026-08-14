import React from 'react';
import { Swords, Shield, Award, Sparkles, ArrowRight } from 'lucide-react';
import { SectionClinicalIntegrityContent, DEFAULT_CLINICAL_INTEGRITY } from '@/lib/content/defaults';

interface ClinicalIntegrityProps {
  content?: SectionClinicalIntegrityContent;
  onExploreBrand?: () => void;
}

export default function ClinicalIntegrity({
  content = DEFAULT_CLINICAL_INTEGRITY,
  onExploreBrand,
}: ClinicalIntegrityProps) {
  const data = content || DEFAULT_CLINICAL_INTEGRITY;

  const getIcon = (idx: number, iconName?: string) => {
    if (iconName === 'swords' || idx === 0) return Swords;
    if (iconName === 'shield' || idx === 1) return Shield;
    if (iconName === 'award' || idx === 2) return Award;
    return Sparkles;
  };

  return (
    <div className="w-full flex flex-col items-start justify-start pt-3 lg:pt-5 xl:pt-6 text-left space-y-3.5 max-w-[56%] lg:max-w-[56%] xl:max-w-[60%] 2xl:max-w-[64%]">
      {/* Header Tag / Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] bg-[#141414] rounded-none">
        <Shield className="w-4 h-4" />
        <span>{data.badgePrefix || 'RD 2'}</span>
        <span className="text-[#8A8A8A]">//</span>
        <span>{data.badgeLabel || 'PHILOSOPHY & VISION'}</span>
      </div>

      {/* Main Heading */}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tight text-white font-heading uppercase leading-tight">
        {data.headlineLine1 || 'CLINICAL'} <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#007BFF]">
          {data.headlineAccent || 'INTEGRITY'}
        </span>
      </h2>

      {/* Subtitle */}
      <p className="text-sm sm:text-base text-[#00AEEF] font-mono tracking-wider uppercase font-semibold">
        {data.subtitle || 'ENGINEERED FOR THE EXTREME LIMITS'}
      </p>

      {/* 3-Column Philosophy Pillars Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4 xl:gap-5 w-full pt-1">
        {(data.cards || DEFAULT_CLINICAL_INTEGRITY.cards).map((card, idx) => {
          const Icon = getIcon(idx, card.iconName);
          const hoverBorder =
            idx === 0
              ? 'hover:border-[#00AEEF]'
              : idx === 1
              ? 'hover:border-[#007BFF]'
              : 'hover:border-[#00AEEF]';
          const iconColor =
            idx === 0
              ? 'text-[#00AEEF]'
              : idx === 1
              ? 'text-[#007BFF]'
              : 'text-[#00AEEF]';

          return (
            <div
              key={card.id || idx}
              className={`p-4 sm:p-5 border border-[#2A2A2A] bg-[#111111]/95 backdrop-blur-md space-y-3.5 rounded-none ${hoverBorder} transition-all duration-300 shadow-2xl flex flex-col justify-between`}
            >
              <div className="space-y-2.5">
                {/* Card Header & Tag */}
                <div className="flex items-center justify-between pb-2 border-b border-[#2A2A2A]">
                  <div className="flex items-center space-x-2">
                    <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${iconColor}`} />
                    <span className="text-xs sm:text-sm font-mono font-bold text-[#00AEEF] uppercase tracking-wider">
                      {card.tag}
                    </span>
                  </div>
                </div>

                {/* Pillar Title & Subtitle */}
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-white uppercase font-display tracking-tight leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs font-mono text-[#8A8A8A] uppercase tracking-wider mt-0.5">
                    {card.subtitle}
                  </p>
                </div>

                {/* Pillar Description - Matched to R1 scale text-base md:text-lg */}
                <p className="text-base md:text-lg text-[#D6D6D6] leading-relaxed font-sans font-normal pt-1">
                  {card.description}
                </p>
              </div>

              {/* Bottom Verification Footer */}
              <div className="pt-2.5 border-t border-[#2A2A2A]/60 flex items-center justify-between text-xs font-mono text-[#8A8A8A]">
                <span>ETHICAL STANDARD</span>
                <span className="text-[#00AEEF] font-bold">COMMITTED</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA Button: Explore the Brand */}
      {onExploreBrand && (
        <div className="w-full pt-2">
          <button
            onClick={onExploreBrand}
            className="px-5 py-2.5 bg-[#141414] hover:bg-[#222222] border border-[#2A2A2A] hover:border-[#00AEEF] text-[#00AEEF] hover:text-white text-xs font-mono font-bold uppercase tracking-widest flex items-center gap-2 rounded-none transition-all cursor-pointer shadow-[0_0_15px_rgba(0,174,239,0.15)]"
          >
            <span>EXPLORE THE BRAND</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
