
'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { useAuth } from '@/firebase/provider';

interface UseUser {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export function useUser(): UseUser {
  const auth = useAuth();
  const [user, setUser] = useState<User | null>(auth?.currentUser || null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (auth) {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        setUser(user);
        setIsLoading(false);
      });

      // Set loading to false if there's an initial user or no user
      if (auth.currentUser !== undefined) {
         setIsLoading(false);
      }
      
      return () => unsubscribe();
    } else {
      // if auth is not available, we are not loading and not authenticated.
      setIsLoading(false);
      setUser(null);
    }
  }, [auth]);
  
  return {
    user,
    isAuthenticated: !!user,
    isLoading,
  };
}
