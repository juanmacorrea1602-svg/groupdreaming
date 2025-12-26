'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { DreamingIcon } from './app-sidebar';

export default function Header() {
  // This is a placeholder for auth state. In a real app, you'd use a hook.
  const isAuthenticated = false;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <Link href="/sobre-nosotros" className="flex items-center gap-2">
        <DreamingIcon className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-headline font-bold text-foreground">
          Group Dreaming 1.0
        </h1>
      </Link>
      
      <nav className="hidden md:flex items-center gap-4">
         <Button variant="ghost" asChild>
          <Link href="/grupos">Grupos</Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link href="/subastas">Subastas</Link>
        </Button>
         <Button variant="ghost" asChild>
          <Link href="/reglas">Reglas</Link>
        </Button>
      </nav>

      <div className="flex items-center gap-2">
        {isAuthenticated ? (
           <>
            {/* Placeholder for authenticated user */}
          </>
        ) : (
          <>
            <Button variant="ghost">Iniciar Sesión</Button>
            <Button>Registrarse</Button>
          </>
        )}
      </div>
    </header>
  );
}

// Simple separator for now
const Separator = ({ orientation = 'horizontal', className }: { orientation?: 'horizontal' | 'vertical', className?: string }) => (
  <div className={`bg-border ${orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px'} ${className}`} />
);
