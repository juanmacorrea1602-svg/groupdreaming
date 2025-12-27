'use client';

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, getFirestore } from 'firebase/firestore';
import { getApp } from 'firebase/app';

// Initialize Firebase services
const app = getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

// Sign up with email and password
export const signUpWithEmail = async (email: string, password: string, displayName: string) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // Update user profile with display name
  await updateProfile(user, { displayName });

  // Create user profile document in Firestore
  const userProfile = {
    id: user.uid,
    name: displayName,
    email: user.email,
    avatarUrl: user.photoURL || `https://i.pravatar.cc/150?u=${user.uid}`,
  };

  await setDoc(doc(db, 'users', user.uid), userProfile);

  return userCredential;
};

// Sign in with email and password
export const signInWithEmail = async (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// Sign in with Google
export const signInWithGoogle = async () => {
  const result = await signInWithPopup(auth, googleProvider);
  const user = result.user;
  
  // Check if user profile exists, if not, create it
  const userRef = doc(db, 'users', user.uid);
  const userDoc = await getDoc(userRef);
  
  if (!userDoc.exists()) {
    const userProfile = {
      id: user.uid,
      name: user.displayName,
      email: user.email,
      avatarUrl: user.photoURL || `https://i.pravatar.cc/150?u=${user.uid}`,
    };
    await setDoc(userRef, userProfile);
  }

  return result;
};

// Helper function to get a document, needed for Google Sign In logic
async function getDoc(ref: any) {
    const firestore = getFirestore(getApp());
    const { getDoc } = await import('firebase/firestore');
    return getDoc(ref);
}
