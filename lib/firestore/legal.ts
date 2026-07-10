import { getAdminDb } from '../firebase/admin';

export interface LegalDocument {
  id: string; // 'privacy' or 'terms'
  title: string;
  lastUpdated: string;
  content: string; // HTML or Markdown content
}

/**
 * Retrieves a dynamic legal document (privacy or terms) from Firestore.
 * Fallbacks to default legally sound content if not present in the database.
 */
export async function getLegalDoc(id: 'privacy' | 'terms' | 'cookies'): Promise<LegalDocument> {
  const db = getAdminDb();
  
  try {
    const docRef = db.collection('legal').doc(id);
    const docSnap = await docRef.get();
    
    if (docSnap.exists) {
      const data = docSnap.data();
      return {
        id,
        title: data?.title || (id === 'privacy' ? 'Privacy Policy' : id === 'terms' ? 'Terms & Conditions' : 'Cookie Policy'),
        lastUpdated: data?.lastUpdated || new Date().toLocaleDateString(),
        content: data?.content || '',
      };
    }
  } catch (error) {
    console.error(`Error fetching legal doc ${id} from Firestore:`, error);
  }

  // Fallback Legally Compliant Default Templates
  if (id === 'privacy') {
    return {
      id: 'privacy',
      title: 'Privacy Policy',
      lastUpdated: 'July 10, 2026',
      content: `
        <h3>1. Information We Collect</h3>
        <p>We collect information you provide directly to us when you sign up for early access, request samples, or contact us. This includes your name, email address, phone number, and mailing address for shipping samples.</p>
        <h3>2. How We Use Your Information</h3>
        <p>We use the information we collect to process sample requests, send product launch updates, and handle any newsletter subscriptions. You can opt out of promotional communications at any time using the unsubscribe link inside our emails.</p>
        <h3>3. Data Security</h3>
        <p>We implement secure industry-standard data practices, utilizing Google Cloud Firestore database encryption, to keep your contact and location details protected against unauthorized access.</p>
        <h3>4. Sharing Your Information</h3>
        <p>We do not sell or lease your personal data. We only share it with third-party systems required to run services (like email delivery via Zoho, database operations, or payment processors during transactions).</p>
      `,
    };
  }

  if (id === 'cookies') {
    return {
      id: 'cookies',
      title: 'Cookie Policy',
      lastUpdated: 'July 10, 2026',
      content: `
        <h3>1. What Are Cookies</h3>
        <p>Cookies are small text files placed on your device to collect standard internet log details and visitor behavior insights. When you visit our site, we collect some data automatically using these cookies.</p>
        <h3>2. How We Use Cookies</h3>
        <p>We use cookies to improve your site experience, keep the pre-launch forms secure (e.g. reCAPTCHA verification cookies to protect against spam), and analyze website performance using simple analytics services.</p>
        <h3>3. Controlling Cookies</h3>
        <p>You can configure your web browser parameters to reject cookies, or notify you when a cookie is sent. However, doing so may disable or break specific interactive features on cornerhydration.com.</p>
      `,
    };
  }

  return {
    id: 'terms',
    title: 'Terms & Conditions',
    lastUpdated: 'July 10, 2026',
    content: `
      <h3>1. Agreement to Terms</h3>
      <p>By accessing the CORNER Hydration website and requesting pre-launch samples, you agree to be bound by these Terms and Conditions and all applicable laws and regulations.</p>
      <h3>2. Pre-Launch Samples</h3>
      <p>We offer pre-launch sample kits subject to inventory availability and reserves. We reserve the right to limit, cancel, or reject sample requests for any reason, including shipping location restrictions or potential automated bot actions.</p>
      <h3>3. Intellectual Property</h3>
      <p>All content, branding, trademarks, logos, and materials on cornerhydration.com are the exclusive property of CORNER Hydration. You may not reuse or replicate any brand materials without prior written consent.</p>
      <h3>4. Limitations of Liability</h3>
      <p>CORNER Hydration and its team will not be liable for any damages arising out of the use or inability to use the products or website materials, to the full extent permitted by law.</p>
    `,
  };
}
