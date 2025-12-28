
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { DreamingIcon } from './app-sidebar';
import { useUser } from '@/hooks/use-user';
import { SidebarTrigger } from '../ui/sidebar';
import { UserCircle, LogOut } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '../ui/dropdown-menu';
import { useLogout } from '@/hooks/use-auth-actions';

export default function Header() {
  const { isAuthenticated } = useUser();
  const { handleLogout } = useLogout();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-2">
        {isAuthenticated && <SidebarTrigger className="md:hidden" />}
        <Link href={isAuthenticated ? '/mis-grupos' : '/login'} className="flex items-center gap-2">
          <DreamingIcon className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-headline font-bold text-foreground">
            Group Dreaming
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
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Cerrar Sesión</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <nav className="flex items-center gap-1">
          <Button variant="ghost" asChild className="hidden md:inline-flex">
            <Link href="/grupos">Grupos</Link>
          </Button>
          <Button variant="ghost" asChild className="hidden md:inline-flex">
            <Link href="/subastas">Subastas</Link>
          </Button>
          <Button variant="ghost" asChild className="hidden md:inline-flex">
            <Link href="/reglas">Reglas</Link>
          </Button>
           <Button variant="ghost" asChild className="hidden md:inline-flex">
            <Link href="/sobre-nosotros">Sobre Nosotros</Link>
          </Button>
          <Button asChild>
            <Link href="/login">Acceder</Link>
          </Button>
        </nav>
      )}
    </header>
  );
}
