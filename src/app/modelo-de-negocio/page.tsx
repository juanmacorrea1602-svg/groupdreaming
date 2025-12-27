
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Cpu, Megaphone, Milestone, Landmark, ShieldCheck, Wrench, Code, Network } from "lucide-react";
import Link from "next/link";

const financialPoints = [
    {
        icon: DollarSign,
        title: "Estructura de Costos y Rentabilidad",
        content: "La sostenibilidad de Sinergia Capital no se basa en un futuro incierto, sino en un modelo de negocio operativo. No buscamos financiamiento inicial de los usuarios; la plataforma es un producto funcional. Nuestros ingresos provienen de comisiones transparentes detalladas en la página de Reglas: Gastos Administrativos (10% + IVA sobre la alícuota), Derecho de Suscripción (3% + IVA), y Comisiones de Subasta (2% + IVA por lado). Este flujo de ingresos cubre el desarrollo, mantenimiento, marketing y la operación diaria."
    },
    {
        icon: Landmark,
        title: "Modelo de Recaudación y Beneficios",
        content: "No seguimos un modelo de 'Todo o nada' o 'Todo cuenta' porque no somos una campaña de crowdfunding. Somos una plataforma de servicios financieros. El beneficio para nuestros 'ahorristas' (usuarios) no es equity ni un revenue share de Sinergia Capital. El beneficio es el producto en sí: acceso a capital en dólares a tasa 0% para cumplir sus propias metas. Es una herramienta, no una inversión en nuestra empresa."
    },
    {
        icon: ShieldCheck,
        title: "Wallet de Custodia y Seguridad de Fondos",
        content: "La sección 'Mi Wallet' es el corazón de la custodia de fondos. Funciona como una cuenta digital interna donde los usuarios gestionan su dinero. Los fondos para el pago de cuotas se debitan de esta wallet (o de una cuenta bancaria asociada) y, al ser adjudicados, el capital se liquida directamente en ella. Esto centraliza las operaciones y proporciona claridad sobre los flujos de dinero, actuando como un registro transparente de todas las transacciones."
    }
];

const technicalPoints = [
    {
        icon: Milestone,
        title: "Roadmap y Estado Actual del Producto",
        content: "Lo que estás viendo es la Versión 1.0 de Sinergia Capital. Hemos superado las fases de MVP y Beta. Las funcionalidades clave como la creación y exploración de grupos, el dashboard de usuario, el sistema de licitaciones, las subastas y la wallet personal ya están implementadas y son operativas (actualmente con datos de prueba)."
    },
    {
        icon: Code,
        title: "Stack Tecnológico",
        content: "Nuestra plataforma está construida sobre un stack moderno y robusto, pensado para la escalabilidad y una excelente experiencia de usuario: Next.js y React para un frontend rápido y reactivo, TailwindCSS y ShadCN para una interfaz de usuario pulida y consistente, y Firebase (Firestore y Auth) para una base de datos segura y un sistema de autenticación confiable."
    },
    {
        icon: Wrench,
        title: "Mantenimiento y Seguridad de la Información",
        content: "El mantenimiento post-lanzamiento está contemplado en nuestra estructura de costos. La seguridad es una prioridad: utilizamos las reglas de seguridad de Firestore para garantizar que cada usuario solo pueda acceder a su propia información, y los procesos de autenticación siguen las mejores prácticas. Nuestra Política de Privacidad detalla el tratamiento y la protección de los datos de los usuarios."
    }
];

const marketingPoints = [
    {
        icon: Megaphone,
        title: "Estrategia de Adquisición de Usuarios",
        content: "Nuestra principal estrategia es comunicar nuestra propuesta de valor única: acceso a capital en dólares sin interés y con total flexibilidad. A diferencia de un producto que aún no existe, nuestra app ya es funcional. Atraemos a los primeros usuarios demostrando el producto y contrastándolo con las alternativas tradicionales (bancos, planes de ahorro), como se puede ver en la página Sobre Nosotros."
    },
    {
        icon: Network,
        title: "Efecto de Red y Validación de Mercado",
        content: "El modelo se beneficia inherentemente de un efecto de red: cuantos más usuarios se unen, más rápido se completan los grupos y más líquido se vuelve el mercado secundario de subastas. La validación de mercado se basa en un hecho cultural: los 'círculos de ahorro' son una práctica extendida. Nosotros simplemente ofrecemos una versión digital, segura y potenciada de un modelo que millones de personas ya conocen y en el que confían."
    }
];

export default function ModeloDeNegocioPage() {
  return (
    <div className="container mx-auto px-0 max-w-4xl">
      <PageHeader
        title="Modelo de Negocio"
        description="La arquitectura de confianza y viabilidad detrás de Sinergia Capital."
      />
      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-headline font-bold text-foreground mb-6 flex items-center gap-3">
            <Cpu className="h-7 w-7 text-primary"/> Área Técnica: La Viabilidad del Producto
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            {technicalPoints.map((point, index) => (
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

        <section>
          <h2 className="text-2xl font-headline font-bold text-foreground mb-6 flex items-center gap-3">
            <DollarSign className="h-7 w-7 text-primary"/> Área Financiera: El Motor de Confianza
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            {financialPoints.map((point, index) => (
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

        <section>
          <h2 className="text-2xl font-headline font-bold text-foreground mb-6 flex items-center gap-3">
            <Megaphone className="h-7 w-7 text-primary"/> Área de Marketing y Comunidad
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            {marketingPoints.map((point, index) => (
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
