
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, ShieldCheck, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function SobreNosotrosPage() {
  return (
    <div className="container mx-auto px-0 space-y-24">
       <section className="text-center pt-16">
        <h1 className="text-4xl md:text-6xl font-headline font-bold">
          Financiamiento colectivo, <br />
          <span className="text-primary">con tasa 0% real.</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
          En Group Dreaming transformamos el tradicional círculo de ahorro en una experiencia digital, segura y flexible para que alcances tus metas sin pagar intereses.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/grupos">Explorar Grupos</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/reglas">Conocer Más</Link>
          </Button>
        </div>
      </section>

      <section>
        <div className="relative aspect-[4/3] md:aspect-[16/7] rounded-xl overflow-hidden shadow-2xl">
          <Image
            src="https://picsum.photos/seed/landing/1200/500"
            alt="Personas colaborando en un proyecto"
            fill
            className="object-cover"
            data-ai-hint="team collaboration"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-8 text-center">
        <div className="space-y-3">
          <ShieldCheck className="h-12 w-12 mx-auto text-primary" />
          <h3 className="text-xl font-headline font-semibold">Seguro y Transparente</h3>
          <p className="text-muted-foreground">Operamos con un contrato de adhesión claro y un sistema de subastas con garantía de venta.</p>
        </div>
        <div className="space-y-3">
          <TrendingUp className="h-12 w-12 mx-auto text-primary" />
          <h3 className="text-xl font-headline font-semibold">Capital en Dólares</h3>
          <p className="text-muted-foreground">Accede a capital líquido en USD para usarlo con total libertad, protegiendo tus ahorros de la devaluación.</p>
        </div>
        <div className="space-y-3">
          <CheckCircle className="h-12 w-12 mx-auto text-primary" />
          <h3 className="text-xl font-headline font-semibold">Flexibilidad Total</h3>
          <p className="text-muted-foreground">Si tus planes cambian, puedes vender tu participación en cualquier momento a través de nuestro mercado secundario.</p>
        </div>
      </section>

      <section className="py-12 bg-muted rounded-xl">
        <div className="container mx-auto text-center px-4 md:px-8">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">¿Listo para empezar?</h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                Miles de personas ya confían en los círculos de ahorro. Nosotros lo llevamos al siguiente nivel. Únete a un grupo hoy y da el primer paso hacia tus sueños.
            </p>
            <Button size="lg" className="mt-8" asChild>
                 <Link href="/grupos">Ver Grupos Disponibles</Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
