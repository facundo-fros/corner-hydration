import React from 'react';
import { Droplets, Atom, ShieldCheck } from 'lucide-react';
import { SectionClinicalScienceContent, DEFAULT_LANDING_CONTENT } from '@/lib/content/defaults';

interface ClinicalScienceProps {
  content?: SectionClinicalScienceContent;
}

export default function ClinicalScience({
  content = DEFAULT_LANDING_CONTENT.clinicalScience,
}: ClinicalScienceProps) {
  const data = content || DEFAULT_LANDING_CONTENT.clinicalScience;

  const getIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return Droplets;
      case 1:
        return Atom;
      case 2:
      default:
        return ShieldCheck;
    }
  };

  return (
    <div className="max-w-7xl w-full mx-auto flex flex-col items-end text-right z-10 py-2">
      {/* Right-Aligned Text Header Container */}
      <div className="flex flex-col items-start text-left space-y-3 max-w-xl w-full mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] rounded-none">
          <span>{data.badgePrefix || 'RD 2'}</span>
          <span className="text-[#8A8A8A]">//</span>
          <span>{data.badgeLabel || 'CLINICAL SCIENCE'}</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#FFFFFF] font-display uppercase leading-tight">
          {data.headlineLine1 || 'MAXIMAL'} <br />
          <span className="text-[#00AEEF]">{data.headlineAccent || 'ABSORPTION MATRIX'}</span>
        </h2>

        <p className="text-lg md:text-xl text-[#D6D6D6] max-w-xl font-sans font-normal leading-relaxed">
          {data.subtitle ||
            'Every milligram is selected for physiological absorption and neurological clarity under cardiovascular fatigue.'}
        </p>
      </div>

      {/* Right-Column Cards Placement */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl w-full z-10 text-left">
        {(data.cards || DEFAULT_LANDING_CONTENT.clinicalScience.cards).map((card, idx) => {
          const Icon = getIcon(idx);
          return (
            <div
              key={card.id || idx}
              className="relative bg-[#0B0B0B]/90 backdrop-blur-md border border-[#2A2A2A] p-5 md:p-6 flex flex-col justify-between space-y-4 rounded-none transition-all duration-300 hover:border-[#00AEEF] group shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#00AEEF] uppercase tracking-wider font-bold">
                  {card.tag || `0${idx + 1} // SCIENCE`}
                </span>
                <Icon className="w-5 h-5 text-[#8A8A8A] group-hover:text-[#00AEEF] transition-colors" />
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-black tracking-tight text-white uppercase font-display">
                  {card.title}
                </h3>
                <p className="text-base md:text-lg text-[#D6D6D6] leading-relaxed font-sans font-normal">
                  {card.description}
                </p>
              </div>

              <div className="pt-2 border-t border-[#2A2A2A] flex items-center justify-between text-[11px] font-mono text-[#8A8A8A]">
                <span>CLINICAL GRADE</span>
                <span className="text-[#39B54A]">VERIFIED</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
