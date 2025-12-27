
'use client';

import { useToast } from '@/hooks/use-toast';
import { signOutUser } from '@/firebase/auth/mutations';
import { useRouter } from 'next/navigation';

export function useLogout() {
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

  return { handleLogout };
}
