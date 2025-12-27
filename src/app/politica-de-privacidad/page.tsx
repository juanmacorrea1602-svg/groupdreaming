'use client';

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

const privacySections = [
    {
        title: "1. ¿Qué Datos Recopilamos?",
        content: `
            <p>Para poder brindarte nuestros servicios de manera segura y eficiente, recopilamos la siguiente información, la cual es indispensable para la gestión de tu participación en los grupos:</p>
            <div class='mt-4 space-y-4'>
                <div>
                    <h4 class='font-semibold text-foreground'>A. Datos Personales:</h4>
                    <ul class='list-disc pl-6 mt-2 space-y-1'>
                        <li>Nombre y Apellido completo.</li>
                        <li>Documento Nacional de Identidad (DNI), incluyendo anverso y reverso.</li>
                        <li>CUIL o CUIT.</li>
                        <li>Fecha de nacimiento (edad requerida: entre 18 y 65 años).</li>
                        <li>Estado civil.</li>
                    </ul>
                </div>
                <div>
                    <h4 class='font-semibold text-foreground'>B. Datos de Contacto:</h4>
                    <ul class='list-disc pl-6 mt-2 space-y-1'>
                        <li>Domicilio real completo (calle, número, localidad, código postal).</li>
                        <li>Correo electrónico válido para el envío de notificaciones contractuales y cuotas.</li>
                        <li>Número de teléfono (celular y/o fijo).</li>
                    </ul>
                </div>
                <div>
                    <h4 class='font-semibold text-foreground'>C. Datos Económicos y Laborales:</h4>
                    <ul class='list-disc pl-6 mt-2 space-y-1'>
                        <li>Declaración jurada de ingresos.</li>
                        <li>Datos bancarios (CBU o Alias) para la adhesión al débito automático.</li>
                        <li>Declaración Jurada de Salud.</li>
                        <li>Información sobre el origen y licitud de los fondos, en cumplimiento con las normativas de la UIF.</li>
                        <li>Datos del beneficiario del seguro de vida (Nombre, DNI, teléfono, domicilio).</li>
                    </ul>
                </div>
            </div>
        `
    },
    {
        title: "2. ¿Para Qué Usamos Sus Datos?",
        content: `
            <p>La recopilación de tus datos tiene finalidades específicas y necesarias para el correcto funcionamiento del sistema de financiamiento colectivo:</p>
            <div class='mt-4 space-y-4'>
                <div>
                    <h4 class='font-semibold text-foreground'>A. Garantizar la Solvencia del Grupo:</h4>
                    <p>El sistema se basa en la ayuda mutua. Al verificar tus ingresos, aseguramos que cada miembro tenga la capacidad financiera para cumplir con sus pagos, protegiendo así la integridad del fondo y la entrega de capital a todos los adjudicatarios.</p>
                </div>
                <div>
                    <h4 class='font-semibold text-foreground'>B. Cumplimiento Legal y Normativo (Compliance):</h4>
                    <p>Estamos obligados por ley a cumplir con normativas contra el lavado de activos y la financiación del terrorismo. Los datos sobre el origen de fondos nos permiten demostrar que las operaciones son lícitas y transparentes ante la Unidad de Información Financiera (UIF) y otros organismos reguladores.</p>
                </div>
                <div>
                    <h4 class='font-semibold text-foreground'>C. Seguridad Jurídica y Notificación:</h4>
                    <p>Tus datos de identidad garantizan que solo el titular del plan pueda ejercer sus derechos, como aceptar una adjudicación o transferir su plan. Los datos de contacto son cruciales para enviarte notificaciones importantes (sorteos, licitaciones, vencimientos) y asegurar que no pierdas ninguna oportunidad contractual.</p>
                </div>
            </div>
        `
    },
    {
        title: "3. ¿Con Quién Compartimos Sus Datos?",
        content: `
            <p>GROUP DREAMING S.A.S. no vende ni alquila tus datos personales. Solo compartimos tu información con terceros cuando es estrictamente necesario para la prestación del servicio y en cumplimiento de la ley:</p>
            <ul class='list-disc pl-6 mt-4 space-y-2'>
                <li><b>Proveedores de Servicios:</b> Empresas que nos asisten en la verificación de identidad (KYC), procesamiento de pagos, y gestión de comunicaciones.</li>
                <li><b>Compañías de Seguros:</b> Para la emisión y gestión de la póliza del seguro de vida obligatorio.</li>
                <li><b>Entidades Gubernamentales:</b> Organismos de control como la UIF, AFIP o cualquier autoridad judicial que lo requiera en el marco de una investigación.</li>
                <li><b>Asesores Legales y Contables:</b> En caso de ser necesario para la gestión de recupero de deudas o auditorías.</li>
            </ul>
            <p class="mt-2">Todos nuestros proveedores están contractualmente obligados a proteger la confidencialidad y seguridad de tu información.</p>
        `
    },
    {
        title: "4. Derechos del Titular de los Datos",
        content: `
            <p>De conformidad con la Ley de Protección de Datos Personales N.º 25.326, tienes derecho a:</p>
            <ul class='list-disc pl-6 mt-4 space-y-2'>
                <li><b>Acceder</b> a tus datos personales.</li>
                <li><b>Rectificar</b> tus datos si son inexactos o incompletos.</li>
                <li><b>Solicitar la supresión</b> de tus datos cuando ya no sean necesarios para los fines para los que fueron recogidos, sujeto a nuestras obligaciones legales de retención.</li>
            </ul>
            <p class="mt-2">Para ejercer estos derechos, puedes enviar una solicitud a nuestro Delegado de Protección de Datos a través del correo electrónico: <a href="mailto:privacidad@groupdreaming.com" class="text-primary hover:underline">privacidad@groupdreaming.com</a>.</p>
        `
    },
    {
        title: "5. Período de Retención de Datos",
        content: "<p>Conservaremos tus datos personales durante toda la vigencia de tu relación contractual con GROUP DREAMING S.A.S. Una vez finalizado el contrato (por cumplimiento del plazo, baja o subasta), tus datos serán bloqueados y mantenidos únicamente por el período legal obligatorio (generalmente, 10 años) para la atención de posibles responsabilidades legales o requerimientos de autoridades, y posteriormente serán eliminados de forma segura.</p>"
    },
    {
        title: "6. Seguridad de los Datos",
        content: "<p>Implementamos medidas de seguridad técnicas y organizativas para proteger tus datos personales contra el acceso no autorizado, la alteración, la divulgación o la destrucción. Tu información se almacena en servidores seguros y el acceso está restringido al personal autorizado.</p>"
    },
    {
        title: "7. Aceptación y Modificaciones",
        content: "<p>La participación en cualquier grupo implica la aceptación de esta Política de Privacidad. GROUP DREAMING S.A.S. se reserva el derecho de modificar esta política. Cualquier cambio será notificado a través de la plataforma o por correo electrónico.</p>"
    }
];


export default function PoliticaDePrivacidadPage() {
  return (
    <div className="container mx-auto px-0 max-w-4xl">
      <PageHeader
        title="Política de Privacidad"
        description="Tu confianza es nuestra prioridad. Aquí te explicamos cómo cuidamos tus datos."
      />
      <Card>
        <CardContent className="p-6 md:p-10">
          <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed space-y-6">
            <p className="text-sm">
                <strong>Fecha de última actualización:</strong> {new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            <p>
                Bienvenido a la Política de Privacidad de GROUP DREAMING S.A.S. (en adelante, "la ADMINISTRADORA"). Este documento describe cómo recopilamos, usamos, protegemos y compartimos tu información personal cuando utilizas la plataforma Group Dreaming 1.0 (en adelante, la "PLATAFORMA"). Al registrarte, aceptas las prácticas descritas en esta política.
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
