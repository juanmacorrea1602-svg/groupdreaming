
'use client';

import * as React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import './globals.css';
import AppSidebar from '@/components/layout/app-sidebar';
import Header from '@/components/layout/header';
import { Toaster } from '@/components/ui/toaster';
import { SidebarProvider } from '@/components/ui/sidebar';
import { useUser } from '@/hooks/use-user';
import { hasBetaAccess } from '@/lib/beta-access';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isAuthenticated } = useUser();
  const router = useRouter();
  const pathname = usePathname();
  const [isVerified, setIsVerified] = React.useState(false);

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const hasAccess = hasBetaAccess();
      if (!hasAccess && pathname !== '/acceso-beta') {
        router.replace('/acceso-beta');
      } else {
        setIsVerified(true);
      }
    }
  }, [pathname, router]);

  // If not verified, show a loading state or nothing to prevent content flashing
  if (!isVerified && pathname !== '/acceso-beta') {
    return (
       <html lang="es">
        <body>
          {/* You can add a loading spinner here */}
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
      </body>
    </html>
  );
}
