/**
 * Authoritative Client-Safe TypeScript Interfaces & Fallbacks for Firestore Content.
 * 
 * CRITICAL ARCHITECTURAL RULE:
 * This file MUST remain 100% free of 'firebase-admin' or server-side dependencies
 * so it can safely be imported into Client Components ('use client') and Server Components.
 */

// ---------------------------------------------------------------------------
// 1. SECTION-LEVEL DATA INTERFACES
// ---------------------------------------------------------------------------

export interface SectionHeroContent {
  badgePrefix: string;
  badgeLabel: string;
  headlineLine1: string;
  headlineAccent: string;
  subtitle: string;
  ctaPrimaryText: string;
  ctaPrimaryHref: string;
  ctaSecondaryText: string;
  ctaSecondaryHref: string;
}

export interface ClinicalCardContent {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export interface SectionClinicalScienceContent {
  badgePrefix: string;
  badgeLabel: string;
  headlineLine1: string;
  headlineAccent: string;
  subtitle: string;
  cards: ClinicalCardContent[];
}

export interface FlavorCardContent {
  id: 'watermelon' | 'blue-raspberry';
  name: string;
  subhead: string;
  badge: string;
  description: string;
  pills: string[];
  priceCents: number;
  currencySymbol: string;
  inStock: boolean;
}

export interface SectionFlavorsContent {
  badgePrefix: string;
  badgeLabel: string;
  headlineLine1: string;
  headlineAccent: string;
  subtitle: string;
  flavors: FlavorCardContent[];
}

export interface SectionNewsletterContent {
  badgePrefix: string;
  badgeLabel: string;
  headlineLine1: string;
  headlineAccent: string;
  subtitle: string;
  buttonText: string;
  guaranteeText: string;
}

export interface LandingContent {
  hero: SectionHeroContent;
  clinicalScience: SectionClinicalScienceContent;
  flavors: SectionFlavorsContent;
  newsletter: SectionNewsletterContent;
  updatedAt?: string;
}

export interface FormulaNutrientItem {
  name: string;
  amount: string;
}

export interface FormulaTabContent {
  id: 'electrolytes' | 'amino' | 'pure';
  label: string;
  headerTitle: string;
  nutrients: FormulaNutrientItem[];
  clinicalNote: string;
}

export interface ClinicalIntegrityCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  iconName?: 'swords' | 'shield' | 'award' | 'droplet' | 'atom' | 'sparkles';
}

export interface SectionClinicalIntegrityContent {
  badgePrefix: string;
  badgeLabel: string;
  headlineLine1: string;
  headlineAccent: string;
  subtitle: string;
  cards: ClinicalIntegrityCard[];
}

export interface SocialLinkItem {
  platform: 'instagram' | 'tiktok' | 'twitter';
  label: string;
  handle: string;
  url: string;
}

export interface SectionBrandDiscoveryContent {
  badgePrefix: string;
  badgeLabel: string;
  headlineLine1: string;
  headlineAccent: string;
  subtitle: string;
  newsletterCard: {
    title: string;
    description: string;
    buttonText: string;
    guaranteeText: string;
  };
  socialLinks: SocialLinkItem[];
  allocationCard: {
    title: string;
    description: string;
    buttonText: string;
    batchLimitText: string;
  };
}

export interface FormulaContent {
  badgePrefix: string;
  badgeLabel: string;
  headlineLine1: string;
  headlineAccent: string;
  subtitle: string;
  trustBadge: {
    title: string;
    description: string;
    verifiedText: string;
  };
  tabs: FormulaTabContent[];
  clinicalIntegrity: SectionClinicalIntegrityContent;
  flavorsSection: SectionFlavorsContent;
  brandDiscovery: SectionBrandDiscoveryContent;
  updatedAt?: string;
}

// ---------------------------------------------------------------------------
// AUTHORITATIVE FALLBACK MATRICES (Zero-Downtime / Sub-50ms SSR & Offline Fallbacks)
// ---------------------------------------------------------------------------

export const DEFAULT_LANDING_CONTENT: LandingContent = {
  hero: {
    badgePrefix: 'RD 1',
    badgeLabel: 'PERFORMANCE HYDRATION',
    headlineLine1: 'BUILT BETWEEN',
    headlineAccent: 'ROUNDS',
    subtitle:
      'Zero sugar. 100% science-backed electrolytes and nootropics engineered for rapid rehydration under high-intensity combat & athletic output.',
    ctaPrimaryText: 'Get Early Access',
    ctaPrimaryHref: '#early-access',
    ctaSecondaryText: 'Explore Science',
    ctaSecondaryHref: '/formula',
  },
  clinicalScience: {
    badgePrefix: 'RD 2',
    badgeLabel: 'CLINICAL SCIENCE',
    headlineLine1: 'MAXIMAL',
    headlineAccent: 'ABSORPTION MATRIX',
    subtitle:
      'Every milligram is selected for physiological absorption and neurological clarity under cardiovascular fatigue.',
    cards: [
      {
        id: 'sodium-potassium',
        title: 'OPTIMAL 2.5:1 ELECTROLYTE RATIO',
        description:
          '1,000mg bio-available Sodium paired with 400mg Potassium to maintain cellular hydration and prevent neuro-muscular cramping.',
        tag: 'ELECTROLYTES',
      },
      {
        id: 'hypotonic',
        title: 'HYPOTONIC CELLULAR OSMOLARITY',
        description:
          'Formulated with low osmolarity (~220 mOsm/kg) for rapid gastric emptying, preventing stomach slosh during sparring and competition.',
        tag: 'OSMOLARITY',
      },
      {
        id: 'informed-sport',
        title: 'INFORMED SPORT BATCH CERTIFIED',
        description:
          'Third-party tested against 250+ WADA banned substances with 100% full formula label transparency.',
        tag: 'WADA COMPLIANT',
      },
    ],
  },
  flavors: {
    badgePrefix: 'RD 3',
    badgeLabel: 'FLAVOR PROFILE',
    headlineLine1: 'DYNAMIC LAUNCH',
    headlineAccent: 'FLAVORS',
    subtitle:
      'Zero sugar. Zero artificial dyes. Crafted exclusively with organic fruit essences for clean taste between rounds.',
    flavors: [
      {
        id: 'watermelon',
        name: 'Watermelon & Mint',
        subhead: 'HYDRATION & CELLULAR RECOVERY',
        badge: 'LAUNCH EDITION',
        description:
          'Crisp, thirst-quenching watermelon with an icy mint finish. Formulated for fast inter-round fluid replacement.',
        pills: [
          '✓ 1,000mg Pink Himalayan Sodium',
          '✓ 400mg Potassium Citrate',
          '✓ Zero Artificial Dyes / Colors',
          '✓ 100% Organic Fruit Essence',
        ],
        priceCents: 3999,
        currencySymbol: '£',
        inStock: true,
      },
      {
        id: 'blue-raspberry',
        name: 'Blue Raspberry',
        subhead: 'CLINICAL ELECTROLYTE DRINK MIX',
        badge: 'LAUNCH EDITION',
        description:
          'Tart blue raspberry with a clean, smooth electrolyte profile. Zero sugar spikes, zero artificial crash.',
        pills: [
          '✓ 1,000mg Bio-Available Sodium',
          '✓ 2,000mg L-Citrulline Malate 2:1',
          '✓ 150mg L-Theanine Nootropic',
          '✓ Zero Sugar / 10 Calories',
        ],
        priceCents: 3999,
        currencySymbol: '£',
        inStock: true,
      },
    ],
  },
  newsletter: {
    badgePrefix: 'RD 4',
    badgeLabel: 'EARLY ACCESS',
    headlineLine1: 'RESERVE FIRST BATCH',
    headlineAccent: 'ALLOCATION',
    subtitle:
      'Join the exclusive VIP pre-launch list. Initial batch limited to 1,000 canisters worldwide.',
    buttonText: 'RESERVE PRE-LAUNCH ACCESS',
    guaranteeText: 'NO SPAM. IMMEDIATE PROTOCOL DISCLOSURE.',
  },
};

export const DEFAULT_CLINICAL_INTEGRITY: SectionClinicalIntegrityContent = {
  badgePrefix: 'RD 2',
  badgeLabel: 'PHILOSOPHY & VISION',
  headlineLine1: 'CLINICAL',
  headlineAccent: 'INTEGRITY',
  subtitle: 'ENGINEERED FOR THE EXTREME LIMITS',
  cards: [
    {
      id: 'combat-covenant',
      tag: '01 // PURPOSE',
      title: 'The Combat Covenant',
      subtitle: 'Philosophy of Purpose',
      description:
        'Most sports hydration is built for casual joggers or commercial mass appeal. CORNER™ was born in the gym, engineered specifically for the cardiorespiratory and physiological realities of elite combat athletes who push their bodies to extreme limits. We believe the break between rounds is the most critical space in the entire fight—and we own that space.',
      iconName: 'swords',
    },
    {
      id: 'athletes-right',
      tag: '02 // TRANSPARENCY',
      title: 'The Athlete’s Right',
      subtitle: 'Philosophy of Transparency',
      description:
        'Professional fighters put their careers on the line every time they step onto the canvas. Our zero-compromise approach means we refuse to hide behind "proprietary blends" or marketing hype. We provide absolute transparency in our clinical dosing so you know exactly what is fueling your performance and recovery.',
      iconName: 'shield',
    },
    {
      id: 'olympic-standard',
      tag: '03 // SAFETY',
      title: 'The Olympic Standard',
      subtitle: 'Philosophy of Safety',
      description:
        'Trust is our ultimate metric. Because elite athletes undergo rigorous, random drug testing, our vision includes a permanent commitment to third-party verification. Every batch is independently tested to guarantee it is WADA-compliant and completely free of banned substances. We protect your career so you can focus entirely on the bell.',
      iconName: 'award',
    },
  ],
};

export const DEFAULT_BRAND_DISCOVERY: SectionBrandDiscoveryContent = {
  badgePrefix: 'RD 4',
  badgeLabel: 'COMMUNITY & ACCESS',
  headlineLine1: 'DISCOVER THE',
  headlineAccent: 'BRAND',
  subtitle: 'JOIN THE COMMUNITY & SECURE FIRST-BATCH ATHLETE ALLOCATION',
  newsletterCard: {
    title: 'CORNER™ PROTOCOL DISPATCH',
    description:
      'Join our insider community. Receive combat hydration protocols, training updates, and exclusive brand drop notifications.',
    buttonText: 'JOIN NEWSLETTER',
    guaranteeText: 'NO SPAM. 100% CLINICAL PROTOCOLS.',
  },
  socialLinks: [
    {
      platform: 'instagram',
      label: 'Instagram',
      handle: '@cornerhydration',
      url: 'https://instagram.com/cornerhydration',
    },
    {
      platform: 'tiktok',
      label: 'TikTok',
      handle: '@cornerhydration',
      url: 'https://tiktok.com/@cornerhydration',
    },
    {
      platform: 'twitter',
      label: 'X (Twitter)',
      handle: '@cornerhydration',
      url: 'https://x.com/cornerhydration',
    },
  ],
  allocationCard: {
    title: 'VIP LAUNCH ALLOCATION',
    description:
      'Apply for priority allocation before general public release. Includes free samples, batch certificates, and subscriber pricing.',
    buttonText: 'RESERVE PRIORITY ALLOCATION',
    batchLimitText: 'LIMITED TO 1,000 CANISTERS WORLDWIDE',
  },
};

export const DEFAULT_FORMULA_CONTENT: FormulaContent = {
  badgePrefix: 'RD 1',
  badgeLabel: 'CLINICAL FORMULA',
  headlineLine1: 'THE CLINICAL',
  headlineAccent: 'FORMULA',
  subtitle:
    'Engineered specifically for high-intensity combat sports and elite athletics. Every milligram is fully disclosed with zero proprietary blend secrecy.',
  trustBadge: {
    title: 'INFORMED SPORT CERTIFIED // BATCH TESTED',
    description:
      'Screened for over 250 WADA banned substances. 100% drug-tested compliance for professional competition.',
    verifiedText: 'VERIFIED',
  },
  tabs: [
    {
      id: 'electrolytes',
      label: 'ELECTROLYTES',
      headerTitle: 'ELECTROLYTE MATRIX',
      nutrients: [
        { name: 'SODIUM', amount: '1,000MG' },
        { name: 'POTASSIUM', amount: '400MG' },
        { name: 'MAGNESIUM', amount: '120MG' },
        { name: 'CALCIUM', amount: '80MG' },
      ],
      clinicalNote:
        'Optimized 2.5:1 Sodium to Potassium ratio to prevent intra-round cramping.',
    },
    {
      id: 'amino',
      label: 'AMINO CATALYST',
      headerTitle: 'AMINO CATALYST & NOOTROPICS',
      nutrients: [
        { name: 'L-CITRULLINE', amount: '2,000MG' },
        { name: 'L-TAURINE', amount: '1,500MG' },
        { name: 'L-THEANINE', amount: '150MG' },
        { name: 'COCONUT WATER', amount: '500MG' },
      ],
      clinicalNote:
        'Nitric oxide precursors to enhance oxygen delivery during intense sparring.',
    },
    {
      id: 'pure',
      label: 'PURE STANDARD',
      headerTitle: 'PURE STANDARD PURITY',
      nutrients: [
        { name: 'TOTAL SUGARS', amount: '0G' },
        { name: 'CALORIES', amount: '10 CAL' },
        { name: 'FD&C DYES', amount: 'NONE' },
        { name: 'PROPRIETARY BLENDS', amount: 'NONE' },
      ],
      clinicalNote:
        '100% disclosed label with zero artificial dyes and zero sugar spikes.',
    },
  ],
  clinicalIntegrity: DEFAULT_CLINICAL_INTEGRITY,
  flavorsSection: DEFAULT_LANDING_CONTENT.flavors,
  brandDiscovery: DEFAULT_BRAND_DISCOVERY,
};
