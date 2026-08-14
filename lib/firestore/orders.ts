import { getAdminDb } from '../firebase/admin';
import { Order, OrderItem, OrderPurchaserDetails, OrderDeliveryDetails } from '@/types';

/**
 * Creates an order document in the Firestore `orders` collection.
 * Generates an order number (e.g. CRN-10492) and timestamps.
 */
export async function createOrder(
  orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const db = getAdminDb();
  const now = new Date().toISOString();
  
  // Random 6-digit order reference tag if not supplied
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  const orderNumber = orderData.orderNumber || `CRN-${randomNum}`;

  const newOrderPayload: Omit<Order, 'id'> = {
    ...orderData,
    orderNumber,
    createdAt: now,
    updatedAt: now,
  };

  const docRef = await db.collection('orders').add(newOrderPayload);
  return docRef.id;
}

/**
 * Retrieves an order document by its Firestore doc ID.
 */
export async function getOrderById(id: string): Promise<Order | null> {
  const db = getAdminDb();
  const doc = await db.collection('orders').doc(id).get();

  if (!doc.exists) return null;

  return {
    id: doc.id,
    ...(doc.data() as Omit<Order, 'id'>),
  };
}

/**
 * Queries orders matching a purchaser's email address.
 */
export async function getOrdersByCustomerEmail(email: string): Promise<Order[]> {
  const db = getAdminDb();
  const snapshot = await db
    .collection('orders')
    .where('purchaser.email', '==', email.trim().toLowerCase())
    .orderBy('createdAt', 'desc')
    .get();

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Order, 'id'>),
  }));
}

/**
 * Updates an order's status or details (e.g. 'completed', 'cancelled', 'refunded').
 */
export async function updateOrderStatus(
  orderId: string,
  status: Order['status'],
  additionalDetails?: Partial<Order>
): Promise<void> {
  const db = getAdminDb();
  const now = new Date().toISOString();

  await db
    .collection('orders')
    .doc(orderId)
    .update({
      status,
      ...additionalDetails,
      updatedAt: now,
    });
}

/**
 * Processes a Stripe Checkout Session or PaymentIntent and creates a comprehensive Order in Firestore.
 * Extracts purchaser details (name, email, phone, full shipping/billing address), items, quantity,
 * subtotal, delivery price (including free shipping), tax, total, and payment identifiers.
 */
export async function saveOrderFromStripeCheckout(sessionData: {
  sessionId?: string;
  paymentIntentId?: string;
  customerId?: string;
  purchaserName: string;
  purchaserEmail: string;
  purchaserPhone?: string;
  shippingAddress: OrderPurchaserDetails['shippingAddress'];
  billingAddress?: OrderPurchaserDetails['billingAddress'];
  items: OrderItem[];
  subtotalCents: number;
  deliveryPriceCents: number;
  deliveryMethod?: string;
  taxCents?: number;
  totalAmountCents: number;
  currency?: string;
  source?: string;
}): Promise<string> {
  const isFreeDelivery = sessionData.deliveryPriceCents === 0;

  const delivery: OrderDeliveryDetails = {
    priceCents: sessionData.deliveryPriceCents,
    isFreeDelivery,
    method:
      sessionData.deliveryMethod ||
      (isFreeDelivery ? 'Free Launch Tracked Delivery' : 'Standard Tracked Delivery'),
  };

  const purchaser: OrderPurchaserDetails = {
    name: sessionData.purchaserName || 'Valued Athlete',
    email: sessionData.purchaserEmail.toLowerCase().trim(),
    phone: sessionData.purchaserPhone || undefined,
    shippingAddress: sessionData.shippingAddress,
    billingAddress: sessionData.billingAddress || undefined,
  };

  const orderPayload: Omit<Order, 'id' | 'createdAt' | 'updatedAt'> = {
    stripeSessionId: sessionData.sessionId,
    stripePaymentIntentId: sessionData.paymentIntentId,
    stripeCustomerId: sessionData.customerId,
    purchaser,
    items: sessionData.items,
    subtotalCents: sessionData.subtotalCents,
    delivery,
    taxCents: sessionData.taxCents || 0,
    totalAmountCents: sessionData.totalAmountCents,
    currency: (sessionData.currency || 'gbp').toLowerCase(),
    status: 'completed',
    source: sessionData.source || 'checkout-flow',
  };

  return await createOrder(orderPayload);
}
