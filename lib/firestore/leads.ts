import { db } from '../firebase/admin';
import { Lead } from '@/types';

/**
 * Creates a new lead in the Firestore database.
 * Checks for duplicate emails to prevent multiple signups.
 */
export async function createLead(leadData: Omit<Lead, 'id' | 'createdAt'>): Promise<string> {
  if (!db) {
    throw new Error('Database is not initialized. Please verify your Firestore configuration and environment variables.');
  }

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

  const docRef = await leadsCollection.add(finalLead);
  return docRef.id;
}

/**
 * Retrieves all leads ordered by createdAt desc.
 * Only to be used in secure admin dashboards.
 */
export async function getLeads(): Promise<Lead[]> {
  if (!db) {
    throw new Error('Database is not initialized.');
  }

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
