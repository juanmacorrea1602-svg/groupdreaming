
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gavel, Shield, FileText, Bell, Users, Handshake } from "lucide-react";
import Link from "next/link";

const legalPoints = [
    {
        icon: FileText,
        title: "Contrato de Adhesión: Tu Hoja de Ruta",
        content: "Nuestra relación se basa en la claridad. El Contrato de Adhesión, accesible para todos, es un documento vinculante que detalla los derechos, obligaciones y las reglas del sistema. No somos una entidad de inversión de capital de riesgo, sino una plataforma de administración de fondos de terceros que opera con total transparencia y previsibilidad."
    },
    {
        icon: Shield,
        title: "KYC y Prevención de Fraude: Blindando la Confianza",
        content: "La seguridad de la comunidad es nuestra máxima prioridad. Implementamos un proceso obligatorio de 'Conoce a Tu Cliente' (KYC) para verificar la identidad de cada miembro. Este filtro es vital para cumplir con las normativas de Prevención de Lavado de Activos y Financiamiento del Terrorismo (AML/CFT) y garantiza que cada grupo esté formado por personas comprometidas y reales."
    },
    {
        icon: Gavel,
        title: "Garantía de Cumplimiento: El Motor del Sistema",
        content: "El éxito de la comunidad depende del compromiso de cada uno. Por eso, la plataforma se encarga de asegurar, mediante mecanismos contractuales y legales, el cumplimiento de todos los miembros. Esta garantía es el motor que asegura que el 100% de los participantes reciban su capital en tiempo y forma, protegiendo tu inversión y tu sueño."
    }
];

const adminPoints = [
    {
        icon: Bell,
        title: "Gestión de Hitos y Comunicación Constante",
        content: "La transparencia es un pilar fundamental. La plataforma te mantiene informado sobre cada hito operativo: el cierre de un grupo, las fechas de sorteo, los resultados de licitaciones y el estado de tus pagos. Recibes notificaciones automáticas y tienes un dashboard donde puedes ver el progreso en tiempo real."
    },
    {
        icon: Users,
        title: "Atención al Dreamer: Tu Aliado Permanente",
        content: "Sabemos que pueden surgir dudas en el camino. Por eso, mantenemos canales de comunicación abiertos y eficientes. El Asistente Virtual está disponible 24/7 para consultas frecuentes, y para casos más complejos, un equipo de soporte humano está listo para ayudarte, asegurando que nunca te sientas solo en este proceso."
    }
];

export default function MarcoLegalPage() {
  return (
    <div className="container mx-auto px-0 max-w-4xl">
      <PageHeader
        title="El Engranaje de la Confianza"
        description="Las bases de seguridad, legalidad y transparencia que protegen a nuestra comunidad."
      />
      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-headline font-bold text-foreground mb-6 flex items-center gap-3">
            <Handshake className="h-7 w-7 text-primary"/> Área Legal y Regulatoria
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            {legalPoints.map((point, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3"><point.icon className="h-5 w-5"/>{point.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{point.content} Para más detalles, puedes consultar nuestro <Link href="/contrato-de-adhesion" className="text-primary hover:underline">Contrato de Adhesión</Link> y la <Link href="/politica-de-privacidad" className="text-primary hover:underline">Política de Privacidad</Link>.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-headline font-bold text-foreground mb-6 flex items-center gap-3">
            <Users className="h-7 w-7 text-primary"/> Área Administrativa y de Gestión
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            {adminPoints.map((point, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3"><point.icon className="h-5 w-5"/>{point.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{point.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
