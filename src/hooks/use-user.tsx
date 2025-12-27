
'use client';

import { useState, useEffect } from 'react';

export function useUser() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // In a real app, you would check a token or call an auth service
    // For this mock, we just check localStorage
    const loggedIn = localStorage.getItem('isAuthenticated') === 'true';
    setIsAuthenticated(loggedIn);
    setIsLoading(false);
  }, []);

  return { user: null, isLoading, isAuthenticated };
}
