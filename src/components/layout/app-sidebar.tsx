'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Home, Users, BarChart, Handshake, UserCircle, LogOut, Rocket, LucideProps, Wallet } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser } from '@/firebase/auth/use-user';
import { signOut } from 'firebase/auth';
import { useAuth } from '@/firebase/provider';
import { Button } from '../ui/button';

export const DreamingIcon = (props: LucideProps) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2a10 10 0 1 0 10 10" />
    <path d="M12 2a10 10 0 1 1 10 10" />
    <path d="m15.5 15.5-3 3-3-3" />
    <path d="m12.5 12.5-3 3-3-3" />
    <path d="m9.5 9.5-3 3-3-3" />
    <path d="m6.5 6.5-3 3-3-3" />
  </svg>
);


const menuItems = [
  { href: '/mis-grupos', label: 'Mis Grupos', icon: Home },
  { href: '/wallet', label: 'Mi Wallet', icon: Wallet },
  { href: '/grupos', label: 'Explorar Grupos', icon: Users },
  { href: '/subastas', label: 'Subastas', icon: BarChart },
  { href: '/reglas', label: 'Reglas', icon: Handshake },
  { href: '/sobre-nosotros', label: 'Sobre Nosotros', icon: Rocket },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { isAuthenticated } = useUser();
  const auth = useAuth();

  const handleSignOut = async () => {
    if (auth) {
      await signOut(auth);
    }
  };
  
  if (!isAuthenticated) {
    return null;
  }

  return (
    <Sidebar className="border-r hidden md:flex md:flex-col">
      <SidebarHeader className="p-4">
        <Link href="/mis-grupos" className="flex items-center gap-2">
          <DreamingIcon className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-headline font-bold text-foreground group-data-[collapsible=icon]:hidden">
            Group Dreaming 1.0
          </h1>
        </Link>
      </SidebarHeader>
      <SidebarContent className="flex-1 p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarContent className="p-2 mb-2">
        <SidebarMenu>
           <SidebarMenuItem>
              <Link href="#" passHref>
                <SidebarMenuButton>
                  <UserCircle />
                  <span>Mi Perfil</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton onClick={handleSignOut}>
                  <LogOut />
                  <span>Cerrar Sesión</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
