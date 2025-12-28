
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Target, Shield, Heart, TrendingUp, Handshake, PercentCircle } from 'lucide-react';
import Image from "next/image";

const teamMembers = [
    {
        name: "Valentin Caceres",
        role: "Co-Founder & CEO",
        avatar: "/team/valentin.jpg",
        bio: "Emprendedor apasionado con experiencia en finanzas y tecnología. Lidera la visión de Group Dreaming para democratizar el acceso al capital.",
    },
    {
        name: "Agustin Di Benedetto",
        role: "Co-Founder & CTO",
        avatar: "/team/agustin.jpg",
        bio: "Desarrollador full-stack con un profundo conocimiento en la construcción de plataformas escalables y seguras. El arquitecto detrás de nuestra tecnología.",
    },
];

const superpowers = [
    {
        icon: Users,
        title: "Tu Comunidad, Tu Motor",
        content: "Nuestra plataforma une a cientos de 'Dreamers' con metas similares, permitiendo que los grupos de financiamiento se completen más rápido que nunca. ¿Por qué esperar, si juntos podemos acelerar el proceso?"
    },
    {
        icon: PercentCircle,
        title: "Costo Cero, Beneficio Infinito",
        content: "Olvídate de la burocracia y los intereses bancarios. Nuestro modelo funciona con una Tasa 0% de interés. Solo existen costos operativos transparentes para mantener la plataforma. Tu dinero trabaja para tu sueño, no para el banco."
    },
    {
        icon: Handshake,
        title: "Transparencia y Garantía",
        content: "La confianza es nuestro mayor activo. El sistema está diseñado para ser 100% transparente y, mediante recursos legales y contractuales, garantizamos el cumplimiento de cada miembro. Aquí, el éxito de uno impulsa el de todos."
    }
]


export default function SobreNosotrosPage() {
    return (
        <div className="container mx-auto px-0 max-w-4xl space-y-16">
            <section className="text-center">
                <PageHeader
                    title="Manifiesto Group Dreaming"
                    description="El Poder de Soñar en Conjunto"
                />
                 <Card className="mt-8 overflow-hidden">
                    <CardContent className="p-8 md:p-12 bg-card">
                        <blockquote className="text-xl md:text-2xl font-semibold leading-snug text-foreground italic border-l-4 border-primary pl-6">
                        No creemos en los imposibles, creemos en los procesos.
                        </blockquote>
                    </CardContent>
                </Card>
            </section>

            <section className="space-y-6 text-lg text-foreground/90 leading-relaxed">
                <p>En Group Dreaming, creemos que eres el protagonista de tus metas. Entendemos que un sueño —ya sea la llave de tu primera casa, el motor de tu nuevo auto o la persiana levantada de tu propio negocio— no es solo una meta material. <strong className="text-primary">Es un hito de libertad.</strong></p>
                
                <p>¿Por qué solos, si podemos hacerlo juntos? Nacimos de una idea simple pero poderosa: el capital individual tiene un límite, pero la voluntad colectiva no tiene techo. Somos el puente entre el ahorro inteligente y la realización concreta.</p>

                <p>Aquí, administramos mucho más que recursos; <strong className="text-primary">custodiamos la confianza</strong> de quienes decidieron dejar de esperar y empezaron a actuar. No somos un banco frío, somos un sistema vivo, transparente y eficiente diseñado para que el tiempo juegue a tu favor. Nuestra promesa es clara: <strong className="text-primary">Tú pones la visión, nosotros ponemos la estructura.</strong></p>
            </section>

            <section>
                <h2 className="text-3xl font-headline font-bold text-center text-foreground mb-10">Nuestros Superpoderes</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {superpowers.map((power) => (
                        <Card key={power.title} className="text-center border-t-4 border-t-primary">
                             <CardHeader className="pt-8">
                                <div className="mx-auto bg-primary/10 text-primary rounded-full h-12 w-12 flex items-center justify-center">
                                    <power.icon className="w-6 h-6" />
                                </div>
                             </CardHeader>
                             <CardContent className="p-6 pt-2 flex flex-col items-center">
                                <h3 className="font-bold text-xl mb-2">{power.title}</h3>
                                <p className="text-muted-foreground text-sm">{power.content}</p>
                             </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            <section>
                <Card className="bg-card border shadow-sm">
                    <CardContent className="p-8 text-lg text-center">
                         <p>El primer paso es el más poderoso. Al suscribirte a un plan, no solo te unes a un grupo; estás activando un compromiso contigo mismo. <strong className="text-primary">Estás transformando una idea lejana en un proyecto en marcha.</strong> Porque cuando los sueños se planifican, se financian y se comparten, dejan de ser sueños para convertirse en tu nueva realidad.</p>
                    </CardContent>
                </Card>
            </section>
            
            <section className="text-center bg-primary/5 border border-primary/10 rounded-lg py-12">
                 <h3 className="text-3xl font-headline font-bold text-primary">Group Dreaming: Juntos, el camino es más corto.</h3>
            </section>

            <section>
                <h2 className="text-3xl font-headline font-bold text-center text-foreground mb-12">Conoce a los Fundadores</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
                    {teamMembers.map((member) => (
                        <Card key={member.name} className="text-center">
                             <CardContent className="p-6 flex flex-col items-center">
                                {/* Placeholder for avatar */}
                                <div className="w-24 h-24 rounded-full bg-muted mb-4"></div>
                                <h3 className="font-bold text-xl">{member.name}</h3>
                                <p className="text-primary font-medium text-sm">{member.role}</p>
                                <p className="text-muted-foreground mt-3 text-sm">{member.bio}</p>
                             </CardContent>
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    );
}
