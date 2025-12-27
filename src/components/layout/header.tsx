'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { DreamingIcon } from './app-sidebar';
import { RegisterForm } from '../features/register-form';
import { useState } from 'react';

export default function Header() {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <Link href={'/mis-grupos'} className="flex items-center gap-2">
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
        <RegisterForm open={isRegisterOpen} onOpenChange={setIsRegisterOpen} />
        <Button onClick={() => setIsRegisterOpen(true)}>Registrarse</Button>
      </div>
    </header>
  );
}
