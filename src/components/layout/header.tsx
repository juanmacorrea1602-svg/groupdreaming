'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { DreamingIcon } from './app-sidebar';
import { useUser } from '@/firebase/auth/use-user';
import { AuthDialog } from '../features/auth-dialog';
import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { signOut } from 'firebase/auth';
import { useAuth } from '@/firebase/provider';
import { LogOut, UserCircle } from 'lucide-react';

export default function Header() {
  const { user, isLoading, isAuthenticated } = useUser();
  const auth = useAuth();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<'login' | 'signup'>('login');

  const handleSignOut = async () => {
    if (auth) {
      await signOut(auth);
    }
  };

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('');
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <Link
        href={isAuthenticated ? '/mis-grupos' : '/sobre-nosotros'}
        className="flex items-center gap-2"
      >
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
        {isLoading ? null : isAuthenticated && user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={user.photoURL || undefined} alt={user.displayName || 'Avatar'} />
                  <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user.displayName}</p>
                  <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <UserCircle className="mr-2 h-4 w-4" />
                <span>Mi Perfil</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleSignOut}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Cerrar Sesión</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <>
            <Button
              variant="ghost"
              onClick={() => {
                setDialogMode('login');
                setDialogOpen(true);
              }}
            >
              Iniciar Sesión
            </Button>
            <Button
              onClick={() => {
                setDialogMode('signup');
                setDialogOpen(true);
              }}
            >
              Registrarse
            </Button>
          </>
        )}
      </div>
      <AuthDialog open={dialogOpen} onOpenChange={setDialogOpen} mode={dialogMode} onModeChange={setDialogMode} />
    </header>
  );
}
