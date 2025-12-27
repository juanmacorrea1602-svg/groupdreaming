
'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Home, Users, BarChart, Handshake, UserCircle, LogOut, Rocket, LucideProps, Wallet, Briefcase, Gavel } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { signOutUser } from '@/firebase/auth/mutations';


export const DreamingIcon = (props: LucideProps) => (
  <svg 
    {...props}
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M17.5 19H9.5C7 19 5 17 5 14.5C5 12 7 10 9.5 10H14.5C17 10 19 12 19 14.5C19 17 17 19 14.5 19.5" />
    <path d="M12 2L12 5" />
    <path d="M19.07 4.93L17 7" />
    <path d="M4.93 4.93L7 7" />
  </svg>
);


const menuItems = [
  { href: '/mis-grupos', label: 'Mis Grupos', icon: Home },
  { href: '/wallet', label: 'Mi Wallet', icon: Wallet },
  { href: '/grupos', label: 'Explorar Grupos', icon: Users },
  { href: '/subastas', label: 'Subastas', icon: BarChart },
];

const bottomMenuItems = [
    { href: '/reglas', label: 'Reglas', icon: Handshake },
    { href: '/modelo-de-negocio', label: 'Modelo de Negocio', icon: Briefcase },
    { href: '/marco-legal', label: 'Marco Legal', icon: Gavel },
    { href: '/sobre-nosotros', label: 'Sobre Nosotros', icon: Rocket },
]

export default function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await signOutUser();
      router.push('/sobre-nosotros');
      router.refresh();
      toast({
        title: 'Has cerrado sesión',
        description: 'Vuelve pronto.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo cerrar la sesión. Inténtalo de nuevo.',
      });
    }
  };

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/mis-grupos" className="flex items-center gap-2">
          <DreamingIcon className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-headline font-bold text-foreground group-data-[collapsible=icon]:hidden">
            Group Dreaming
          </h1>
        </Link>
      </SidebarHeader>
      <SidebarContent className="flex-1 p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  isActive={pathname.startsWith(item.href)}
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
          {bottomMenuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  isActive={pathname.startsWith(item.href)}
                  tooltip={{ children: item.label }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
           <SidebarMenuItem>
              <Link href="#" passHref>
                <SidebarMenuButton>
                  <UserCircle />
                  <span>Mi Perfil</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton onClick={handleLogout}>
                  <LogOut />
                  <span>Cerrar Sesión</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
