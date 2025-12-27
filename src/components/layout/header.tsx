
'use client';

import React, { useContext } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { DreamingIcon } from './app-sidebar';
import { AuthContext } from '@/app/layout';
import { SidebarTrigger } from '../ui/sidebar';
import { UserCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';

export default function Header() {
  const { isAuthenticated, logout } = useContext(AuthContext);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-2">
        {isAuthenticated && <SidebarTrigger className="md:hidden" />}
        <Link href={isAuthenticated ? '/mis-grupos' : '/sobre-nosotros'} className="flex items-center gap-2">
          <DreamingIcon className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-headline font-bold text-foreground">
            Group Dreaming 1.0
          </h1>
        </Link>
      </div>

      {isAuthenticated ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <UserCircle className="h-6 w-6" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Mi Perfil</DropdownMenuItem>
            <DropdownMenuItem onClick={logout}>Cerrar Sesión</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <nav className="flex items-center gap-2">
          <Button variant="ghost" asChild className="hidden md:inline-flex">
            <Link href="/grupos">Grupos</Link>
          </Button>
          <Button variant="ghost" asChild className="hidden md:inline-flex">
            <Link href="/subastas">Subastas</Link>
          </Button>
          <Button variant="ghost" asChild className="hidden md:inline-flex">
            <Link href="/reglas">Reglas</Link>
          </Button>
          <Button asChild>
            <Link href="/sobre-nosotros">Acceder</Link>
          </Button>
        </nav>
      )}
    </header>
  );
}
