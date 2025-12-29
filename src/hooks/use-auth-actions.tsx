
'use client';

import { useToast } from '@/hooks/use-toast';
import { signOut } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export function useLogout() {
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await signOut();
      router.push('/login');
      router.refresh(); // Forces a refresh to update layout and state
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
