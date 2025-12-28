
import { FirebaseOptions } from 'firebase/app';

// This configuration is replaced by the actual Firebase project configuration during deployment.
// It's safe to be public as security is enforced by Firestore Security Rules and App Check.
export const firebaseConfig: FirebaseOptions = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};
