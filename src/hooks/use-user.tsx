
'use client';

import { useState, useEffect } from 'react';

// This is a mock user type. In a real app, this would be more detailed.
interface MockUser {
  email: string;
  name: string;
}

interface UseUser {
  user: MockUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AUTH_KEY = 'demo-auth-user';

export function useUser(): UseUser {
  const [user, setUser] = useState<MockUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleStorageChange = () => {
      try {
        const userJson = localStorage.getItem(AUTH_KEY);
        setUser(userJson ? JSON.parse(userJson) : null);
      } catch (error) {
        console.error("Failed to parse user from localStorage", error);
        setUser(null);
      }
    };
    
    // Check initial state
    handleStorageChange();
    setIsLoading(false);

    // Listen for changes from other tabs/windows
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);
  
  return {
    user,
    isAuthenticated: !!user,
    isLoading,
  };
}
