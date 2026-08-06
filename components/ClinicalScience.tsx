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
    <section
      id="clinical-science"
      className="relative w-full py-32 md:py-48 px-6 md:px-16 lg:px-24 bg-transparent z-10"
    >
      <div className="max-w-7xl mx-auto flex flex-col space-y-16">
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] rounded-none">
            <span>RD 2</span>
            <span className="text-[#8A8A8A]">//</span>
            <span>CLINICAL SCIENCE</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#FFFFFF] font-display uppercase">
            FORMULATED FOR <br />
            <span className="text-[#00AEEF]">MAXIMUM RETENTION</span>
          </h2>

          <p className="text-base md:text-lg text-[#D6D6D6] font-normal leading-relaxed">
            Every milligram in CORNER™ is clinically dosed to deliver measurable physiological advantages when body temperature and exertion reach extreme limits.
          </p>
        </div>

        {/* 3-Column Minimalist Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {clinicalFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="relative bg-transparent border border-[#2A2A2A] p-8 flex flex-col justify-between space-y-8 rounded-none transition-all duration-300 hover:border-[#00AEEF] group"
              >
                <div className="flex flex-col space-y-6">
                  {/* Icon & Badge Header */}
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 border border-[#2A2A2A] flex items-center justify-center text-[#FFFFFF] group-hover:border-[#00AEEF] group-hover:text-[#00AEEF] transition-colors duration-300 rounded-none">
                      <Icon className="w-7 h-7 stroke-[1.5]" />
                    </div>
                    <span className="text-xs font-mono text-[#8A8A8A] group-hover:text-[#00AEEF] transition-colors duration-300">
                      {feature.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold tracking-wider text-[#FFFFFF] font-display uppercase">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#D6D6D6] leading-relaxed font-sans">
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
    </section>
  );
}
