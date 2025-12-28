
'use client';

import { useState, useEffect } from 'react';
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

const privacySections = [
    {
        title: "1. ¿Qué Datos Recopilamos?",
        content: `
            <p>Para poder brindarle nuestros servicios de manera segura y eficiente, recopilamos la siguiente información, la cual es indispensable para la gestión de su participación en los grupos:</p>
            <div class='mt-4 space-y-4'>
                <div>
                    <h4 class='font-semibold text-foreground'>A. Datos Personales de Identificación:</h4>
                    <ul class='list-disc pl-6 mt-2 space-y-1'>
                        <li>Nombre y Apellido completo.</li>
                        <li>Documento Nacional de Identidad (DNI), incluyendo anverso y reverso, para verificar su identidad.</li>
                        <li>CUIL o CUIT.</li>
                        <li>Fecha de nacimiento (edad requerida: entre 18 y 65 años).</li>
                        <li>Estado civil.</li>
                    </ul>
                </div>
                <div>
                    <h4 class='font-semibold text-foreground'>B. Datos de Contacto:</h4>
                    <ul class='list-disc pl-6 mt-2 space-y-1'>
                        <li>Domicilio real completo (calle, número, localidad, código postal).</li>
                        <li>Correo electrónico válido para el envío de notificaciones contractuales, cuotas y avisos importantes.</li>
                        <li>Número de teléfono (celular y/o fijo).</li>
                    </ul>
                </div>
                <div>
                    <h4 class='font-semibold text-foreground'>C. Datos Económicos y Laborales (Análisis de Solvencia):</h4>
                    <ul class='list-disc pl-6 mt-2 space-y-1'>
                        <li>Declaración jurada de ingresos o documentación respaldatoria.</li>
                        <li>Datos bancarios (CBU o Alias) para la adhesión al débito automático y la liquidación de capital.</li>
                        <li>Declaración Jurada de Salud para el seguro de vida.</li>
                        <li>Información sobre el origen y licitud de los fondos, en cumplimiento con las normativas de la UIF.</li>
                        <li>Datos del beneficiario del seguro de vida (Nombre, DNI, teléfono, domicilio).</li>
                    </ul>
                </div>
                 <div>
                    <h4 class='font-semibold text-foreground'>D. Datos de Navegación y Uso:</h4>
                    <ul class='list-disc pl-6 mt-2 space-y-1'>
                        <li>Dirección IP, tipo de dispositivo, sistema operativo y navegador.</li>
                        <li>Interacciones dentro de la PLATAFORMA, como páginas visitadas, tiempo de permanencia y funciones utilizadas, con el fin de mejorar la experiencia del usuario.</li>
                    </ul>
                </div>
            </div>
        `
    },
    {
        title: "2. ¿Para Qué Usamos Sus Datos? (Finalidad)",
        content: `
            <p>La recopilación de sus datos tiene finalidades específicas, legítimas y necesarias para el correcto funcionamiento del sistema de financiamiento colectivo:</p>
            <ul class='list-decimal pl-6 mt-4 space-y-2'>
                <li><b>Ejecución del Contrato:</b> Para gestionar su participación en los grupos, procesar pagos, adjudicaciones, y demás obligaciones derivadas del <a href="/contrato-de-adhesion" class="text-primary hover:underline">Contrato de Adhesión</a>.</li>
                <li><b>Garantizar la Solvencia del Grupo:</b> El sistema se basa en la ayuda mutua. Al verificar sus ingresos, aseguramos que cada miembro tenga la capacidad financiera para cumplir con sus pagos, protegiendo así la integridad del fondo y la entrega de capital a todos los adjudicatarios.</li>
                <li><b>Cumplimiento Legal y Normativo (Compliance):</b> Estamos obligados por ley a cumplir con normativas contra el Lavado de Activos y la Financiación del Terrorismo. Los datos sobre el origen de fondos nos permiten demostrar que las operaciones son lícitas y transparentes ante la Unidad de Información Financiera (UIF) y otros organismos reguladores.</li>
                <li><b>Seguridad Jurídica y Notificación:</b> Sus datos de identidad garantizan que solo el titular del plan pueda ejercer sus derechos. Los datos de contacto son cruciales para enviarle notificaciones importantes (sorteos, licitaciones, vencimientos) y asegurar que no pierda ninguna oportunidad contractual.</li>
                <li><b>Mejora del Servicio:</b> Analizar datos de uso de forma anónima o agregada para optimizar la PLATAFORMA, desarrollar nuevas funcionalidades y mejorar la experiencia del usuario.</li>
            </ul>
        `
    },
    {
        title: "3. ¿Con Quién Compartimos Sus Datos?",
        content: `
            <p>Group Dreaming no vende ni alquila sus datos personales. Solo compartimos su información con terceros (cesionarios) cuando es estrictamente necesario para la prestación del servicio y en cumplimiento de la ley:</p>
            <ul class='list-disc pl-6 mt-4 space-y-2'>
                <li><b>Proveedores de Servicios Tecnológicos:</b> Empresas que nos asisten en la verificación de identidad (KYC), procesamiento de pagos, y gestión de comunicaciones y notificaciones.</li>
                <li><b>Compañías de Seguros:</b> Para la emisión y gestión de la póliza del seguro de vida obligatorio.</li>
                <li><b>Entidades Gubernamentales:</b> Organismos de control como la UIF, AFIP o cualquier autoridad judicial que lo requiera en el marco de una investigación o proceso legal.</li>
                <li><b>Asesores Legales y Contables:</b> En caso de ser necesario para la gestión de recupero de deudas o auditorías.</li>
            </ul>
            <p class="mt-2">Todos nuestros proveedores están contractualmente obligados a proteger la confidencialidad y seguridad de su información, limitando su uso a la finalidad para la cual fueron compartidos.</p>
        `
    },
    {
        title: "4. Derechos del Titular de los Datos (Derechos ARCO)",
        content: `
            <p>De conformidad con la Ley de Protección de Datos Personales N.º 25.326 y sus normas complementarias, usted tiene derecho a:</p>
            <ul class='list-disc pl-6 mt-4 space-y-2'>
                <li><b>Acceso:</b> Solicitar y obtener información sobre sus datos personales que tenemos registrados. El derecho de acceso solo puede ser ejercido en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto.</li>
                <li><b>Rectificación:</b> Solicitar la corrección de sus datos si son inexactos, incompletos o están desactualizados.</li>
                <li><b>Supresión:</b> Solicitar la eliminación de sus datos cuando ya no sean necesarios para los fines para los que fueron recogidos, sujeto a nuestras obligaciones legales de retención.</li>
            </ul>
            <p class="mt-2">Para ejercer estos derechos, puede enviar una solicitud fehaciente a nuestro Delegado de Protección de Datos a través del correo electrónico: <a href="mailto:privacidad@groupdreaming.com" class="text-primary hover:underline">privacidad@groupdreaming.com</a>, acreditando su identidad. Responderemos a su solicitud dentro de los plazos legales (10 días corridos para el derecho de acceso, 5 días hábiles para rectificación o supresión).</p>
            <p class="mt-2">"LA AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales".</p>
        `
    },
    {
        title: "5. Período de Retención de Datos",
        content: "<p>Conservaremos sus datos personales durante toda la vigencia de su relación contractual con Group Dreaming. Una vez finalizado el contrato (por cumplimiento del plazo, baja o subasta), sus datos serán bloqueados y mantenidos únicamente por el período legal obligatorio (generalmente, 10 años según el Código Civil y Comercial) para la atención de posibles responsabilidades legales o requerimientos de autoridades, y posteriormente serán eliminados de forma segura.</p>"
    },
    {
        title: "6. Seguridad de los Datos",
        content: "<p>Implementamos medidas de seguridad técnicas, físicas y organizativas para proteger sus datos personales contra el acceso no autorizado, la alteración, la divulgación o la destrucción. Su información se almacena en servidores seguros y el acceso está restringido al personal autorizado que necesita conocerla para cumplir con sus funciones.</p>"
    },
    {
        title: "7. Cookies y Tecnologías de Rastreo",
        content: "<p>Utilizamos cookies y tecnologías similares para el funcionamiento de la PLATAFORMA, mejorar su experiencia de usuario, realizar análisis de uso y personalizar contenido. Al utilizar la PLATAFORMA, usted acepta el uso de cookies esenciales. Puede gestionar sus preferencias de cookies no esenciales a través de la configuración de su navegador.</p>"
    },
    {
        title: "8. Transferencia Internacional de Datos",
        content: "<p>Algunos de nuestros proveedores de servicios pueden estar ubicados fuera de Argentina. En tales casos, nos aseguramos de que la transferencia internacional de sus datos personales se realice a países con niveles de protección adecuados o mediante la suscripción de cláusulas contractuales que garanticen la seguridad y confidencialidad de su información, en cumplimiento con la normativa vigente.</p>"
    },
    {
        title: "9. Aceptación y Modificaciones",
        content: "<p>La participación en cualquier grupo implica la aceptación de esta Política de Privacidad. Group Dreaming se reserva el derecho de modificar esta política. Cualquier cambio sustancial será notificado a través de la plataforma o por correo electrónico con una antelación razonable a su entrada en vigor.</p>"
    }
];


export default function PoliticaDePrivacidadPage() {
    const [currentDate, setCurrentDate] = useState('');

    useEffect(() => {
        setCurrentDate(new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' }));
    }, []);

    return (
        <div className="container mx-auto px-0 max-w-4xl">
            <PageHeader
                title="Política de Privacidad"
                description="Tu confianza es nuestra prioridad. Aquí te explicamos cómo cuidamos tus datos."
            />
            <Card>
                <CardContent className="p-6 md:p-10">
                    <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed space-y-6">
                        {currentDate && (
                            <p className="text-sm">
                                <strong>Fecha de última actualización:</strong> {currentDate}
                            </p>
                        )}
                        <p>
                            Bienvenido a la Política de Privacidad de Group Dreaming S.A.S. (en adelante, "la ADMINISTRADORA"). Este documento describe cómo recopilamos, usamos, protegemos y compartimos su información personal cuando utiliza la plataforma Group Dreaming (en adelante, la "PLATAFORMA"). Al registrarse, usted presta su consentimiento informado para el tratamiento de sus datos conforme a las prácticas descritas en esta política y en cumplimiento de la Ley de Protección de Datos Personales N.º 25.326.
                        </p>
                        
                        {privacySections.map((section, index) => (
                            <div key={index} className="space-y-2">
                                <h2 className="text-lg font-headline font-semibold text-foreground !mb-2">{section.title}</h2>
                                <div dangerouslySetInnerHTML={{ __html: section.content }} />
                            </div>
                        ))}
                        
                        <div className="border-t pt-6 mt-6 text-center">
                            <p className="text-xs text-muted-foreground">Si tienes alguna pregunta sobre esta política, no dudes en contactarnos en <a href="mailto:privacidad@groupdreaming.com" className="text-primary hover:underline">privacidad@groupdreaming.com</a>.</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
