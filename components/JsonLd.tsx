import React from 'react';

export default function JsonLd() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://cornerhydration.com/#organization',
    name: 'CORNER™ Hydration',
    url: 'https://cornerhydration.com',
    logo: 'https://cornerhydration.com/logo-corner-transparent.png',
    description: 'Science-backed clinical hydration and electrolyte recovery engineered for peak athletic and combat performance.',
    email: 'support@cornerhydration.com',
    sameAs: [
      'https://instagram.com/cornerhydration',
      'https://twitter.com/cornerhydration',
      'https://tiktok.com/@cornerhydration',
    ],
  };

  const productWatermelonSchema = {
    '@context': 'https://schema.org',
    '@type': ['Product', 'DietarySupplement'],
    '@id': 'https://cornerhydration.com/formula#watermelon',
    name: 'CORNER™ Performance Hydration - Watermelon & Mint',
    image: ['https://cornerhydration.com/logo-corner-transparent.png'],
    description: 'Zero sugar clinical hydration formula with 1,000mg bio-available Sodium, 400mg Potassium, 120mg Magnesium, and cognitive recovery nootropics.',
    sku: 'CNR-WTR-30',
    brand: {
      '@type': 'Brand',
      name: 'CORNER™',
    },
    offers: {
      '@type': 'Offer',
      url: 'https://cornerhydration.com/formula',
      priceCurrency: 'GBP',
      price: '45.00',
      priceValidUntil: '2027-12-31',
      itemCondition: 'https://schema.org/NewCondition',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'CORNER™ Hydration',
      },
    },
    activeIngredient: [
      'Sodium Chloride (1,000mg)',
      'Potassium Citrate (400mg)',
      'Magnesium Glycinate (120mg)',
      'Calcium Citrate (80mg)',
      'L-Citrulline (2,000mg)',
      'L-Taurine (1,500mg)',
      'L-Theanine (150mg)',
    ],
  };

  const productBlueRaspberrySchema = {
    '@context': 'https://schema.org',
    '@type': ['Product', 'DietarySupplement'],
    '@id': 'https://cornerhydration.com/formula#blue-raspberry',
    name: 'CORNER™ Performance Hydration - Blue Raspberry',
    image: ['https://cornerhydration.com/logo-corner-transparent.png'],
    description: 'A sharp, tart blue raspberry hydration blend engineered with 100% WADA-compliant electrolytes and nitric oxide precursors for sustained output.',
    sku: 'CNR-BLU-30',
    brand: {
      '@type': 'Brand',
      name: 'CORNER™',
    },
    offers: {
      '@type': 'Offer',
      url: 'https://cornerhydration.com/formula',
      priceCurrency: 'GBP',
      price: '45.00',
      priceValidUntil: '2027-12-31',
      itemCondition: 'https://schema.org/NewCondition',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'CORNER™ Hydration',
      },
    },
    activeIngredient: [
      'Sodium Chloride (1,000mg)',
      'Potassium Citrate (400mg)',
      'Magnesium Glycinate (120mg)',
      'Calcium Citrate (80mg)',
      'L-Citrulline (2,000mg)',
      'L-Taurine (1,500mg)',
      'L-Theanine (150mg)',
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What makes CORNER™ different from standard electrolyte drinks?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'CORNER™ delivers a clinical 2.5:1 Sodium-to-Potassium ratio with 1,000mg bio-available Sodium, zero sugar, and a hypotonic osmolarity (~220 mOsm/kg) designed for rapid fluid absorption without gastrointestinal distress during combat and intense athletic output.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is CORNER™ tested for banned substances and WADA compliant?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Every batch of CORNER™ is Informed Sport certified and screened for over 250 WADA banned substances, making it 100% drug-tested compliant for professional competition.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does CORNER™ contain artificial dyes or fillers?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. CORNER™ contains 0g sugar, 0 FD&C dyes, zero fillers, and 100% full label transparency with zero proprietary blends.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productWatermelonSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productBlueRaspberrySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
