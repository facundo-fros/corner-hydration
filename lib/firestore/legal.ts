import { getAdminDb } from '../firebase/admin';

export interface LegalDocument {
  id: string; // 'privacy' | 'terms' | 'refunds' | 'shipping'
  title: string;
  lastUpdated: string;
  content: string; // HTML or Markdown content
}

export type LegalDocType = 'privacy' | 'terms' | 'refunds' | 'shipping' | 'cookies';

/**
 * Retrieves a dynamic legal document from Firestore with fallback to authoritative default templates.
 */
export async function getLegalDoc(id: LegalDocType): Promise<LegalDocument> {
  if (
    process.env.FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    process.env.FIREBASE_PRIVATE_KEY
  ) {
    try {
      const db = getAdminDb();
      const docRef = db.collection('legal').doc(id);
      const docSnap = await docRef.get();
      
      if (docSnap.exists) {
        const data = docSnap.data();
        return {
          id,
          title: data?.title || getTitleForDoc(id),
          lastUpdated: data?.lastUpdated || new Date().toLocaleDateString(),
          content: data?.content || '',
        };
      }
    } catch {
      // Fallback silently to default legal templates
    }
  }

  // Authoritative Stripe/PayPal Compliant Fallback Templates
  switch (id) {
    case 'privacy':
    case 'cookies':
      return {
        id: 'privacy',
        title: 'Privacy & Cookie Policy',
        lastUpdated: 'August 11, 2026',
        content: `
          <h3>1. Data Controller & Collection</h3>
          <p>CORNER™ Hydration ("we", "us", "our") is committed to protecting your privacy. We collect personal information you provide when placing an order, subscribing to early access, or contacting support. This includes your name, email address, shipping/billing address, and payment transaction metadata processed via Stripe and PayPal.</p>

          <h3>2. Payment Processor Security & Tokenization</h3>
          <p>All transactions are processed securely through end-to-end encrypted PCI-DSS Level 1 certified payment gateways (Stripe Payments & PayPal). We do not store or transmit raw credit card details or bank account numbers on our servers.</p>

          <h3>3. How We Use Your Data</h3>
          <p>We process your data strictly to fulfill e-commerce orders, issue shipping tracking numbers, handle customer inquiries, and send product updates if opted in. You may unsubscribe from marketing emails at any time using the link inside our emails.</p>

          <h3>4. Dedicated Cookie & Tracking Policy</h3>
          <p>Our website utilizes essential functional cookies to manage shopping cart state, maintain security middleware sessions, and prevent checkout fraud. Third-party cookies from Stripe (<code>https://js.stripe.com</code>) are strictly used for cryptographic fraud detection during checkout. We do not use intrusive cross-site ad tracking cookies.</p>

          <h3>5. Your GDPR & Privacy Rights</h3>
          <p>Under applicable data protection laws, you have the right to access, rectify, or request deletion of your personal data stored with us. Contact our privacy team at <code>privacy@cornerhydration.com</code>.</p>
        `,
      };

    case 'refunds':
      return {
        id: 'refunds',
        title: 'Refund & Return Policy',
        lastUpdated: 'August 11, 2026',
        content: `
          <h3>1. 30-Day Unopened Canister Return Guarantee</h3>
          <p>We stand behind the quality of CORNER™ Hydration. You may return any unopened, sealed canister in its original condition within 30 days of delivery for a full refund of the product purchase price.</p>

          <h3>2. Opened Canister Policy (Health & Safety Compliance)</h3>
          <p>Due to strict health, safety, and hygiene regulations governing food and consumable dietary supplement products, we cannot accept returns on canisters that have been unsealed, opened, or partially consumed, unless the product is defective or damaged upon arrival.</p>

          <h3>3. Damaged or Defective Items</h3>
          <p>If your package arrives damaged in transit or compromised, please contact customer support immediately at <code>support@cornerhydration.com</code> within 7 days of delivery with your order number and photos of the damaged outer box and product seal. We will issue an immediate replacement or full refund.</p>

          <h3>4. How to Initiate a Return</h3>
          <p>To start a return, email <code>returns@cornerhydration.com</code> with your order number and reason for return. Our team will provide a prepaid return authorization label and shipping instructions.</p>

          <h3>5. Refund Processing Timelines</h3>
          <p>Once your returned item is received and inspected at our UK distribution center, refunds are processed back to your original payment method (Stripe or PayPal) within 3 to 5 business days.</p>
        `,
      };

    case 'shipping':
      return {
        id: 'shipping',
        title: 'Shipping & Delivery Policy',
        lastUpdated: 'August 11, 2026',
        content: `
          <h3>1. Processing & Dispatch Timelines</h3>
          <p>All orders placed before 2:00 PM GMT on business days are dispatched same-day from our UK fulfillment facility. Orders placed on weekends or bank holidays are processed the next business day.</p>

          <h3>2. UK Shipping Carriers & Rates</h3>
          <p>We ship using tracked UK carriers (DPD Express & Royal Mail Tracked 24/48):</p>
          <ul>
            <li><strong>Standard Tracked Shipping (2-3 Business Days):</strong> Free on orders over £45 (or £3.99 for orders under £45).</li>
            <li><strong>Express Next-Day Delivery (1 Business Day):</strong> £6.99 (Order before 2 PM GMT).</li>
          </ul>

          <h3>3. European & International Shipping</h3>
          <p>We ship worldwide to Europe, North America, and select international destinations via DHL Express and Royal Mail International Tracked:</p>
          <ul>
            <li><strong>Europe (3-5 Business Days):</strong> Calculated at checkout based on weight and country.</li>
            <li><strong>Rest of World (5-8 Business Days):</strong> Calculated at checkout. International orders may be subject to local import duties or VAT assessed by your destination customs authority.</li>
          </ul>

          <h3>4. Shipment Tracking</h3>
          <p>As soon as your canister leaves our warehouse, you will receive an automated shipping confirmation email with an active tracking link to monitor your delivery in real-time.</p>
        `,
      };

    case 'terms':
    default:
      return {
        id: 'terms',
        title: 'Terms of Service',
        lastUpdated: 'August 11, 2026',
        content: `
          <h3>1. Terms of Agreement</h3>
          <p>By accessing cornerhydration.com or purchasing products from CORNER™ Hydration, you agree to be bound by these Terms of Service, applicable laws, and regulations governing consumer sales.</p>

          <h3>2. Product Usage & Athletic Disclaimer</h3>
          <p>CORNER™ Hydration formula is designed for dietary supplementation during high-intensity training. These statements have not been evaluated by the MHRA or FDA. This product is not intended to diagnose, treat, cure, or prevent any disease. Consult your physician prior to use if pregnant, nursing, or taking prescription medication.</p>

          <h3>3. Pricing & Order Acceptance</h3>
          <p>All prices are displayed in GBP (£) inclusive of applicable UK VAT. We reserve the right to refuse or cancel any order in the event of pricing errors, stock unavailability, or suspected fraudulent card activities.</p>

          <h3>4. Intellectual Property Rights</h3>
          <p>All trademarks, logos, clinical copy, 3D canister renders, and brand materials on cornerhydration.com are the exclusive property of CORNER™ Hydration. Unauthorized reproduction is strictly prohibited.</p>
        `,
      };
  }
}

function getTitleForDoc(id: string): string {
  switch (id) {
    case 'privacy':
      return 'Privacy & Cookie Policy';
    case 'refunds':
      return 'Refund & Return Policy';
    case 'shipping':
      return 'Shipping & Delivery Policy';
    case 'terms':
    default:
      return 'Terms of Service';
  }
}
