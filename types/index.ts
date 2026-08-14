export interface Lead {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  location: {
    city: string;
    country: string;
  };
  interests: {
    freeSamples: boolean;
    launchDiscounts: boolean;
    productUpdates?: boolean;
  };
  createdAt: string; // ISO string format
  source: string; // e.g., "landing-page"
}

export interface NutritionFacts {
  servingSize: string;
  servingsPerContainer: number;
  calories: number;
  totalSugars: string;
  sodium: string;
  potassium: string;
  magnesium: string;
  calcium: string;
  lCitrulline?: string;
  taurine?: string;
  lTheanine?: string;
  coconutWater?: string;
}

export interface Product {
  id: string;
  name: string;
  flavor?: string;
  tagline?: string;
  description: string;
  priceCents: number; // Price in cents (e.g., 4500 for £45.00)
  price?: number;
  currency?: string; // e.g., "GBP" | "USD"
  currencySymbol?: string; // e.g., "£"
  imageUrl?: string;
  accentColor?: string;
  features: string[];
  nutritionFacts?: NutritionFacts;
  active: boolean;
  inStock?: boolean;
  stockCount?: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  flavor?: string;
  quantity: number;
  unitPriceCents: number; // in cents
  lineTotalCents: number; // in cents
}

export interface OrderPurchaserDetails {
  name: string;
  email: string;
  phone?: string;
  shippingAddress: {
    line1: string;
    line2?: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
  };
  billingAddress?: {
    line1?: string;
    line2?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  };
}

export interface OrderDeliveryDetails {
  priceCents: number; // Delivery price in cents (0 if free delivery)
  isFreeDelivery: boolean;
  method: string; // e.g., "Standard Tracked Delivery" or "Free Launch Allocation Shipping"
}

export interface Order {
  id?: string;
  orderNumber?: string;
  customerId?: string;
  stripeCustomerId?: string;
  stripeSessionId?: string;
  stripePaymentIntentId?: string;
  purchaser: OrderPurchaserDetails;
  items: OrderItem[];
  subtotalCents: number;
  delivery: OrderDeliveryDetails;
  taxCents: number;
  totalAmountCents: number;
  currency: string;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled' | 'refunded';
  source?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  stripeCustomerId?: string;
  createdAt: string;
}
