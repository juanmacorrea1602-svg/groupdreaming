
'use client';

// This is a mock auth service for demonstration purposes.
// It uses localStorage to simulate a user session.

interface MockUser {
  email: string;
  name: string;
}

const AUTH_KEY = 'demo-auth-user';

/**
 * Simulates a user sign-in.
 * Stores the user object in localStorage.
 * @param user The user to sign in.
 */
export const signIn = (user: MockUser): void => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(user));
      // Dispatch a storage event to notify other tabs/windows
      window.dispatchEvent(new Event('storage'));
    } catch (error) {
      console.error("Could not sign in: localStorage is not available or full.", error);
      throw new Error("No se pudo iniciar sesión.");
    }
  }
};

/**
 * Simulates a user sign-up.
 * For this demo, it's the same as signing in.
 * @param user The user to sign up.
 */
export const signUp = (user: MockUser): void => {
  signIn(user);
};


/**
 * Simulates a user sign-out.
 * Removes the user object from localStorage.
 */
export const signOut = (): void => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(AUTH_KEY);
      // Dispatch a storage event to notify other tabs/windows
      window.dispatchEvent(new Event('storage'));
    } catch (error) {
      console.error("Could not sign out: localStorage is not available.", error);
      throw new Error("No se pudo cerrar la sesión.");
    }
  }
};

/**
 * Retrieves the current authenticated user from localStorage.
 * @returns The user object or null if not authenticated.
 */
export const getCurrentUser = (): MockUser | null => {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    const userJson = localStorage.getItem(AUTH_KEY);
    return userJson ? JSON.parse(userJson) : null;
  } catch (error) {
    console.error("Failed to retrieve user from localStorage.", error);
    return null;
  }
};
