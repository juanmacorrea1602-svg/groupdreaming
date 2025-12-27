'use client';

import { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { useAuth } from '../provider';

export function useUser() {
  const auth = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthInitialized, setIsAuthInitialized] = useState(false);

  useEffect(() => {
    if (auth) {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        setUser(user);
        setIsLoading(false);
        if (!isAuthInitialized) {
          setIsAuthInitialized(true);
        }
      });

      return () => unsubscribe();
    } else {
      // If auth is not available, we are not loading and we consider auth not initialized
      setUser(null);
      setIsLoading(false);
      setIsAuthInitialized(true); // Or false, depending on desired behavior when firebase is not ready
    }
  }, [auth, isAuthInitialized]);

  return { user, isLoading, isAuthInitialized, isAuthenticated: !!user };
}
