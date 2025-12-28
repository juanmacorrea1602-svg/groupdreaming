
'use client';

import React, { useEffect, useState } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';

// This component is responsible for listening to Firestore permission errors
// and throwing them to be caught by Next.js's error overlay in development.
export function FirebaseErrorListener() {
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const handleError = (e: Error) => {
      setError(e);
    };

    errorEmitter.on('permission-error', handleError);

    return () => {
      errorEmitter.off('permission-error', handleError);
    };
  }, []);

  if (error) {
    // Throwing the error here will cause it to be caught by the Next.js error boundary.
    // This is useful for development to see the error overlay.
    throw error;
  }

  return null;
}
