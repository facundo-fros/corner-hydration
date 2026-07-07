import { getApps, getApp, initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

function getFirebaseAdmin() {
  if (getApps().length > 0) {
    return getApp();
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  
  // Clean up private key to ensure it has correct newline formatting
  const rawPrivateKey = process.env.FIREBASE_PRIVATE_KEY;
  let privateKey = rawPrivateKey;
  if (rawPrivateKey) {
    // Replace literal \n characters with actual newline characters
    privateKey = rawPrivateKey.replace(/\\n/g, '\n');
    // Strip surrounding quotes if present
    if (privateKey.startsWith('"') && privateKey.endsWith('"')) {
      privateKey = privateKey.substring(1, privateKey.length - 1);
    }
  }

  if (!projectId || !clientEmail || !privateKey) {
    console.error('CRITICAL: Firebase Admin credentials are not set in environment variables!');
    return null;
  }

  return initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      privateKey,
    }),
  });
}

// Initialize the app
const app = getFirebaseAdmin();

// Export firestore and auth services using modular getters
export const db = app ? getFirestore() : null;
export const auth = app ? getAuth() : null;
export default app;
