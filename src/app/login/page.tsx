
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LoginForm } from '@/components/features/login-form';
import { RegisterForm } from '@/components/features/register-form';

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center pt-10">
        <Card className="w-full max-w-md">
          <CardContent className="p-0">
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Iniciar Sesión</TabsTrigger>
                <TabsTrigger value="register">Crear Cuenta</TabsTrigger>
              </TabsList>
              <TabsContent value="login">
                <CardHeader>
                    <CardTitle>Bienvenido de nuevo</CardTitle>
                    <CardDescription>Ingresa a tu cuenta para ver tus grupos y progreso.</CardDescription>
                </CardHeader>
                <CardContent>
                    <LoginForm />
                </CardContent>
              </TabsContent>
              <TabsContent value="register">
                 <CardHeader>
                    <CardTitle>Crea tu cuenta</CardTitle>
                    <CardDescription>Completa el registro para empezar a cumplir tus metas.</CardDescription>
                </CardHeader>
                <CardContent>
                    <RegisterForm />
                </CardContent>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
    </div>
  );
}
