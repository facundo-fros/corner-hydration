import React from 'react';
import { Brain, Droplets, Zap, ShieldCheck } from 'lucide-react';

export default function Benefits() {
  const benefitItems = [
    {
      icon: <Zap size={24} />,
      title: 'Clean Energy Surge',
      description: 'Sourced from organic green coffee beans. Gives you an instant physical kick without the jittery crashes of synthetic caffeine.',
      id: 'benefit-energy'
    },
    {
      icon: <Droplets size={24} />,
      title: 'Rapid Hydration',
      description: 'Rich in 5 essential electrolytes derived from coconut water, restoring water balance on a cellular level faster.',
      id: 'benefit-hydration'
    },
    {
      icon: <Brain size={24} />,
      title: 'Nootropic Focus',
      description: 'Enhanced with L-Theanine and Lion\'s Mane mushroom extract to sustain laser focus and support cognitive wellness.',
      id: 'benefit-focus'
    },
    {
      icon: <ShieldCheck size={24} />,
      title: 'Pure Formulation',
      description: 'Absolutely zero sugar, zero calories, and no artificial sweeteners, colorants, or chemical preservatives.',
      id: 'benefit-formulation'
    }
  ];

  return (
    <section className="section" id="benefits" style={{ borderTop: '1px solid var(--color-border)', background: 'rgba(255, 255, 255, 0.01)' }}>
      <div className="container">
        <div className="section-header">
          <h2 id="benefits-section-title">Engineered for Peak Recovery</h2>
          <p id="benefits-section-subtitle">
            Every ingredient in CORNER is chosen with functional intention. No fillers, no chemical masks, just raw hydration and performance.
          </p>
        </div>
        
        <div className="benefits-grid" id="benefits-cards-grid">
          {benefitItems.map((item) => (
            <div className="benefit-card" key={item.id} id={item.id}>
              <div className="benefit-icon-wrapper">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
