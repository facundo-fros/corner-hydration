import React from 'react';

export default function BrandTeaser() {
  return (
    <section className="section" id="about" style={{ borderTop: '1px solid var(--color-border)' }}>
      <div className="container">
        <div className="teaser-container">
          <div>
            <span className="teaser-badge" id="teaser-badge">The Formula</span>
            <h2 className="teaser-title" id="teaser-title">
              Rethink what keeps you going.
            </h2>
            <p className="teaser-desc" id="teaser-description-1">
              Traditional energy drinks force a choice between artificial sweeteners and heavy crashes. Traditional hydration drinks lack the clean stimulant kick required for long-form focus and intensive physical training.
            </p>
            <p className="teaser-desc" id="teaser-description-2" style={{ color: 'var(--color-text-muted)', marginBottom: 0 }}>
              CORNER is the ultimate compromise. By sourcing clean caffeine from green coffee beans, organic electrolytes from coconut water powder, and cognitive adaptogens (L-Theanine and Lion's Mane), we created a clean, fast-acting fuel.
            </p>
          </div>
          
          <div className="stats-container" id="teaser-stats-grid">
            <div className="stats-grid">
              <div className="stat-item">
                <h3 id="stat-caffeine">150mg</h3>
                <p>Green Coffee Caffeine</p>
              </div>
              <div className="stat-item">
                <h3 id="stat-sugar">0g</h3>
                <p>Sugar & Carbs</p>
              </div>
              <div className="stat-item">
                <h3 id="stat-electrolytes">1000mg</h3>
                <p>Liquid Hydration Salts</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
