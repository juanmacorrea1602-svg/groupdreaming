'use client';

import { redirect, useSearchParams } from 'next/navigation';
import { useUser } from '@/firebase/auth/use-user';
import { useEffect } from 'react';

export default function Home() {
  const { isAuthenticated, isAuthInitialized } = useUser();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!isAuthInitialized) {
      // Wait until authentication state is initialized
      return;
    }

    const newGroupId = searchParams.get('newGroupId');
    if (newGroupId) {
      redirect(`/grupos/${newGroupId}`);
    } else if (isAuthenticated) {
      redirect('/mis-grupos');
    } else {
      redirect('/sobre-nosotros');
    }
  }, [isAuthenticated, isAuthInitialized, searchParams]);

  // Render a loading state or nothing while redirecting
  return null;
}
