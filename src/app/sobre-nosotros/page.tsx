
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Target, Shield, Heart } from 'lucide-react';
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


export default function SobreNosotrosPage() {
    return (
        <div className="container mx-auto px-0 max-w-4xl space-y-16">
            <section className="text-center">
                <PageHeader
                    title="Nuestra Misión: Tu Capital, a Tu Manera"
                    description="Group Dreaming nació de una idea simple: el acceso a capital para tus proyectos no debería ser un privilegio, sino una posibilidad al alcance de todos. Cansados de las barreras, las altas tasas y la burocracia del sistema financiero tradicional, decidimos crear una alternativa."
                />
                <div className="relative aspect-[2/1] max-w-3xl mx-auto rounded-lg overflow-hidden shadow-xl">
                    <Image
                        src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=2070&auto=format&fit=crop"
                        alt="Equipo colaborando"
                        fill
                        className="object-cover"
                    />
                </div>
            </section>

            <section>
                <h2 className="text-3xl font-headline font-bold text-center text-foreground mb-12">¿Qué Nos Impulsa?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                    <div className="flex flex-col items-center space-y-3">
                        <div className="bg-primary/10 p-4 rounded-full">
                            <Users className="h-8 w-8 text-primary" />
                        </div>
                        <h3 className="font-bold text-lg">Comunidad</h3>
                        <p className="text-muted-foreground text-sm">Creemos en el poder de la colaboración. Juntos, logramos lo que individualmente parece imposible.</p>
                    </div>
                     <div className="flex flex-col items-center space-y-3">
                        <div className="bg-primary/10 p-4 rounded-full">
                            <Target className="h-8 w-8 text-primary" />
                        </div>
                        <h3 className="font-bold text-lg">Flexibilidad</h3>
                        <p className="text-muted-foreground text-sm">Ofrecemos un sistema con múltiples vías de salida y adjudicación, adaptado a tus necesidades cambiantes.</p>
                    </div>
                     <div className="flex flex-col items-center space-y-3">
                        <div className="bg-primary/10 p-4 rounded-full">
                            <Shield className="h-8 w-8 text-primary" />
                        </div>
                        <h3 className="font-bold text-lg">Transparencia</h3>
                        <p className="text-muted-foreground text-sm">Reglas claras y sin letra chica. Sabes exactamente cómo funciona el sistema desde el primer día.</p>
                    </div>
                     <div className="flex flex-col items-center space-y-3">
                        <div className="bg-primary/10 p-4 rounded-full">
                            <Heart className="h-8 w-8 text-primary" />
                        </div>
                        <h3 className="font-bold text-lg">Confianza</h3>
                        <p className="text-muted-foreground text-sm">Construimos una plataforma segura, basada en la confianza mutua y la tecnología para garantizarla.</p>
                    </div>
                </div>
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
