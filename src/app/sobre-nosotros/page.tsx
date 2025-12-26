import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Rocket, PiggyBank, Target } from "lucide-react";

const features = [
    {
        icon: Target,
        title: "Nuestra Misión",
        description: "En Group Dreaming 1.0, nuestra misión es democratizar el acceso al capital. Creemos que todos merecen la oportunidad de financiar sus proyectos, ya sea comprar un auto, remodelar una casa, iniciar un negocio o simplemente alcanzar una meta financiera."
    },
    {
        icon: Rocket,
        title: "Alcanza tus Sueños",
        description: "Nuestra plataforma está diseñada para que personas con la misma visión se unan en grupos de inversión, creando una sinergia que les permite a todos alcanzar sus objetivos de capital de forma más rápida y segura."
    },
    {
        icon: Lightbulb,
        title: "Capital de Libre Disponibilidad",
        description: "A diferencia de los créditos tradicionales, una vez que resultas adjudicado, el capital es tuyo para usarlo como quieras. Sin dar explicaciones. Es tu proyecto, tu dinero, tus reglas. Esa es la libertad que te ofrecemos para que transformes tus sueños en realidad."
    },
    {
        icon: PiggyBank,
        title: "Ahorro e Inversión Inteligente",
        description: "Mientras esperas tu adjudicación, estás construyendo un capital sólido en dólares. Es una forma de ahorro disciplinado que, al final del plan, se convierte en la herramienta para lograr tus metas más ambiciosas."
    }
]

export default function SobreNosotrosPage() {
  return (
    <div className="container mx-auto px-0 max-w-4xl">
      <PageHeader
        title="El Poder de la Sinergia para tus Proyectos"
        description="Descubre por qué Group Dreaming 1.0 es la herramienta que necesitas para hacer realidad tus sueños."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature, index) => (
            <Card key={index} className="flex flex-col">
                <CardHeader className="flex flex-row items-center gap-4">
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
  );
}
