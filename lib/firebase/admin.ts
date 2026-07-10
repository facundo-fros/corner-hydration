import { getApps, getApp, initializeApp, cert, App } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';

let _app: App | null = null;

function getPrivateKey(): string | undefined {
  const raw = process.env.FIREBASE_PRIVATE_KEY;
  if (!raw) return undefined;

  // Attempt 1: JSON.parse handles keys copied directly from Firebase's service account JSON
  // (they are stored as JSON strings with escaped \n and surrounding quotes)
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed === 'string' && parsed.includes('BEGIN PRIVATE KEY')) return parsed;
  } catch {
    // Not valid JSON — fall through to manual processing
  }

  // Attempt 2: Manual processing
  let key = raw.trim();
  // Strip surrounding quotes Vercel sometimes preserves
  if ((key.startsWith('"') && key.endsWith('"')) || (key.startsWith("'") && key.endsWith("'"))) {
    key = key.slice(1, -1);
  }
  // Replace any escaped newline sequences with real newlines
  key = key.replace(/\\n/g, '\n');

  return key;
}

function initAdmin(): App {
  if (getApps().length > 0) return getApp();

  const projectId   = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey  = getPrivateKey();

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      'Firebase Admin credentials missing. Ensure FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY are set.'
    );
  }

  return initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) });
}

// Lazy getter — Firestore only initialised on first call at runtime, never at build time
export function getAdminDb(): Firestore {
  if (!_app) _app = initAdmin();
  return getFirestore(_app);
}


