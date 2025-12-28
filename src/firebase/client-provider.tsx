
'use client';

import React, { useState, useEffect } from 'react';
import type { FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';
import { initializeFirebase, FirebaseProvider } from '@/firebase';

interface FirebaseClientProviderProps {
  children: React.ReactNode;
}

// This provider ensures that Firebase is initialized only once on the client-side.
export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {
  const [firebase, setFirebase] = useState<{
    app: FirebaseApp;
    auth: Auth;
    firestore: Firestore;
  } | null>(null);

  useEffect(() => {
    // Initialize Firebase and store the instances in state
    const instances = initializeFirebase();
    setFirebase(instances);
  }, []);

  if (!firebase) {
    // Render a loading state or nothing while Firebase is initializing
    return (
       <html lang="es">
        <body className="font-body antialiased bg-background">
          <div className="flex min-h-screen w-full items-center justify-center">
            {/* You can add a loading spinner here */}
          </div>
        </body>
       </html>
    );
  }

  return (
    <FirebaseProvider
      app={firebase.app}
      auth={firebase.auth}
      firestore={firebase.firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
