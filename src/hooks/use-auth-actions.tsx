
'use client';

import { useToast } from '@/hooks/use-toast';
import { signOut } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export function useLogout() {
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      signOut();
      router.push('/login');
      // We need to refresh the page for the layout to update based on the new auth state
      window.location.href = '/login';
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

  return { handleLogout };
}
