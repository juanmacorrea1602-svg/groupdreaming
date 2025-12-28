
'use client';

import * as React from 'react';
import './globals.css';
import AppSidebar from '@/components/layout/app-sidebar';
import Header from '@/components/layout/header';
import { Toaster } from '@/components/ui/toaster';
import { SidebarProvider } from '@/components/ui/sidebar';
import { useUser } from '@/firebase';
import { FirebaseClientProvider } from '@/firebase';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isAuthenticated, isLoading } = useUser();
  
  if (isLoading) {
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
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <title>Group Dreaming</title>
      </head>
      <body className="font-body antialiased bg-background">
        <FirebaseClientProvider>
          <SidebarProvider>
            <div className="flex min-h-screen">
              {isAuthenticated && <AppSidebar />}
              <div className="flex-1 flex flex-col w-full">
                <Header />
                <main className="flex-1 p-8">
                  {children}
                </main>
              </div>
            </div>
            <Toaster />
          </SidebarProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
