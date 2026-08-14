import { getAdminDb } from '../firebase/admin';
import { Product } from '@/types';

export const DEFAULT_PRODUCT_CATALOG: Record<string, Product> = {
  'watermelon': {
    id: 'watermelon',
    name: 'Watermelon & Mint',
    flavor: 'Watermelon & Mint',
    tagline: 'CRISP. REFRESHING. CLINICAL.',
    description: 'Infused with cold-pressed natural watermelon extract and crisp peppermint leaves. Delivers explosive hydration with zero artificial sweetener aftertaste.',
    priceCents: 4500,
    currencySymbol: '£',
    inStock: true,
    active: true,
    accentColor: '#39B54A',
    features: ['100% Real Fruit Electrolytes', 'Zero Sugar', 'Organic Mint Extract'],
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
  },
  'blue-raspberry': {
    id: 'blue-raspberry',
    name: 'Blue Raspberry',
    flavor: 'Blue Raspberry',
    tagline: 'ELECTRIFYING. SMOOTH. TARGETED.',
    description: 'A sharp, tart blue raspberry blend formulated with essential amino acids and organic caffeine from green coffee beans for sustained peak focus.',
    priceCents: 4500,
    currencySymbol: '£',
    inStock: true,
    active: true,
    accentColor: '#007BFF',
    features: ['Bio Available Magnesium', 'L-Theanine Nootropic', 'Natural Berry Extract'],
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
  },
};

/**
 * Fetch all active products from Firestore with typed fallback.
 */
export async function getProducts(): Promise<Product[]> {
  try {
    const db = getAdminDb();
    const snapshot = await db.collection('products').where('active', '==', true).get();
    
    if (!snapshot.empty) {
      const products: Product[] = [];
      snapshot.forEach((doc) => {
        products.push({
          id: doc.id,
          ...doc.data(),
        } as Product);
      });
      return products;
    }
  } catch (error) {
    console.warn('Using default product catalog fallback (Firestore read skipped/failed):', error);
  }

  return Object.values(DEFAULT_PRODUCT_CATALOG);
}

/**
 * Retrieve a specific product by ID with fallback.
 */
export async function getProductById(id: string): Promise<Product | null> {
  try {
    const db = getAdminDb();
    const doc = await db.collection('products').doc(id).get();
    if (doc.exists) {
      return {
        id: doc.id,
        ...doc.data(),
      } as Product;
    }
  } catch (error) {
    console.warn(`Using default product fallback for ${id}:`, error);
  }

  return DEFAULT_PRODUCT_CATALOG[id] || null;
}

/**
 * Seed or add a product to the catalog.
 */
export async function createProduct(productData: Omit<Product, 'id'>): Promise<string> {
  const db = getAdminDb();
  const docRef = await db.collection('products').add(productData);
  return docRef.id;
}
