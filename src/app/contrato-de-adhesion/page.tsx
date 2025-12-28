
'use client';

import { useState, useEffect } from 'react';
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const definitions = [
    {
        term: "ADMINISTRADORA",
        definition: "Refiere a Group Dreaming S.A.S., sociedad que gestiona y administra la PLATAFORMA."
    },
    {
        term: "USUARIO",
        definition: "La persona humana o jurídica que se registra en la PLATAFORMA y adhiere al presente Contrato."
    },
    {
        term: "PLATAFORMA",
        definition: "El sitio web y la aplicación móvil de Group Dreaming, a través de la cual se instrumenta el presente Contrato."
    },
    {
        term: "Capital Suscripto",
        definition: "Es el monto total en Dólares Estadounidenses (USD) del financiamiento al que el USUARIO adhiere."
    },
    {
        term: "Plazo",
        definition: "Es la cantidad total de cuotas mensuales, iguales y consecutivas en las que se divide el plan."
    },
    {
        term: "Alícuota Pura",
        definition: "Es el valor que resulta de dividir el Capital Suscripto por el Plazo. Representa la porción de capital puro dentro de cada cuota."
    },
    {
        term: "Miembros",
        definition: "Son todos los participantes que conforman un grupo de financiamiento."
    },
    {
        term: "Seguro de Vida",
        definition: "Es un seguro mensual obligatorio sobre saldos deudores que cubre el capital pendiente de pago en caso de fallecimiento del titular."
    },
    {
        term: "Adjudicación",
        definition: "Es el acto por el cual un miembro del grupo obtiene el derecho a recibir el capital suscripto. Puede ocurrir por sorteo o licitación."
    },
    {
        term: "Licitación (o Pujo)",
        definition: "Una oferta que realiza un miembro, consistente en el adelanto de un número de cuotas puras, para aumentar sus posibilidades de ser adjudicado."
    },
    {
        term: "Sorteo",
        definition: "El método de adjudicación mensual donde un miembro es seleccionado al azar entre los miembros con cuota al día para recibir el capital."
    },
    {
        term: "Derecho de Suscripción",
        definition: "Un costo único que se paga al ingresar a un grupo, que cubre los gastos iniciales de administración y estructuración."
    },
    {
        term: "Subasta (Mercado Secundario)",
        definition: "El mecanismo que permite a un miembro ceder onerosamente su plan a otro inversor, ofreciendo una vía de salida flexible."
    },
    {
        term: "Baja del Plan",
        definition: "La solicitud de un miembro para rescindir su participación en el grupo antes de su finalización, sujeta a las condiciones del contrato."
    },
    {
        term: "Mora",
        definition: "El estado en el que se encuentra un miembro al no cumplir con el pago de una o más cuotas en la fecha de vencimiento establecida."
    }
];

const contractClauses = [
    {
        title: "PRIMERA: OBJETO Y ACEPTACIÓN",
        content: "El presente Contrato de Adhesión (en adelante, el 'Contrato') regula los términos y condiciones bajo los cuales el USUARIO participa en los grupos de financiamiento colectivo administrados por Group Dreaming S.A.S., a través de la plataforma digital Group Dreaming. La aceptación de este Contrato, mediante el marcado de la casilla 'Acepto los Términos y Condiciones' y la creación de una cuenta en la PLATAFORMA, constituye una firma electrónica y una manifestación de voluntad inequívoca, vinculante y ejecutable."
    },
    {
        title: "SEGUNDA: VERIFICACIÓN DE IDENTIDAD (KYC/AML)",
        content: "Para cumplir con las regulaciones de Prevención de Lavado de Activos y Financiación del Terrorismo (UIF), el USUARIO deberá completar un proceso de Verificación de Identidad (Know Your Customer) antes de unirse a su primer grupo. Esto incluye la presentación de documentación válida que será tratada de forma confidencial, conforme a la <a href='/politica-de-privacidad' class='text-primary hover:underline'>Política de Privacidad</a>."
    },
    {
        title: "TERCERA: COMISIONES Y GASTOS",
        content: `<p>El USUARIO se compromete al pago de los siguientes cargos, los cuales son necesarios para el funcionamiento y sostenibilidad de la PLATAFORMA:</p>
                  <div class='mt-4 space-y-4'>
                    <div class='space-y-2'>
                       <b>Costos de Ingreso y Mantenimiento:</b>
                       <ul class='list-decimal pl-6 mt-2 space-y-2'>
                         <li><b>Derecho de Suscripción:</b> Corresponde al 3% más IVA (21%) sobre el valor total del capital suscripto. Este monto se financia en las cuotas correspondientes al primer 25% del plazo del plan.</li>
                         <li><b>Gastos Administrativos Mensuales:</b> Cada cuota mensual incluye un 10% más IVA (21%) sobre el valor de la alícuota pura.</li>
                         <li><b>Seguro de Vida Mensual:</b> Se calcula un 0.09% sobre el saldo de capital pendiente de pago (capital suscripto menos alícuotas puras abonadas).</li>
                       </ul>
                    </div>
                    <div class='space-y-2'>
                       <b>Costos de Transacciones Específicas:</b>
                       <ul class='list-decimal pl-6 mt-2 space-y-2'>
                          <li><b>Comisión de Subasta (Vendedor):</b> Al vender un plan, se descontará una comisión del 2% más IVA (21%) sobre el valor de la transacción del monto que recibe.</li>
                          <li><b>Comisión de Subasta (Comprador):</b> Al comprar un plan, se aplicará una comisión del 2% más IVA (21%) que se descontará del capital que reciba al momento de resultar adjudicado.</li>
                       </ul>
                    </div>
                  </div>`
    },
    {
        title: "CUARTA: ADJUDICACIÓN Y PRESENTACIÓN DE GARANTÍAS",
        content: `<p>El proceso de adjudicación se rige por los siguientes plazos y condiciones:</p>
                  <ul class='list-decimal pl-6 space-y-3 mt-4'>
                    <li><b>Aceptación (48hs corridas):</b> Tras resultar adjudicado, el USUARIO tiene 48 horas corridas para aceptar la adjudicación en la PLATAFORMA.</li>
                    <li><b>Presentación de Garantías (72hs hábiles):</b> Una vez aceptada, dispone de 72 horas hábiles para presentar las garantías solicitadas (ej. seguro de caución, garantía propietaria). La aprobación de las garantías queda a exclusivo criterio de la ADMINISTRADORA.</li>
                    <li><b>Integración de Capital por Licitación (24hs):</b> En caso de adjudicación por licitación, dispone de 24 horas para integrar el capital ofertado tras la aprobación de las garantías.</li>
                    <li><b>Liquidación de Capital:</b> Cumplidos los pasos anteriores, se liquidará el capital. Cualquier saldo pendiente del "Derecho de Suscripción" será descontado del capital a recibir.</li>
                  </ul>
                  <p class='mt-4'>El incumplimiento de estos plazos resultará en la pérdida del derecho de adjudicación para el mes en curso, sin perjuicio de las penalidades que correspondan.</p>`
    },
    {
        title: "QUINTA: INCUMPLIMIENTO DE LICITACIÓN GANADORA",
        content: "Si el USUARIO gana una licitación pero no integra el monto ofertado en el plazo estipulado, se aplicará una multa del 2% más IVA (21%) sobre el valor de la oferta. Esta multa se descontará del capital que el USUARIO reciba en una futura adjudicación, o de su liquidación final por baja o subasta. Adicionalmente, quedará inhabilitado para licitar por 5 meses."
    },
    {
        title: "SEXTA: GESTIÓN DE MORA Y CONSECUENCIAS",
        content: "A los 15 días corridos de mora en el pago de una cuota, se suspenderá el derecho a participar en sorteos y licitaciones. La acumulación de 3 cuotas impagas, consecutivas o no, resultará en la subasta forzosa del plan en el mercado secundario. El monto recaudado se usará para cubrir la deuda (capital de cuotas, intereses punitorios, gastos) y el remanente quedará a disposición del USUARIO."
    },
    {
        title: "SÉPTIMA: SUBASTA DE PLANES (MERCADO SECUNDARIO)",
        content: `<p>El USUARIO puede ceder onerosamente su plan bajo las siguientes condiciones:</p>
                   <div class='mt-4 space-y-4'>
                     <div class='space-y-2'>
                       <h4 class='font-semibold text-foreground'>Publicación y Precio Mínimo</h4>
                       <ul class='list-disc pl-6 mt-2 space-y-2'>
                         <li>El precio mínimo de subasta se calcula automáticamente para cubrir deudas pendientes, asegurando que el comprador adquiera el plan libre de deudas.</li>
                         <li>Si un plan no recibe ofertas en 48 horas, la PLATAFORMA lo absorberá, pagando al vendedor el precio mínimo establecido. Esta garantía se financia con un Fondo de Reserva.</li>
                       </ul>
                     </div>
                     <div class='space-y-2'>
                       <h4 class='font-semibold text-foreground'>Condiciones para el Comprador</h4>
                       <ul class='list-disc pl-6 mt-2 space-y-2'>
                         <li>Un plan adquirido en subasta <b>no puede volver a subastarse</b>. La única opción de salida es la baja del plan.</li>
                         <li>En caso de solicitar la baja, en la liquidación final se descontará tanto la comisión de compra pendiente como la multa por rescisión de contrato.</li>
                       </ul>
                     </div>
                   </div>`
    },
    {
        title: "OCTAVA: POLÍTICA DE BAJA DE PLAN (RESCISIÓN)",
        content: `<p>El USUARIO puede solicitar la baja de su plan bajo las siguientes condiciones:</p>
                   <ul class='list-decimal pl-6 space-y-3 mt-4'>
                    <li><b>Planes No Adjudicados:</b> Se puede solicitar la baja en cualquier momento. El capital aportado en alícuotas puras será retenido hasta la finalización del plazo original del grupo. Al momento de la devolución, se aplicará un descuento del 5% más IVA (21%) en concepto de penalidad por rescisión.</li>
                    <li><b>Planes Adjudicados:</b> Un plan que ya ha sido adjudicado o está en proceso de ello <b>no puede darse de baja</b>.</li>
                   </ul>`
    },
    {
        title: "NOVENA: PROPIEDAD INTELECTUAL",
        content: "Todo el contenido de la PLATAFORMA, incluyendo pero no limitado a logos, textos, software y código fuente, es propiedad de la ADMINISTRADORA y está protegido por las leyes de propiedad intelectual. Queda prohibida su reproducción, distribución o modificación sin autorización expresa."
    },
    {
        title: "DÉCIMA: MODIFICACIONES",
        content: "La ADMINISTRADORA se reserva el derecho de modificar los términos de este Contrato. Cualquier cambio sustancial será notificado al USUARIO a través de la PLATAFORMA o por correo electrónico con al menos 30 días de antelación a su entrada en vigor. Si el USUARIO no estuviera de acuerdo, podrá solicitar la baja de su plan sin penalidad."
    },
    {
        title: "UNDÉCIMA: NOTIFICACIONES",
        content: "Todas las notificaciones se considerarán válidas si se realizan a través de la PLATAFORMA, al correo electrónico registrado por el USUARIO, o al domicilio físico denunciado. Es responsabilidad del USUARIO mantener sus datos de contacto actualizados. Para notificaciones a la ADMINISTRADORA, deberán dirigirse a [DOMICILIO LEGAL Y CUIT DE Group Dreaming S.A.S.]."
    },
    {
        title: "DUODÉCIMA: LEY APLICABLE Y JURISDICCIÓN",
        content: "Este Contrato se rige por las leyes de la República Argentina. Para cualquier disputa, las partes se someten a la jurisdicción de los tribunales ordinarios de la Ciudad Autónoma de Buenos Aires, renunciando a cualquier otro fuero que pudiera corresponder."
    }
];

export default function ContratoDeAdhesionPage() {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);


  return (
    <div className="container mx-auto px-0 max-w-4xl">
      <PageHeader
        title="Contrato de Adhesión"
        description="Términos y condiciones para el uso de la plataforma Group Dreaming."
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
                Este Contrato de Adhesión se celebra entre el usuario (en adelante, el "USUARIO") y Group Dreaming S.A.S. (en adelante, la "ADMINISTRADORA"). Al registrarse y utilizar los servicios de la PLATAFORMA, el USUARIO acepta y se obliga a cumplir los siguientes términos y condiciones.
            </p>

            <div className="space-y-2">
                <h2 className="text-lg font-headline font-semibold text-foreground !mb-4">DEFINICIONES</h2>
                <ul className="space-y-3">
                    {definitions.map((def, index) => (
                        <li key={index}>
                            <strong>{def.term}:</strong> {def.definition}
                        </li>
                    ))}
                </ul>
            </div>

            {contractClauses.map((clause, index) => (
                <div key={index} className="space-y-2">
                    <h2 className="text-lg font-headline font-semibold text-foreground !mb-2">{clause.title}</h2>
                    <div dangerouslySetInnerHTML={{ __html: clause.content }} />
                </div>
            ))}
            
            <div className="text-center pt-8">
                <Button onClick={() => window.print()}>Imprimir o Guardar Contrato</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
