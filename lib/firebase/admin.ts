import { getApps, getApp, initializeApp, cert, App } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';
import { getAuth, Auth } from 'firebase-admin/auth';

let _app: App | null = null;

function getPrivateKey(): string | undefined {
  const raw = process.env.FIREBASE_PRIVATE_KEY;
  if (!raw) return undefined;

  // Strip surrounding quotes Vercel sometimes adds
  let key = raw.trim();
  if ((key.startsWith('"') && key.endsWith('"')) || (key.startsWith("'") && key.endsWith("'"))) {
    key = key.slice(1, -1);
  }

  // Replace any form of escaped newline with actual newlines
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

// Lazy getters — Firebase is NEVER initialised at build time, only on first call at runtime
export function getAdminDb(): Firestore {
  if (!_app) _app = initAdmin();
  return getFirestore(_app);
}

export function getAdminAuth(): Auth {
  if (!_app) _app = initAdmin();
  return getAuth(_app);
}

// Keep backward-compat default export (null-safe)
export default { getAdminDb, getAdminAuth };

