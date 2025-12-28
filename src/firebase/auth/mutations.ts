
'use client';

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { getFirebase } from '@/firebase';

// Sign up with email and password
export const signUpWithEmail = async (email: string, password: string, displayName: string) => {
  const { auth, firestore } = getFirebase();
  
  if (!auth || !firestore) {
    throw new Error("Firebase no está inicializado.");
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Update user profile in Firebase Auth
    await updateProfile(user, { displayName });

    // Create a user profile document in Firestore
    const userProfileRef = doc(firestore, 'users', user.uid);
    await setDoc(userProfileRef, {
      id: user.uid,
      name: displayName,
      email: user.email,
      avatarUrl: user.photoURL || '',
    });

    return userCredential;
  } catch (error: any) {
    // Map Firebase error codes to user-friendly messages
    switch (error.code) {
      case 'auth/email-already-in-use':
        throw new Error('Este correo electrónico ya está en uso.');
      case 'auth/invalid-email':
        throw new Error('El formato del correo electrónico es inválido.');
      case 'auth/weak-password':
        throw new Error('La contraseña es demasiado débil.');
      default:
        throw new Error('Ocurrió un error inesperado durante el registro.');
    }
  }
};

// Sign in with email and password
export const signInWithEmail = async (email: string, password: string) => {
  const { auth } = getFirebase();
  if (!auth) {
    throw new Error("Firebase no está inicializado.");
  }
  
  try {
    return await signInWithEmailAndPassword(auth, email, password);
  } catch (error: any) {
    // Map Firebase error codes to user-friendly messages
    switch (error.code) {
      case 'auth/user-not-found':
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        throw new Error('Usuario o contraseña incorrectos.');
      case 'auth/invalid-email':
        throw new Error('El formato del correo electrónico es inválido.');
      default:
        throw new Error('Ocurrió un error inesperado al iniciar sesión.');
    }
  }
};

// Sign out
export const signOutUser = async () => {
  const { auth } = getFirebase();
  if (!auth) {
    throw new Error("Firebase no está inicializado.");
  }
  await signOut(auth);
};
