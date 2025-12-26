'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Home, Users, BarChart, Handshake, UserCircle, LogOut, Rocket } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const SinergiaIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-8 w-8 text-primary"
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    <path d="M12 2v15.77" />
  </svg>
);

const menuItems = [
  { href: '/', label: 'Mis Grupos', icon: Home },
  { href: '/grupos', label: 'Grupos', icon: Users },
  { href: '/subastas', label: 'Subastas', icon: BarChart },
  { href: '/reglas', label: 'Reglas', icon: Handshake },
  { href: '/sobre-nosotros', label: 'Sobre Nosotros', icon: Rocket },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="border-r hidden md:flex md:flex-col">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <SinergiaIcon />
          <h1 className="text-xl font-headline font-bold text-foreground group-data-[collapsible=icon]:hidden">
            Sinergia Capital
          </h1>
        </div>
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
              <Link href="#" passHref>
                <SidebarMenuButton>
                  <LogOut />
                  <span>Cerrar Sesión</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
