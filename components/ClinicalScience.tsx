import React from 'react';
import { Droplets, Atom, ShieldCheck } from 'lucide-react';

export default function ClinicalScience() {
  const clinicalFeatures = [
    {
      id: 'precision-hydration',
      title: 'PRECISION HYDRATION',
      icon: Droplets,
      badge: '01 // OSMOLARITY',
      description:
        'Rapid intracellular fluid absorption engineered with hypotonic osmolarity. Restores vital fluids faster than water alone without digestive lag.',
    },
    {
      id: 'optimal-electrolytes',
      title: 'OPTIMAL ELECTROLYTES',
      icon: Atom,
      badge: '02 // ION BALANCE',
      description:
        'Clinical ratio of Sodium, Potassium, Magnesium, and Zinc. Formulated to eliminate muscle cramping and maintain nerve conduction under extreme physical fatigue.',
    },
    {
      id: 'performance-recovery',
      title: 'PERFORMANCE RECOVERY',
      icon: ShieldCheck,
      badge: '03 // CELLULAR DEFENSE',
      description:
        'Infused with bio-available adaptogens and L-Theanine to blunt cortisol spikes, preserve cognitive endurance, and accelerate inter-round muscle recovery.',
    },
  ];

  return (
    <div className="max-w-7xl w-full mx-auto flex flex-col items-end text-right my-auto z-10 py-4">
      {/* Right-Aligned Text Header Container */}
      <div className="flex flex-col items-start text-left space-y-3 max-w-xl w-full mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] rounded-none">
          <span>RD 2</span>
          <span className="text-[#8A8A8A]">//</span>
          <span>CLINICAL SCIENCE</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#FFFFFF] font-display uppercase leading-tight">
          FORMULATED FOR <br />
          <span className="text-[#00AEEF]">MAXIMUM RETENTION</span>
        </h2>

        <p className="text-sm md:text-base text-[#D6D6D6] font-normal leading-relaxed">
          Every milligram in CORNER™ is clinically dosed to deliver measurable physiological advantages when body temperature and exertion reach extreme limits.
        </p>
      </div>

      {/* Right-Column Cards Placement (Filling layout space beside canister on Left) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl w-full z-10 text-left">
        {clinicalFeatures.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.id}
              className="relative bg-[#0B0B0B]/90 backdrop-blur-md border border-[#2A2A2A] p-5 md:p-6 flex flex-col justify-between space-y-4 rounded-none transition-all duration-300 hover:border-[#00AEEF] group shadow-2xl"
            >
              <div className="flex flex-col space-y-4">
                {/* Icon & Badge Header */}
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 border border-[#2A2A2A] flex items-center justify-center text-[#FFFFFF] group-hover:border-[#00AEEF] group-hover:text-[#00AEEF] transition-colors duration-300 rounded-none bg-[#0B0B0B]">
                    <Icon className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <span className="text-xs font-mono text-[#8A8A8A] group-hover:text-[#00AEEF] transition-colors duration-300">
                    {feature.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold tracking-wider text-[#FFFFFF] font-display uppercase">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-[#D6D6D6] leading-relaxed font-sans">
                  {feature.description}
                </p>
              </div>

              {/* Subtle Bottom Accent Line */}
              <div className="w-full h-[1px] bg-[#2A2A2A] group-hover:bg-[#00AEEF] transition-colors duration-300" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
