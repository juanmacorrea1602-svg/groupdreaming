
'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';
import './globals.css';
import AppSidebar from '@/components/layout/app-sidebar';
import Header from '@/components/layout/header';
import { Toaster } from '@/components/ui/toaster';
import { SidebarProvider } from '@/components/ui/sidebar';
import { useUser } from '@/hooks/use-user';


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isAuthenticated } = useUser();
  const pathname = usePathname();
  
  const publicPages = ['/login', '/acceso-beta', '/contrato-de-adhesion', '/politica-de-privacidad', '/reglas', '/marco-legal', '/sobre-nosotros'];
  const isPublicPage = publicPages.some(page => pathname.startsWith(page));

  const showSidebar = isAuthenticated && !isPublicPage;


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
          <SidebarProvider>
            <div className="flex min-h-screen">
              {showSidebar && <AppSidebar />}
              <div className="flex-1 flex flex-col w-full">
                <Header />
                <main className="flex-1 p-4 md:p-8">
                  {children}
                </main>
              </div>
            </div>
            <Toaster />
          </SidebarProvider>
      </body>
    </html>
  );
}
