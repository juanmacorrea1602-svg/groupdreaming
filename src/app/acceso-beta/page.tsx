
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { validateBetaCode, grantBetaAccess } from '@/lib/beta-access';
import { DreamingIcon } from '@/components/layout/app-sidebar';

export default function AccesoBetaPage() {
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (validateBetaCode(code)) {
      grantBetaAccess();
      toast({
        title: '¡Acceso Concedido!',
        description: 'Bienvenido a la beta de Group Dreaming.',
      });
      // Redirect to the main page, which will then redirect to login or dashboard
      router.push('/');
    } else {
      toast({
        variant: 'destructive',
        title: 'Código Inválido',
        description: 'El código de acceso no es correcto. Por favor, inténtalo de nuevo.',
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
      <div className="flex items-center gap-3 mb-8">
        <DreamingIcon className="h-10 w-10 text-primary" />
        <h1 className="text-3xl font-headline font-bold text-foreground">
          Group Dreaming
        </h1>
      </div>
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Acceso a la Beta Privada</CardTitle>
          <CardDescription>
            Introduce tu código de invitación para continuar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="beta-code">Código de Invitación</Label>
              <Input
                id="beta-code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Ej: DREAMER01"
                required
                autoFocus
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Verificando...' : 'Entrar'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
