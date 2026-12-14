import { App, getApp, getApps, initializeApp } from 'firebase-admin/app';
import { Firestore, initializeFirestore } from 'firebase-admin/firestore';

const firebaseApp: App = getApps().length === 0 ? initializeApp() : getApp();

// Configure Firestore with HTTP/1.1 REST transport (`preferRest: true`) so
// Cloud Functions avoid loading gRPC during cold starts.
const firestore: Firestore = initializeFirestore(firebaseApp, {
  preferRest: true,
});

/**
 * Returns the default Firebase Admin app, initializing it if needed.
 */
export function getFirebaseApp(): App {
  return firebaseApp;
}

/**
 * Returns the default Firestore instance configured with `preferRest: true`.
 */
export function getFirestore(): Firestore {
  return firestore;
}
