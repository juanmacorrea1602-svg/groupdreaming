
'use client';

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  User
} from 'firebase/auth';
import { auth } from './firebase';

/**
 * Simulates a user sign-in.
 * @param email The user's email.
 * @param password The user's password.
 */
export const signIn = async (email: string, password: string): Promise<User> => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
};

/**
 * Simulates a user sign-up.
 * @param email The user's email.
 * @param password The user's password.
 * @param fullName The user's full name.
 */
export const signUp = async (email: string, password: string, fullName: string): Promise<User> => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  
  // After creating the user, update their profile with the full name
  if (userCredential.user) {
    await updateProfile(userCredential.user, {
      displayName: fullName,
    });
  }
  
  return userCredential.user;
};


/**
 * Simulates a user sign-out.
 */
export const signOut = async (): Promise<void> => {
  await firebaseSignOut(auth);
};

/**
 * Retrieves the current authenticated user.
 * This is now handled by the useUser hook with onAuthStateChanged for real-time updates.
 */
export const getCurrentUser = (): User | null => {
  return auth.currentUser;
};
