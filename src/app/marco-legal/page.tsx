
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gavel, Shield, FileText, Bell, Users } from "lucide-react";
import Link from "next/link";

const legalPoints = [
    {
        icon: FileText,
        title: "Encuadre Legal y Contrato de Adhesión",
        content: "Sinergia Capital opera bajo una estructura legal clara. La relación con cada usuario está regida por un Contrato de Adhesión, accesible para todos en la plataforma. Este documento detalla los derechos, obligaciones y las reglas del sistema, asegurando que todas las partes actúen bajo un marco de total transparencia y previsibilidad. No somos una entidad de inversión de capital de riesgo, sino una plataforma de administración de fondos de terceros con un fin específico."
    },
    {
        icon: Shield,
        title: "KYC y Prevención de Lavado de Activos",
        content: "La seguridad y la legitimidad son fundamentales. Implementamos un proceso obligatorio de 'Conoce a Tu Cliente' (KYC) para verificar la identidad de todos los usuarios antes de que puedan participar en un grupo. Este proceso es vital para cumplir con las normativas de Prevención de Lavado de Activos y Financiamiento del Terrorismo (AML/CFT) y garantiza la integridad de la comunidad y la licitud de los fondos que circulan en la plataforma."
    },
    {
        icon: Gavel,
        title: "Propiedad Intelectual y Términos de Salida",
        content: "El código fuente, la marca y todo el contenido de la plataforma son propiedad intelectual de Sinergia Capital S.A.S., la entidad administradora. Los términos y condiciones, incluyendo los escenarios de salida como la baja voluntaria de un plan o la subasta en el mercado secundario, están claramente estipulados en el Contrato de Adhesión. Esto protege tanto al usuario como a la plataforma, definiendo las reglas para cada posible escenario."
    }
];

const adminPoints = [
    {
        icon: Bell,
        title: "Gestión de Hitos y Reporting",
        content: "La plataforma está diseñada para una comunicación constante y transparente. Los hitos no son de desarrollo (ya que la app es funcional), sino operativos: cierre de un grupo, fechas de sorteo, resultados de licitaciones, etc. Los usuarios reciben notificaciones automáticas y pueden ver el progreso de sus grupos y el historial de pagos directamente en su dashboard. Esta transparencia es clave para mantener la confianza."
    },
    {
        icon: Users,
        title: "Atención al Usuario/Inversor",
        content: "Mantenemos canales de comunicación abiertos para resolver cualquier duda. El Asistente Virtual (chatbot) está disponible 24/7 para consultas frecuentes sobre el estado de un plan, fechas clave o reglas del sistema. Para casos más complejos, el chatbot escala la consulta a un agente de soporte humano, asegurando que ningún usuario se quede sin respuesta y manteniendo un alto nivel de confianza en la plataforma."
    }
];

export default function MarcoLegalPage() {
  return (
    <div className="container mx-auto px-0 max-w-4xl">
      <PageHeader
        title="Marco Legal y Administrativo"
        description="Las bases de seguridad y transparencia que protegen a nuestra comunidad."
      />
      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-headline font-bold text-foreground mb-6 flex items-center gap-3">
            <Gavel className="h-7 w-7 text-primary"/> Área Legal y Regulatoria: El Blindaje del Sistema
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
