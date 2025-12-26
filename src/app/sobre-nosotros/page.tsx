'use client';

import { benefits, features, testimonials } from '@/lib/copy';
import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function SobreNosotrosPage() {
  return (
    <div className="container mx-auto px-0 space-y-24">
      {/* Hero Section */}
      <section className="text-center">
        <PageHeader
          title="No financiamos un objeto, financiamos tu capacidad de decidir."
          description="Group Dreaming 1.0 es el puente entre tu situación actual y tu meta, sin intermediarios que te digan cómo gastar tu capital. Aquí, el poder está en tus manos."
        />
        <div className="relative aspect-[3/1] max-w-5xl mx-auto rounded-xl overflow-hidden mt-8 shadow-2xl">
           <Image 
            src="https://picsum.photos/seed/freedom/1200/400"
            alt="Persona alcanzando una meta"
            fill
            className="object-cover"
            data-ai-hint="freedom achievement"
           />
        </div>
      </section>

      {/* Axiom Section */}
      <section className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-headline font-bold text-foreground">El Axioma: Capital como Libertad de Acción</h2>
        <p className="mt-4 text-lg text-muted-foreground">
          En los sistemas tradicionales, tu dinero está atado a un activo. En Group Dreaming 1.0, la lógica es diferente: el capital que obtienes es el combustible para tus decisiones, no el fin del camino.
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {/* Columna Crédito Bancario */}
            <Card className="flex flex-col">
                <CardHeader>
                    <CardTitle className="font-headline text-xl">Crédito Bancario</CardTitle>
                    <CardDescription>Financiamiento con condiciones</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-3">
                    <div className="flex items-start gap-3">
                        <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                        <div><strong className="block">Propósito Atado:</strong> El crédito define el bien a comprar (auto, casa).</div>
                    </div>
                    <div className="flex items-start gap-3">
                        <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                        <div><strong className="block">Intereses Altos:</strong> Pagas un costo financiero elevado por el capital.</div>
                    </div>
                    <div className="flex items-start gap-3">
                        <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                        <div><strong className="block">Auditoría de Gasto:</strong> El banco audita y controla el uso de los fondos.</div>
                    </div>
                    <div className="flex items-start gap-3">
                        <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                        <div><strong className="block">Garantía Real:</strong> Tu activo (la casa, el auto) es la garantía directa.</div>
                    </div>
                </CardContent>
            </Card>

            {/* Columna Plan de Ahorro */}
            <Card className="flex flex-col">
                <CardHeader>
                    <CardTitle className="font-headline text-xl">Plan de Ahorro Tradicional</CardTitle>
                    <CardDescription>Ahorro para un bien específico</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-3">
                     <div className="flex items-start gap-3">
                        <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                        <div><strong className="block">Foco en el Activo:</strong> El objetivo final es la entrega de un producto concreto.</div>
                    </div>
                    <div className="flex items-start gap-3">
                        <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                        <div><strong className="block">Sin Flexibilidad:</strong> No puedes usar el valor del plan para otros fines.</div>
                    </div>
                    <div className="flex items-start gap-3">
                        <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                        <div><strong className="block">Costos Administrativos:</strong> Aunque no hay interés, existen gastos de gestión.</div>
                    </div>
                    <div className="flex items-start gap-3">
                        <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                        <div><strong className="block">Dependencia del Fabricante:</strong> El valor de la cuota y el bien pueden cambiar.</div>
                    </div>
                </CardContent>
            </Card>

            {/* Columna Group Dreaming 1.0 */}
             <Card className="border-2 border-primary shadow-2xl relative flex flex-col">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold text-primary-foreground bg-primary">
                        TU MEJOR OPCIÓN
                    </span>
                </div>
                <CardHeader>
                    <CardTitle className="font-headline text-xl">Group Dreaming 1.0</CardTitle>
                    <CardDescription>Capital como libertad</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-3">
                    <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                        <div><strong className="block">Propósito Libre:</strong> Tú defines tu sueño (meta de capital), sin ataduras.</div>
                    </div>
                    <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                        <div><strong className="block">Tasa 0% Real:</strong> Sin intereses, gastos de sellado ni derecho de adjudicación. Tu cuota se compone de alícuota y gastos administrativos transparentes.</div>
                    </div>
                     <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                        <div><strong className="block">Libre Disponibilidad:</strong> Recibes el capital y lo usas como y cuando quieras.</div>
                    </div>
                    <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                        <div><strong className="block">Garantía Personal:</strong> Tu respaldo es personal, no un activo específico.</div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </section>

      {/* Benefits Section */}
      <section>
        <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-headline font-bold text-foreground">Tu Ventaja Competitiva</h2>
            <p className="mt-4 text-lg text-muted-foreground">
                Lo que nos diferencia no es solo una característica, es una filosofía.
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="text-center">
              <CardHeader className="items-center">
                <div className="p-3 bg-primary/10 rounded-full mb-2">
                    <benefit.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Dreamer Cycle Section */}
       <section className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-headline font-bold text-foreground">El Ciclo del Dreamer</h2>
             <p className="mt-4 text-lg text-muted-foreground">Un modelo colaborativo donde cada paso te acerca a tu meta y ayuda a otros a alcanzar la suya.</p>
        </div>
        <div className="relative">
            {/* Desktop View */}
            <div className="hidden md:grid grid-cols-5 gap-8 text-center">
                {['Definición', 'Sincronía', 'Construcción', 'Realización', 'Retribución'].map((step, index) => (
                    <div key={index} className="flex flex-col items-center">
                        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground font-bold text-2xl mb-4">{index + 1}</div>
                        <h3 className="font-semibold">{step}</h3>
                    </div>
                ))}
            </div>
             {/* Mobile View */}
             <div className="md:hidden space-y-8">
                 {['Definición', 'Sincronía', 'Construcción', 'Realización', 'Retribución'].map((step, index) => (
                    <div key={index} className="flex items-center gap-4">
                        <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground font-bold text-xl shrink-0">{index + 1}</div>
                        <h3 className="font-semibold text-lg">{step}</h3>
                    </div>
                ))}
             </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-headline font-bold text-foreground">Historias de Éxito</h2>
          <p className="mt-4 text-lg text-muted-foreground">Personas reales, sueños cumplidos.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="flex flex-col">
              <CardContent className="pt-6 flex-grow">
                <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
              </CardContent>
              <CardHeader className="flex-row items-center gap-4">
                <Avatar>
                  <AvatarImage src={testimonial.avatarUrl} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-base">{testimonial.name}</CardTitle>
                  <CardDescription>{testimonial.project}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center bg-muted rounded-lg p-12">
        <h2 className="text-3xl font-headline font-bold text-foreground">¿Estás listo para construir tu futuro?</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">Únete a una comunidad de soñadores que, como tú, están convirtiendo sus metas en realidad. Explora los grupos y encuentra el capital para tu próximo gran paso.</p>
        <Button size="lg" className="mt-8" asChild>
            <Link href="/grupos">Explorar Grupos</Link>
        </Button>
      </section>
    </div>
  );
}
