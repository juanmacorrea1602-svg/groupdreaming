import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { benefits, features, testimonials } from '@/lib/copy';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function SobreNosotrosPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="text-center py-20 px-4">
        <h1 className="text-5xl md:text-6xl font-headline font-bold mb-4">
          Alcanza tus metas con <span className="text-primary">tasa 0%.</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8">
          Group Dreaming 1.0 es la plataforma de financiamiento colectivo que te da acceso a capital en dólares, sin intereses y con libre disponibilidad.
        </p>
        <div className="flex gap-4 justify-center">
          <Button size="lg" asChild>
            <Link href="/grupos">Explorar Grupos</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/reglas">Cómo Funciona</Link>
          </Button>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex flex-col items-center">
                <benefit.icon className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-headline text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-headline font-bold">Tu proyecto. Tus reglas.</h2>
            <p className="text-lg text-muted-foreground mt-2">Descubre por qué somos diferentes.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="flex flex-col hover:shadow-lg transition-shadow">
                <CardHeader className="flex-row items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
           <div className="text-center mb-12">
            <h2 className="text-4xl font-headline font-bold">Historias de Éxito</h2>
            <p className="text-lg text-muted-foreground mt-2">Mira lo que nuestros miembros han logrado.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
               <Card key={index} className="flex flex-col">
                <CardContent className="pt-6 flex-grow">
                  <p className="italic">"{testimonial.quote}"</p>
                </CardContent>
                <CardHeader className="flex-row items-center gap-4">
                   <Image
                    src={testimonial.avatarUrl}
                    alt={`Avatar de ${testimonial.name}`}
                    width={40}
                    height={40}
                    className="rounded-full"
                    data-ai-hint="user avatar"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.project}</p>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

       {/* CTA Section */}
      <section className="text-center py-20 px-4">
        <h2 className="text-4xl font-headline font-bold mb-4">¿Listo para empezar?</h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Únete a una comunidad de soñadores y hacedores. Explora nuestros grupos y encuentra el plan perfecto para ti.
        </p>
        <Button size="lg" asChild>
          <Link href="/grupos">Ver Grupos Disponibles</Link>
        </Button>
      </section>
    </div>
  );
}
