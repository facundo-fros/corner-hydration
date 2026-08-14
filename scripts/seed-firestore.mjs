import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import fs from 'fs';
import path from 'path';

// 1. Read .env.local manually
const envPath = path.join(process.cwd(), '.env.local');
const envContent = fs.readFileSync(envPath, 'utf8');

const env = {};
envContent.split('\n').forEach((line) => {
  const trimmed = line.trim();
  if (trimmed && !trimmed.startsWith('#')) {
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx !== -1) {
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      env[key] = val;
    }
  }
});

function getPrivateKey(raw) {
  if (!raw) return undefined;
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed === 'string' && parsed.includes('BEGIN PRIVATE KEY')) return parsed;
  } catch {}
  let key = raw.trim();
  if ((key.startsWith('"') && key.endsWith('"')) || (key.startsWith("'") && key.endsWith("'"))) {
    key = key.slice(1, -1);
  }
  return key.replace(/\\n/g, '\n');
}

const projectId = env.FIREBASE_PROJECT_ID;
const clientEmail = env.FIREBASE_CLIENT_EMAIL;
const privateKey = getPrivateKey(env.FIREBASE_PRIVATE_KEY);

if (!projectId || !clientEmail || !privateKey) {
  console.error('Missing Firebase credentials in .env.local');
  process.exit(1);
}

const app = getApps().length > 0 ? getApps()[0] : initializeApp({
  credential: cert({ projectId, clientEmail, privateKey }),
});

const db = getFirestore(app);

// ---------------------------------------------------------------------------
// DATA MATRICES: STRUCTURED, CLEAN & MODULAR
// ---------------------------------------------------------------------------

const LANDING_V2_DOC = {
  header: {
    logoUrl: '/logo-corner-transparent.png',
    logoAlt: 'CORNER™ Performance Hydration',
    navLinks: [
      { label: 'THE FORMULA', href: '/formula', isCta: false },
      { label: 'SHOP', href: '#flavors', isCta: true, action: 'scrollToFlavors' },
    ],
    cartAriaLabel: 'Open shopping cart',
  },
  hero: {
    roundBadge: 'RD 1',
    badgeLabel: 'PERFORMANCE HYDRATION',
    headlinePrefix: 'BUILT BETWEEN',
    headlineAccent: 'ROUNDS',
    subtitle:
      'Zero sugar. 100% science-backed electrolytes and nootropics engineered for rapid rehydration under high-intensity combat & athletic output.',
    ctaPrimary: {
      text: 'Get Early Access',
      href: '#early-access',
    },
    ctaSecondary: {
      text: 'Explore Science',
      href: '/formula',
    },
  },
  clinicalScience: {
    roundBadge: 'RD 2',
    badgeLabel: 'CLINICAL SCIENCE',
    headlinePrefix: 'MAXIMAL',
    headlineAccent: 'ABSORPTION MATRIX',
    subtitle:
      'Every milligram is selected for physiological absorption and neurological clarity under cardiovascular fatigue.',
    cards: [
      {
        id: 'sodium-potassium',
        tag: 'ELECTROLYTES',
        title: 'OPTIMAL 2.5:1 ELECTROLYTE RATIO',
        description:
          '1,000mg bio-available Sodium paired with 400mg Potassium to maintain cellular hydration and prevent neuro-muscular cramping.',
      },
      {
        id: 'hypotonic',
        tag: 'OSMOLARITY',
        title: 'HYPOTONIC CELLULAR OSMOLARITY',
        description:
          'Formulated with low osmolarity (~220 mOsm/kg) for rapid gastric emptying, preventing stomach slosh during sparring and competition.',
      },
      {
        id: 'informed-sport',
        tag: 'WADA COMPLIANT',
        title: 'INFORMED SPORT BATCH CERTIFIED',
        description:
          'Third-party tested against 250+ WADA banned substances with 100% full formula label transparency.',
      },
    ],
  },
  flavorsSection: {
    roundBadge: 'RD 3',
    badgeLabel: 'FLAVOR PROFILE',
    headlinePrefix: 'DYNAMIC LAUNCH',
    headlineAccent: 'FLAVORS',
    subtitle:
      'Engineered with cold-pressed natural fruit essences. Zero artificial dyes, zero sugar spikes.',
    flavorOrder: ['watermelon', 'blue-raspberry'],
  },
  newsletter: {
    roundBadge: 'RD 4',
    badgeLabel: 'EARLY ACCESS',
    headlinePrefix: 'RESERVE FIRST BATCH',
    headlineAccent: 'ALLOCATION',
    subtitle:
      'Join the exclusive VIP pre-launch list. Initial batch limited to 1,000 canisters worldwide.',
    buttonText: 'RESERVE PRE-LAUNCH ACCESS',
    placeholderText: 'ENTER ATHLETE / COACH EMAIL',
    guaranteeText: 'NO SPAM. IMMEDIATE PROTOCOL DISCLOSURE.',
  },
  footer: {
    brandTagline: 'BUILT BETWEEN ROUNDS',
    copyright: '© 2026 CORNER™ HYDRATION. ALL RIGHTS RESERVED.',
    legalLinks: [
      { label: 'TERMS', href: '/legal/terms' },
      { label: 'PRIVACY', href: '/legal/privacy' },
      { label: 'REFUNDS', href: '/legal/refunds' },
      { label: 'SHIPPING', href: '/legal/shipping' },
    ],
  },
  updatedAt: new Date().toISOString(),
};

const FORMULA_PAGE_DOC = {
  header: {
    logoUrl: '/logo-corner-transparent.png',
    logoAlt: 'CORNER™ Performance Hydration',
    navLinks: [
      { label: 'OVERVIEW', href: '/v2', isCta: false },
      { label: 'SHOP', href: '#flavors', isCta: true, action: 'scrollToFlavors' },
    ],
  },
  round1: {
    roundBadge: 'RD 1',
    badgeLabel: 'CLINICAL FORMULA',
    headlinePrefix: 'THE CLINICAL',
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
  },
  clinicalIntegrity: {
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
  },
  round2: {
    roundBadge: 'RD 2',
    badgeLabel: 'PHILOSOPHY & VISION',
    headlinePrefix: 'CLINICAL',
    headlineAccent: 'INTEGRITY',
    subtitle: 'ENGINEERED FOR THE EXTREME LIMITS',
  },
  round3: {
    roundBadge: 'RD 3',
    badgeLabel: 'FLAVOR PROFILE',
    headlinePrefix: 'DYNAMIC LAUNCH',
    headlineAccent: 'FLAVORS',
    subtitle:
      'Engineered with cold-pressed natural fruit essences. Zero artificial dyes, zero sugar spikes.',
    flavorOrder: ['watermelon', 'blue-raspberry'],
  },
  flavorsSection: {
    badgePrefix: 'RD 3',
    badgeLabel: 'FLAVOR PROFILE',
    headlineLine1: 'DYNAMIC LAUNCH',
    headlineAccent: 'FLAVORS',
    subtitle:
      'Zero sugar. Zero artificial dyes. Crafted exclusively with organic fruit essences for clean taste between rounds.',
  },
  brandDiscovery: {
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
  },
  round4: {
    roundBadge: 'RD 4',
    badgeLabel: 'COMMUNITY & ACCESS',
    headlinePrefix: 'DISCOVER THE',
    headlineAccent: 'BRAND',
    subtitle: 'JOIN THE COMMUNITY & SECURE FIRST-BATCH ATHLETE ALLOCATION',
  },
  footer: {
    brandTagline: 'BUILT BETWEEN ROUNDS',
    copyright: '© 2026 CORNER™ HYDRATION. ALL RIGHTS RESERVED.',
    legalLinks: [
      { label: 'TERMS', href: '/legal/terms' },
      { label: 'PRIVACY', href: '/legal/privacy' },
      { label: 'REFUNDS', href: '/legal/refunds' },
      { label: 'SHIPPING', href: '/legal/shipping' },
    ],
  },
  updatedAt: new Date().toISOString(),
};

const PRODUCTS_DOCS = {
  watermelon: {
    id: 'watermelon',
    sku: 'CNR-WTR-30',
    name: 'Watermelon & Mint',
    flavor: 'Watermelon & Mint',
    badge: 'LAUNCH EDITION',
    tagline: 'CRISP. REFRESHING. CLINICAL.',
    description:
      'Infused with cold-pressed natural watermelon extract and crisp peppermint leaves. Delivers explosive hydration with zero artificial sweetener aftertaste.',
    pills: ['✓ 100% Real Fruit Electrolytes', '✓ Zero Sugar', '✓ Organic Mint Extract'],
    priceCents: 4500,
    priceFormatted: '£45.00',
    currencySymbol: '£',
    currencyCode: 'GBP',
    accentColor: '#39B54A',
    inStock: true,
    active: true,
    servings: 30,
    netWeight: '450g',
    nutritionFacts: {
      servingSize: '1 Scoop (15g)',
      servingsPerContainer: 30,
      calories: 10,
      totalSugars: '0g',
      sodium: '1,000mg',
      potassium: '400mg',
      magnesium: '120mg',
      calcium: '80mg',
      lCitrulline: '2,000mg',
      taurine: '1,500mg',
      lTheanine: '150mg',
      coconutWater: '500mg',
    },
    updatedAt: new Date().toISOString(),
  },
  'blue-raspberry': {
    id: 'blue-raspberry',
    sku: 'CNR-BLU-30',
    name: 'Blue Raspberry',
    flavor: 'Blue Raspberry',
    badge: 'LAUNCH EDITION',
    tagline: 'ELECTRIFYING. SMOOTH. TARGETED.',
    description:
      'A sharp, tart blue raspberry blend formulated with essential amino acids and organic caffeine from green coffee beans for sustained peak focus.',
    pills: ['✓ Bio Available Magnesium', '✓ L-Theanine Nootropic', '✓ Natural Berry Extract'],
    priceCents: 4500,
    priceFormatted: '£45.00',
    currencySymbol: '£',
    currencyCode: 'GBP',
    accentColor: '#007BFF',
    inStock: true,
    active: true,
    servings: 30,
    netWeight: '450g',
    nutritionFacts: {
      servingSize: '1 Scoop (15g)',
      servingsPerContainer: 30,
      calories: 10,
      totalSugars: '0g',
      sodium: '1,000mg',
      potassium: '400mg',
      magnesium: '120mg',
      calcium: '80mg',
      lCitrulline: '2,000mg',
      taurine: '1,500mg',
      lTheanine: '150mg',
      coconutWater: '500mg',
    },
    updatedAt: new Date().toISOString(),
  },
};

const SITE_SETTINGS_DOC = {
  brandName: 'CORNER™',
  tagline: 'Built Between Rounds',
  domain: 'https://www.cornerhydration.com',
  defaultFlavor: 'blue-raspberry',
  supportEmail: 'support@cornerhydration.com',
  privacyEmail: 'privacy@cornerhydration.com',
  currencyDefault: 'GBP',
  currencySymbol: '£',
  socialLinks: {
    instagram: 'https://instagram.com/cornerhydration',
    twitter: 'https://twitter.com/cornerhydration',
    tiktok: 'https://tiktok.com/@cornerhydration',
  },
  earlyAccess: {
    capCount: 1000,
    status: 'ACTIVE',
  },
  updatedAt: new Date().toISOString(),
};

async function seedFirestore() {
  console.log('--- Seeding Firestore Database ---');

  // 1. Content Collection
  console.log('Writing content/landing_v2...');
  await db.collection('content').doc('landing_v2').set(LANDING_V2_DOC, { merge: true });

  console.log('Writing content/formula_page...');
  await db.collection('content').doc('formula_page').set(FORMULA_PAGE_DOC, { merge: true });

  // 2. Products Collection
  for (const [id, data] of Object.entries(PRODUCTS_DOCS)) {
    console.log(`Writing products/${id}...`);
    await db.collection('products').doc(id).set(data, { merge: true });
  }

  // 3. Site Settings Collection
  console.log('Writing site_settings/global...');
  await db.collection('site_settings').doc('global').set(SITE_SETTINGS_DOC, { merge: true });

  console.log('--- Firestore Seeding Successfully Completed! ---');
  process.exit(0);
}

seedFirestore().catch((err) => {
  console.error('Seeding Error:', err);
  process.exit(1);
});
