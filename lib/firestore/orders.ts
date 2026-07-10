import { getAdminDb } from '../firebase/admin';
import { Order } from '@/types';

/**
 * Creates an order in Firestore (Phase 2).
 * Usually triggered by Stripe checkout webhook callback or right before checkout is redirecting.
 */
export async function createOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  const db = getAdminDb();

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
  const db = getAdminDb();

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
  const db = getAdminDb();

  await db.collection('orders').doc(orderId).update({
    status,
    updatedAt: new Date().toISOString(),
  });
}
