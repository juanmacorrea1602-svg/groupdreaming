
'use client';

import * as React from 'react';
import { useState, useEffect } from 'react';
import './globals.css';
import AppSidebar from '@/components/layout/app-sidebar';
import Header from '@/components/layout/header';
import { Toaster } from '@/components/ui/toaster';
import SupportChatbot from '@/components/features/support-chatbot';
import { SidebarProvider } from '@/components/ui/sidebar';

// This is a mock context. In a real app, you'd use React Context with a provider.
export const AuthContext = React.createContext<{
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
}>({
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // In a real app, you'd check a token here
    const loggedIn = localStorage.getItem('isAuthenticated') === 'true';
    setIsAuthenticated(loggedIn);
  }, []);


  const login = () => {
    localStorage.setItem('isAuthenticated', 'true');
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
    // Redirect to a public page on logout might be a good idea
    window.location.href = '/sobre-nosotros';
  };
  
  if (!isClient) {
    // Render a basic structure on the server to avoid hydration errors
    return (
      <html lang="es">
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
            rel="stylesheet"
          />
          <title>Group Dreaming 1.0</title>
        </head>
        <body className="font-body antialiased bg-background">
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
        <title>Group Dreaming 1.0</title>
      </head>
      <body className="font-body antialiased bg-background">
        <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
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
            <SupportChatbot />
            <Toaster />
          </SidebarProvider>
        </AuthContext.Provider>
      </body>
    </html>
  );
}
