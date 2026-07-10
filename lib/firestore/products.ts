import { getAdminDb } from '../firebase/admin';
import { Product } from '@/types';

/**
 * Fetch all active products from Firestore (Phase 2).
 */
export async function getProducts(): Promise<Product[]> {
  const db = getAdminDb();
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
  const db = getAdminDb();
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
  const db = getAdminDb();

  const docRef = await db.collection('products').add(productData);
  return docRef.id;
}
