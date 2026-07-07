import { db } from '../firebase/admin';
import { Product } from '@/types';

/**
 * Fetch all active products from Firestore (Phase 2).
 */
export async function getProducts(): Promise<Product[]> {
  if (!db) {
    console.warn('Database is not initialized. Returning empty product array.');
    return [];
  }

  try {
    const snapshot = await db.collection('products').where('active', '==', true).get();
    const products: Product[] = [];
    
    snapshot.forEach((doc) => {
      products.push({
        id: doc.id,
        ...doc.data(),
      } as Product);
    });
    
    return products;
  } catch (error) {
    console.error('Error fetching products from Firestore:', error);
    return [];
  }
}

/**
 * Retrieve a specific product by ID (Phase 2).
 */
export async function getProductById(id: string): Promise<Product | null> {
  if (!db) return null;

  try {
    const doc = await db.collection('products').doc(id).get();
    if (!doc.exists) return null;
    
    return {
      id: doc.id,
      ...doc.data(),
    } as Product;
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error);
    return null;
  }
}

/**
 * Seed or add a product to the catalog (Phase 2 utility).
 */
export async function createProduct(productData: Omit<Product, 'id'>): Promise<string> {
  if (!db) {
    throw new Error('Database is not initialized.');
  }

  const docRef = await db.collection('products').add(productData);
  return docRef.id;
}
