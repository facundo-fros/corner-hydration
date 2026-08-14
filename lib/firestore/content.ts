import { getAdminDb } from '../firebase/admin';
import {
  LandingContent,
  FormulaContent,
  DEFAULT_LANDING_CONTENT,
  DEFAULT_FORMULA_CONTENT,
} from '../content/defaults';

export * from '../content/defaults';

/**
 * Retrieves landing page content from Firestore ('content/landing_v2') with fallback.
 * (Server-side only)
 */
export async function getLandingContent(): Promise<LandingContent> {
  try {
    const db = getAdminDb();
    const docRef = db.collection('content').doc('landing_v2');
    const docSnap = await docRef.get();

    if (docSnap.exists) {
      const data = docSnap.data();
      return {
        hero: { ...DEFAULT_LANDING_CONTENT.hero, ...(data?.hero || {}) },
        clinicalScience: {
          ...DEFAULT_LANDING_CONTENT.clinicalScience,
          ...(data?.clinicalScience || {}),
        },
        flavors: { ...DEFAULT_LANDING_CONTENT.flavors, ...(data?.flavors || {}) },
        newsletter: { ...DEFAULT_LANDING_CONTENT.newsletter, ...(data?.newsletter || {}) },
        updatedAt: data?.updatedAt || new Date().toISOString(),
      };
    }
  } catch (error) {
    console.warn('Using default landing content fallback (Firestore read skipped/failed):', error);
  }

  return DEFAULT_LANDING_CONTENT;
}

/**
 * Retrieves formula page content from Firestore ('content/formula_page') with fallback.
 * (Server-side only)
 */
export async function getFormulaContent(): Promise<FormulaContent> {
  try {
    const db = getAdminDb();
    const docRef = db.collection('content').doc('formula_page');
    const docSnap = await docRef.get();

    if (docSnap.exists) {
      const data = docSnap.data();
      return {
        badgePrefix: data?.badgePrefix || DEFAULT_FORMULA_CONTENT.badgePrefix,
        badgeLabel: data?.badgeLabel || DEFAULT_FORMULA_CONTENT.badgeLabel,
        headlineLine1: data?.headlineLine1 || DEFAULT_FORMULA_CONTENT.headlineLine1,
        headlineAccent: data?.headlineAccent || DEFAULT_FORMULA_CONTENT.headlineAccent,
        subtitle: data?.subtitle || DEFAULT_FORMULA_CONTENT.subtitle,
        trustBadge: { ...DEFAULT_FORMULA_CONTENT.trustBadge, ...(data?.trustBadge || {}) },
        tabs: data?.tabs || DEFAULT_FORMULA_CONTENT.tabs,
        clinicalIntegrity: {
          ...DEFAULT_FORMULA_CONTENT.clinicalIntegrity,
          ...(data?.clinicalIntegrity || {}),
        },
        flavorsSection: {
          ...DEFAULT_FORMULA_CONTENT.flavorsSection,
          ...(data?.flavorsSection || {}),
        },
        brandDiscovery: {
          ...DEFAULT_FORMULA_CONTENT.brandDiscovery,
          ...(data?.brandDiscovery || {}),
        },
        updatedAt: data?.updatedAt || new Date().toISOString(),
      };
    }
  } catch (error) {
    console.warn('Using default formula content fallback (Firestore read skipped/failed):', error);
  }

  return DEFAULT_FORMULA_CONTENT;
}
