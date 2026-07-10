import { getAdminDb } from '../firebase/admin';
import { Lead } from '@/types';

/** Sanitise a name for use in a Firestore document ID */
function sanitiseName(name: string): string {
  return name
    .trim()
    .replace(/\s+/g, '-')          // spaces → hyphens
    .replace(/[^a-zA-Z0-9-]/g, '') // strip non-alphanumeric (except hyphens)
    .substring(0, 40);             // cap length
}

/**
 * Creates a new lead in the Firestore database.
 * Document ID format: "0001-Firstname-Lastname" (sequential + name).
 * Checks for duplicate emails to prevent multiple signups.
 */
export async function createLead(leadData: Omit<Lead, 'id' | 'createdAt'>): Promise<string> {
  const db = getAdminDb();

  const emailClean = leadData.email.toLowerCase().trim();
  const nameClean = leadData.name.trim();

  // Additional safety checks
  if (!nameClean || nameClean.length < 2) {
    throw new Error('Please provide a valid name (at least 2 characters).');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailClean)) {
    throw new Error('Please provide a valid email address.');
  }

  const leadsCollection = db.collection('leads');
  const counterRef = db.collection('_meta').doc('leadCounter');

  // Check if email already registered
  const existingQuery = await leadsCollection
    .where('email', '==', emailClean)
    .limit(1)
    .get();

  if (!existingQuery.empty) {
    throw new Error('This email is already registered for early access.');
  }

  // Construct final lead payload
  const finalLead: Omit<Lead, 'id'> = {
    name: nameClean,
    email: emailClean,
    phone: leadData.phone ? leadData.phone.trim() : undefined,
    location: {
      city: leadData.location.city.trim(),
      country: leadData.location.country.trim(),
    },
    interests: {
      freeSamples: !!leadData.interests.freeSamples,
      launchDiscounts: !!leadData.interests.launchDiscounts,
    },
    createdAt: new Date().toISOString(),
    source: leadData.source || 'landing-page',
  };

  // Use a transaction to atomically increment the counter and write the lead
  const docId = await db.runTransaction(async (tx) => {
    const counterSnap = await tx.get(counterRef);
    const currentCount: number = counterSnap.exists ? (counterSnap.data()?.count ?? 0) : 0;
    const nextCount = currentCount + 1;

    // Format: "0001-Facundo-Froschauer"
    const paddedIndex = String(nextCount).padStart(4, '0');
    const nameSlug = sanitiseName(nameClean);
    const id = `${paddedIndex}-${nameSlug}`;

    tx.set(counterRef, { count: nextCount });
    tx.set(leadsCollection.doc(id), finalLead);

    return id;
  });

  return docId;
}

/**
 * Retrieves all leads ordered by createdAt desc.
 * Only to be used in secure admin dashboards.
 */
export async function getLeads(): Promise<Lead[]> {
  const db = getAdminDb();

  const snapshot = await db.collection('leads').orderBy('createdAt', 'desc').get();
  const leads: Lead[] = [];
  
  snapshot.forEach((doc) => {
    leads.push({
      id: doc.id,
      ...doc.data(),
    } as Lead);
  });

  return leads;
}


/**
 * Retrieves all leads ordered by createdAt desc.
 * Only to be used in secure admin dashboards.
 */
export async function getLeads(): Promise<Lead[]> {
  const db = getAdminDb();

  const snapshot = await db.collection('leads').orderBy('createdAt', 'desc').get();
  const leads: Lead[] = [];
  
  snapshot.forEach((doc) => {
    leads.push({
      id: doc.id,
      ...doc.data(),
    } as Lead);
  });

  return leads;
}
