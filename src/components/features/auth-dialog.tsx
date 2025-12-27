'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import { signInWithGoogle, signUpWithEmail, signInWithEmail } from '@/firebase/auth/mutations';
import { useToast } from '@/hooks/use-toast';
import { FirebaseError } from 'firebase/app';
import { Dispatch, SetStateAction } from 'react';
import { useAuth, useFirestore } from '@/firebase';

const GoogleIcon = () => (
    <svg className="mr-2 h-4 w-4" viewBox="0 0 48 48">
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
      />
      <path
        fill="#FF3D00"
        d="M6.306 14.691c-1.56 3.42-1.56 7.19_4 0l-5.657-5.657C-.052 14.657 0 20 0 24s.052 9.343 1.241 13.789l5.657-5.657c-1.56-3.42-1.56-7.19 0-10.43z"
      />
      <path
        fill="#4CAF50"
        d="M24 48c5.166 0 9.86-1.977 13.409-5.192l-5.657-5.657c-1.56 1.18-3.572 1.849-5.752 1.849-4.418 0-8.1-2.826-9.467-6.657l-5.657 5.657C8.283 41.69 15.548 48 24 48z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H24v8h11.303c-.792 2.237-2.231 4.16-4.087 5.571l5.657 5.657C42.223 35.313 44 30.039 44 24c0-1.341-.138-2.65-.389-3.917z"
      />
    </svg>
  );

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: 'login' | 'signup';
  onModeChange: Dispatch<SetStateAction<'login' | 'signup'>>;
}

const signUpSchema = z.object({
  name: z.string().min(2, { message: 'El nombre debe tener al menos 2 caracteres.' }),
  email: z.string().email({ message: 'Por favor, introduce un email válido.' }),
  password: z.string().min(6, { message: 'La contraseña debe tener al menos 6 caracteres.' }),
});

const loginSchema = z.object({
  email: z.string().email({ message: 'Por favor, introduce un email válido.' }),
  password: z.string().min(6, { message: 'La contraseña debe tener al menos 6 caracteres.' }),
});

export function AuthDialog({ open, onOpenChange, mode, onModeChange }: AuthDialogProps) {
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();

  const handleAuthError = (error: unknown) => {
    let title = 'Error de autenticación';
    let description = 'Ha ocurrido un error inesperado. Por favor, intenta de nuevo.';
    if (error instanceof FirebaseError) {
      switch (error.code) {
        case 'auth/email-already-in-use':
          title = 'Email en uso';
          description = 'Esta dirección de email ya está registrada. Intenta iniciar sesión.';
          break;
        case 'auth/wrong-password':
          title = 'Contraseña incorrecta';
          description = 'La contraseña no es correcta. Inténtalo de nuevo.';
          break;
        case 'auth/user-not-found':
          title = 'Usuario no encontrado';
          description = 'No se encontró ninguna cuenta con este email. ¿Quieres registrarte?';
          break;
        case 'auth/invalid-credential':
            title = 'Credenciales inválidas';
            description = 'El email o la contraseña no son correctos. Por favor, verifica tus datos.';
            break;
        default:
          description = error.message;
          break;
      }
    }
    toast({ variant: 'destructive', title, description });
  };
  
  const handleGoogleSignIn = async () => {
    if (!auth || !firestore) return;
    try {
      await signInWithGoogle(auth, firestore);
      onOpenChange(false);
      toast({ title: '¡Bienvenido!', description: 'Has iniciado sesión con Google.' });
    } catch (error) {
      handleAuthError(error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline">
            {mode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}
          </DialogTitle>
          <DialogDescription>
            {mode === 'login'
              ? 'Bienvenido de nuevo. Accede a tu cuenta.'
              : 'Únete a Group Dreaming 1.0 para empezar a invertir.'}
          </DialogDescription>
        </DialogHeader>

        <Tabs value={mode} onValueChange={(value) => onModeChange(value as 'login' | 'signup')} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Iniciar Sesión</TabsTrigger>
            <TabsTrigger value="signup">Registrarse</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <AuthForm type="login" onAuthSuccess={() => onOpenChange(false)} onError={handleAuthError} />
          </TabsContent>
          <TabsContent value="signup">
            <AuthForm type="signup" onAuthSuccess={() => onOpenChange(false)} onError={handleAuthError} />
          </TabsContent>
        </Tabs>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <Separator />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">O continuar con</span>
          </div>
        </div>

        <Button variant="outline" onClick={handleGoogleSignIn}>
          <GoogleIcon /> Google
        </Button>
      </DialogContent>
    </Dialog>
  );
}

interface AuthFormProps {
  type: 'login' | 'signup';
  onAuthSuccess: () => void;
  onError: (error: unknown) => void;
}

function AuthForm({ type, onAuthSuccess, onError }: AuthFormProps) {
  const { toast } = useToast();
  const auth = useAuth();
  const firestore = useFirestore();

  const schema = type === 'login' ? loginSchema : signUpSchema;
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: '',
      password: '',
      ...(type === 'signup' && { name: '' }),
    },
  });

  const onSubmit = async (values: z.infer<typeof schema>) => {
    if (!auth || !firestore) return;
    try {
      if (type === 'signup') {
        const { name, email, password } = values as z.infer<typeof signUpSchema>;
        await signUpWithEmail(auth, firestore, email, password, name);
        toast({ title: '¡Cuenta creada!', description: 'Te has registrado correctamente.' });
      } else {
        const { email, password } = values;
        await signInWithEmail(auth, email, password);
        toast({ title: '¡Bienvenido de nuevo!', description: 'Has iniciado sesión.' });
      }
      onAuthSuccess();
    } catch (error) {
      onError(error);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
        {type === 'signup' && (
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre</FormLabel>
                <FormControl>
                  <Input placeholder="Juan Perez" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="tu@email.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contraseña</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting
            ? 'Procesando...'
            : type === 'login'
            ? 'Iniciar Sesión'
            : 'Crear Cuenta'}
        </Button>
      </form>
    </Form>
  );
}
