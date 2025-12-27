'use client';

import {
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, getDoc, Firestore } from 'firebase/firestore';

const googleProvider = new GoogleAuthProvider();

const createUserProfile = async (db: Firestore, user: { uid: string, displayName: string | null, email: string | null, photoURL: string | null }) => {
  const userProfile = {
    id: user.uid,
    name: user.displayName,
    email: user.email,
    avatarUrl: user.photoURL,
  };
  await setDoc(doc(db, 'users', user.uid), userProfile, { merge: true });
};

// Sign up with email and password
export const signUpWithEmail = async (auth: Auth, db: Firestore, email: string, password: string, displayName: string) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // Update user profile with display name
  await updateProfile(user, { displayName });

  // Asynchronously create the user profile in Firestore
  createUserProfile(db, user).catch(console.error);

  return userCredential;
};

// Sign in with email and password
export const signInWithEmail = async (auth: Auth, email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// Sign in with Google
export const signInWithGoogle = async (auth: Auth, db: Firestore) => {
  const result = await signInWithPopup(auth, googleProvider);
  const user = result.user;
  
  // Check if user profile exists, if not, create it
  const userRef = doc(db, 'users', user.uid);
  const userDoc = await getDoc(userRef);
  
  if (!userDoc.exists()) {
    // Asynchronously create the user profile
    createUserProfile(db, user).catch(console.error);
  }

  return result;
};
