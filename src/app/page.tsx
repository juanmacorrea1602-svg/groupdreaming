'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useUser } from '@/firebase/auth/use-user';
import { useEffect } from 'react';

export default function Home() {
  const { isAuthenticated, isAuthInitialized } = useUser();
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthInitialized) {
      // Wait until authentication state is initialized
      return;
    }

    const newGroupId = searchParams.get('newGroupId');
    if (newGroupId) {
      router.replace(`/grupos/${newGroupId}`);
    } else if (isAuthenticated) {
      router.replace('/mis-grupos');
    } else {
      router.replace('/sobre-nosotros');
    }
  }, [isAuthenticated, isAuthInitialized, searchParams, router]);

  // Render a loading state or nothing while redirecting
  return null;
}
