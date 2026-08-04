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


export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // Price in cents (e.g., 2999 for $29.99)
  currency: string; // e.g., "USD"
  imageUrl: string;
  features: string[];
  nutritionFacts?: {
    servingSize: string;
    calories: number;
    sugar: number;
    caffeine: number; // in mg
  };
  active: boolean;
  stockCount: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  priceAtPurchase: number; // in cents
}

export interface Order {
  id: string;
  customerId: string;
  customerEmail: string;
  items: OrderItem[];
  totalAmount: number; // in cents
  currency: string;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';
  stripeSessionId?: string;
  shippingAddress: {
    line1: string;
    line2?: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
  };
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
