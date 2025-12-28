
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
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // if auth is not yet available, do nothing
    if (!auth) {
      // We are not loading because we haven't even tried to authenticate
      setIsLoading(false);
      return;
    }
    
    // Set initial user from auth instance
    setUser(auth.currentUser);
    setIsLoading(true);

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);
  
  return {
    user,
    isAuthenticated: !!user,
    isLoading,
  };
}
