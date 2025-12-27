
'use client';

import { benefits, features, testimonials } from '@/lib/copy';
import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CheckCircle, XCircle, Clock, Rabbit, Turtle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function SobreNosotrosPage() {
  return (
    <div className="container mx-auto px-0 space-y-24">
      {/* Hero Section */}
      <section className="text-center">
        <PageHeader
          title="No financiamos un objeto, financiamos tu capacidad de decidir."
          description="Group Dreaming es el puente entre tu situación actual y tu meta, sin intermediarios que te digan cómo gastar tu capital. Aquí, el poder está en tus manos."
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

      {/* Paradigm Shift Section */}
      <section className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-headline font-bold text-foreground">El Cambio de Paradigma: Capital como Libertad de Acción</h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Mientras los sistemas tradicionales atan tu dinero a un activo específico, nosotros te damos el control. Group Dreaming no financia objetos, sino que potencia tus decisiones.
        </p>
        <div className="mt-12">
            <Card>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="text-left w-1/4 font-headline text-lg">Crédito Bancario</TableHead>
                            <TableHead className="text-left w-1/4 font-headline text-lg">Plan de Ahorro</TableHead>
                            <TableHead className="text-left w-1/4 font-headline text-lg">Círculo Informal</TableHead>
                            <TableHead className="text-left w-1/4 font-headline text-lg text-primary border-primary/20 bg-primary/5">Group Dreaming</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow className="align-top">
                           <TableCell>
                                <div className="flex items-start gap-2 text-left">
                                    <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                                    <span><strong className="block">Propósito Atado:</strong> El banco define en qué puedes usar el dinero (ej. un auto específico). Tu poder de negociación es cero.</span>
                                </div>
                            </TableCell>
                             <TableCell>
                                <div className="flex items-start gap-2 text-left">
                                    <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                                    <span><strong className="block">Foco en el Activo:</strong> El objetivo es la entrega de un bien. No tienes control sobre el capital, solo esperas un producto.</span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-start gap-2 text-left">
                                    <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                                    <span><strong className="block">Sin Estructura:</strong> Basado en confianza, sin respaldo legal. Si alguien falla, el sistema colapsa y pierdes.</span>
                                </div>
                            </TableCell>
                             <TableCell className="border-l border-primary/20 bg-primary/5">
                                <div className="flex items-start gap-2 text-left">
                                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                                    <span><strong className="block">Agilidad y Liquidez:</strong> Recibes el dinero en tu wallet para usarlo al instante, ideal para aprovechar oportunidades de mercado.</span>
                                </div>
                            </TableCell>
                        </TableRow>
                         <TableRow className="align-top">
                           <TableCell>
                                <div className="flex items-start gap-2 text-left">
                                    <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                                    <span><strong className="block">Intereses Elevados:</strong> El costo financiero (CFT) incrementa exponencialmente el valor de tu meta. Pagas mucho más de lo que recibes.</span>
                                </div>
                            </TableCell>
                             <TableCell>
                                <div className="flex items-start gap-2 text-left">
                                    <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                                    <span><strong className="block">Costos Ocultos:</strong> Incluye gastos de sellado y un "derecho de adjudicación" que encarecen el plan y no son transparentes.</span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-start gap-2 text-left">
                                    <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                                    <span><strong className="block">Riesgo de Incumplimiento:</strong> La confianza es el único colateral. Si un miembro no cumple, no hay recurso y el grupo se resiente.</span>
                                </div>
                            </TableCell>
                             <TableCell className="border-l border-primary/20 bg-primary/5">
                                <div className="flex items-start gap-2 text-left">
                                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                                    <span><strong className="block">Tasa 0% Real:</strong> Sin intereses, sin gastos de sellado, y sin derecho de adjudicación.</span>
                                </div>
                            </TableCell>
                        </TableRow>
                         <TableRow className="align-top">
                           <TableCell>
                                <div className="flex items-start gap-2 text-left">
                                    <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                                    <span><strong className="block">Auditoría de Gasto:</strong> El banco controla y aprueba el uso de los fondos, restándote autonomía y poder de decisión.</span>
                                </div>
                            </TableCell>
                             <TableCell>
                                <div className="flex items-start gap-2 text-left">
                                    <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                                    <span><strong className="block">Sin Flexibilidad:</strong> No puedes usar el valor del plan para otros fines. Estás atado a un producto específico y sus condiciones.</span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-start gap-2 text-left">
                                    <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                                     <span><strong className="block">Capital Limitado:</strong> Generalmente para montos pequeños y metas a corto plazo, sin escalabilidad ni seguridad.</span>
                                </div>
                            </TableCell>
                             <TableCell className="border-l border-primary/20 bg-primary/5">
                                <div className="flex items-start gap-2 text-left">
                                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                                    <span><strong className="block">Libre Disponibilidad:</strong> Recibes el capital y lo usas como y cuando quieras, sin dar explicaciones. Tu proyecto, tus reglas.</span>
                                </div>
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </Card>
        </div>
      </section>

      {/* Time Horizon Section */}
      <section>
        <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-headline font-bold text-foreground">Un Sistema para Cada Horizonte de Tiempo</h2>
            <p className="mt-4 text-lg text-muted-foreground">
                Group Dreaming es una herramienta versátil que se adapta a tus metas, ya sean a corto, mediano o largo plazo.
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <Card>
                <CardHeader className="items-center">
                    <div className="p-3 bg-primary/10 rounded-full mb-2">
                        <Rabbit className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="font-headline">Corto Plazo: La Agilidad</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Si necesitas el capital con urgencia, puedes usar la <strong>licitación</strong> para adelantar cuotas y aumentar tus chances de ser adjudicado rápidamente. Dependes de que tu oferta sea la más alta.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="items-center">
                    <div className="p-3 bg-primary/10 rounded-full mb-2">
                        <Clock className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="font-headline">Mediano Plazo: La Constancia</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Participando en los <strong>sorteos</strong> mensuales, la constancia es tu aliada. Mientras esperas, tu ahorro en dólares se va acumulando y protegiendo. La adjudicación puede llegar en cualquier momento.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="items-center">
                    <div className="p-3 bg-primary/10 rounded-full mb-2">
                        <Turtle className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="font-headline">Largo Plazo: La Paciencia</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Si tu meta no es inmediata, el sistema funciona como un ahorro disciplinado y seguro. La adjudicación puede tardar, pero está garantizada. La paciencia es una virtud que aquí tiene su recompensa.</p>
                </CardContent>
            </Card>
        </div>
        <div className="text-center mt-8 text-sm text-muted-foreground max-w-2xl mx-auto">
          <strong>Importante:</strong> La velocidad de la adjudicación depende de factores como la rapidez con la que se completan los grupos, los resultados de los sorteos y la competitividad de las licitaciones.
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
      
      {/* Features Section */}
      <section>
        <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-headline font-bold text-foreground">Las Ventajas de ser un Dreamer</h2>
            <p className="mt-4 text-lg text-muted-foreground">
                Unirte a Group Dreaming te da acceso a un ecosistema financiero diseñado para tu crecimiento.
            </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center">
              <CardHeader className="items-center">
                <div className="p-3 bg-primary/10 rounded-full mb-2">
                    <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-headline font-bold text-foreground">Experiencias de Nuestra Comunidad</h2>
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

    