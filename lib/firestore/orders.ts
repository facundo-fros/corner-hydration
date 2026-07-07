import { db } from '../firebase/admin';
import { Order } from '@/types';

/**
 * Creates an order in Firestore (Phase 2).
 * Usually triggered by Stripe checkout webhook callback or right before checkout is redirecting.
 */
export async function createOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  if (!db) {
    throw new Error('Database is not initialized.');
  }

  const now = new Date().toISOString();
  const newOrder: Omit<Order, 'id'> = {
    ...orderData,
    createdAt: now,
    updatedAt: now,
  };

  const docRef = await db.collection('orders').add(newOrder);
  return docRef.id;
}

/**
 * Fetch an order by ID (Phase 2).
 */
export async function getOrderById(id: string): Promise<Order | null> {
  if (!db) return null;

  const doc = await db.collection('orders').doc(id).get();
  if (!doc.exists) return null;

  return {
    id: doc.id,
    ...doc.data(),
  } as Order;
}

/**
 * Updates order status (e.g. from 'pending' to 'completed' on payment success) (Phase 2).
 */
export async function updateOrderStatus(orderId: string, status: Order['status']): Promise<void> {
  if (!db) {
    throw new Error('Database is not initialized.');
  }

  await db.collection('orders').doc(orderId).update({
    status,
    updatedAt: new Date().toISOString(),
  });
}
