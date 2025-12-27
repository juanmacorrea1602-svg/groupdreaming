'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '../ui/checkbox';
import Link from 'next/link';

const personalInfoSchema = z.object({
  fullName: z.string().min(3, 'El nombre es requerido'),
  email: z.string().email('Email inválido'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  dni: z.string().min(7, 'DNI inválido'),
  cuit: z.string().min(11, 'CUIT/CUIL inválido'),
  birthDate: z.string().min(1, 'La fecha de nacimiento es requerida'),
  maritalStatus: z.string().min(1, 'El estado civil es requerido'),
});

const contactInfoSchema = z.object({
  address: z.string().min(5, 'La dirección es requerida'),
  city: z.string().min(3, 'La ciudad es requerida'),
  postalCode: z.string().min(4, 'El código postal es requerido'),
  phone: z.string().min(8, 'El teléfono es requerido'),
});

const financialInfoSchema = z.object({
  income: z.string().min(1, 'Los ingresos son requeridos'),
  cbu: z.string().optional(),
  alias: z.string().optional(),
  healthDeclaration: z.boolean().refine((val) => val === true, {
    message: 'Debes aceptar la declaración de salud',
  }),
  fundsOrigin: z.boolean().refine((val) => val === true, {
    message: 'Debes declarar el origen de los fondos',
  }),
  beneficiaryName: z.string().min(3, 'El nombre del beneficiario es requerido'),
  beneficiaryDni: z.string().min(7, 'El DNI del beneficiario es inválido'),
  beneficiaryPhone: z.string().min(8, 'El teléfono del beneficiario es requerido'),
  beneficiaryAddress: z.string().min(5, 'La dirección del beneficiario es requerida'),
  terms: z.boolean().refine((val) => val === true, {
    message: 'Debes aceptar los términos y condiciones',
  }),
});

const formSchema = personalInfoSchema.merge(contactInfoSchema).merge(financialInfoSchema);

type RegisterFormValues = z.infer<typeof formSchema>;

interface RegisterFormProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function RegisterForm({ open, onOpenChange }: RegisterFormProps) {
  const [step, setStep] = useState(1);
  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      dni: '',
      cuit: '',
      birthDate: '',
      maritalStatus: '',
      address: '',
      city: '',
      postalCode: '',
      phone: '',
      income: '',
      cbu: '',
      alias: '',
      healthDeclaration: false,
      fundsOrigin: false,
      beneficiaryName: '',
      beneficiaryDni: '',
      beneficiaryPhone: '',
      beneficiaryAddress: '',
      terms: false,
    },
  });

  const nextStep = async () => {
    let fieldsToValidate: (keyof RegisterFormValues)[] = [];
    if (step === 1) {
      fieldsToValidate = ['fullName', 'email', 'password', 'dni', 'cuit', 'birthDate', 'maritalStatus'];
    } else if (step === 2) {
      fieldsToValidate = ['address', 'city', 'postalCode', 'phone'];
    }
    
    const isValid = await form.trigger(fieldsToValidate);
    if (isValid) {
      setStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  const onSubmit = (data: RegisterFormValues) => {
    console.log(data);
    onOpenChange(false);
  };
  
  const progressValue = (step / 3) * 100;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Crear una cuenta</DialogTitle>
          <DialogDescription>
            Completa los siguientes pasos para unirte a Group Dreaming 1.0.
          </DialogDescription>
        </DialogHeader>
        <Progress value={progressValue} className="w-full" />
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Paso 1: Información Personal</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="fullName" render={({ field }) => ( <FormItem> <FormLabel>Nombre y Apellido</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="email" render={({ field }) => ( <FormItem> <FormLabel>Correo Electrónico</FormLabel> <FormControl> <Input type="email" {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="password" render={({ field }) => ( <FormItem> <FormLabel>Contraseña</FormLabel> <FormControl> <Input type="password" {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="dni" render={({ field }) => ( <FormItem> <FormLabel>DNI</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="cuit" render={({ field }) => ( <FormItem> <FormLabel>CUIT/CUIL</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="birthDate" render={({ field }) => ( <FormItem> <FormLabel>Fecha de Nacimiento</FormLabel> <FormControl> <Input type="date" {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="maritalStatus" render={({ field }) => ( <FormItem> <FormLabel>Estado Civil</FormLabel> <Select onValueChange={field.onChange} defaultValue={field.value}> <FormControl> <SelectTrigger> <SelectValue placeholder="Seleccionar..." /> </SelectTrigger> </FormControl> <SelectContent> <SelectItem value="soltero">Soltero/a</SelectItem> <SelectItem value="casado">Casado/a</SelectItem> <SelectItem value="divorciado">Divorciado/a</SelectItem> <SelectItem value="viudo">Viudo/a</SelectItem> </SelectContent> </Select> <FormMessage /> </FormItem> )} />
                </div>
              </div>
            )}
            {step === 2 && (
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Paso 2: Información de Contacto</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="address" render={({ field }) => ( <FormItem> <FormLabel>Dirección</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="city" render={({ field }) => ( <FormItem> <FormLabel>Ciudad</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="postalCode" render={({ field }) => ( <FormItem> <FormLabel>Código Postal</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="phone" render={({ field }) => ( <FormItem> <FormLabel>Teléfono</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                </div>
              </div>
            )}
            {step === 3 && (
              <div className="space-y-6">
                <h3 className="font-semibold text-lg">Paso 3: Información Financiera y Legal</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="income" render={({ field }) => ( <FormItem> <FormLabel>Ingresos Mensuales (Declaración Jurada)</FormLabel> <FormControl> <Input type="number" {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="cbu" render={({ field }) => ( <FormItem> <FormLabel>CBU (Opcional)</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="alias" render={({ field }) => ( <FormItem> <FormLabel>Alias (Opcional)</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                </div>
                <div>
                  <h4 className="font-medium text-base mb-2">Beneficiario del Seguro de Vida</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border rounded-md">
                     <FormField control={form.control} name="beneficiaryName" render={({ field }) => ( <FormItem> <FormLabel>Nombre y Apellido</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                     <FormField control={form.control} name="beneficiaryDni" render={({ field }) => ( <FormItem> <FormLabel>DNI</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                     <FormField control={form.control} name="beneficiaryPhone" render={({ field }) => ( <FormItem> <FormLabel>Teléfono</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                     <FormField control={form.control} name="beneficiaryAddress" render={({ field }) => ( <FormItem> <FormLabel>Dirección</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                  </div>
                </div>

                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="healthDeclaration"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            Declaro gozar de buena salud.
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="fundsOrigin"
                    render={({ field }) => (
                       <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            Declaro que el origen de los fondos es lícito.
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="terms"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                           <FormLabel>He leído y acepto el <Link href="/contrato-de-adhesion" target="_blank" className="text-primary hover:underline">Contrato de Adhesión</Link> y la <Link href="/politica-de-privacidad" target="_blank" className="text-primary hover:underline">Política de Privacidad</Link>.</FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            )}

            <DialogFooter className="pt-4">
              {step > 1 && (
                <Button type="button" variant="outline" onClick={prevStep}>
                  Anterior
                </Button>
              )}
              {step < 3 ? (
                <Button type="button" onClick={nextStep}>
                  Siguiente
                </Button>
              ) : (
                <Button type="submit">Finalizar Registro</Button>
              )}
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
