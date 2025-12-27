'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // For now, always redirect to the user's groups page.
    router.replace('/mis-grupos');
  }, [router]);

  // Render a loading state or nothing while redirecting
  return null;
}
