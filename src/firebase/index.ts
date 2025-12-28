
import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

// Export the provider and hooks
export { FirebaseProvider, useFirebase, useFirebaseApp, useAuth, useFirestore } from './provider';
export { FirebaseClientProvider } from './client-provider';
export { useUser } from './auth/use-user';


let app: FirebaseApp | undefined;
let auth: Auth | undefined;
let firestore: Firestore | undefined;

// Initializes Firebase and returns the instances.
// This function ensures that Firebase is initialized only once.
export function initializeFirebase() {
  if (typeof window !== 'undefined' && !getApps().length) {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    firestore = getFirestore(app);
  } else if(getApps().length > 0) {
    app = getApps()[0];
    auth = getAuth(app);
    firestore = getFirestore(app);
  }
  return { app, auth, firestore };
}

// A singleton getter for the Firebase instances.
// This is useful for accessing Firebase outside of React components.
export function getFirebase() {
  if (!app) {
    // If Firebase is not initialized, initialize it.
    // This is a fallback for cases where getFirebase is called before the provider has mounted.
    return initializeFirebase();
  }
  return { app, auth, firestore };
}
