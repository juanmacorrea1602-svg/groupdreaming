import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FileText, HelpCircle } from "lucide-react";

const rules = [
    {
        id: 'kyc',
        title: "1. Verificación de Identidad (KYC/AML)",
        content: "Para cumplir con las regulaciones de Prevención de Lavado de Dinero (AML), todos los usuarios deben completar un proceso de Verificación de Identidad (KYC) antes de unirse a su primer grupo. Esto incluye la presentación de un documento de identidad válido y, en algunos casos, una prueba de domicilio. La información se maneja de forma segura y confidencial."
    },
    {
        id: 'fees',
        title: "2. Desglose de Comisiones y Gastos",
        content: `<p>La plataforma es transparente en sus costos. Para asegurar la claridad, aquí tienes un desglose detallado:</p>
                  <div class='mt-4 space-y-4'>
                    <div class='space-y-2'>
                       <b>Costos de Ingreso y Mantenimiento:</b>
                       <ul class='list-disc pl-6 mt-2 space-y-2'>
                         <li><b>Derecho de Suscripción:</b> Corresponde al 3% + IVA (21%) sobre el valor total del capital. Este monto se financia en las cuotas correspondientes al primer 25% del plazo del plan (ej. en 15 cuotas para un plan de 60 meses).</li>
                         <li><b>Gastos Administrativos Mensuales:</b> Cada cuota mensual incluye un 10% + IVA (21%) sobre el valor de la alícuota pura. Este cargo cubre los costos operativos de la plataforma.</li>
                         <li><b>Seguro de Vida Mensual:</b> Se calcula un 0.09% sobre el saldo de capital pendiente de pago (capital suscripto menos alícuotas puras abonadas), por lo que el monto disminuirá a medida que avanzas en el plan.</li>
                       </ul>
                    </div>
                    <div class='space-y-2'>
                       <b>Costos de Transacciones Específicas:</b>
                       <ul class='list-disc pl-6 mt-2 space-y-2'>
                          <li><b>Comisión de Subasta (Vendedor):</b> Al vender un plan, se descuenta una comisión del 2% + IVA (21%) sobre el valor de la transacción del monto que recibe.</li>
                          <li><b>Comisión de Subasta (Comprador):</b> La comisión del 2% + IVA (21%) se descontará del capital que recibas cuando resultes adjudicado.</li>
                       </ul>
                    </div>
                  </div>`
    },
    {
        id: 'adjudication',
        title: "3. Adjudicación y Presentación de Garantías",
        content: `<p>El sorteo se realiza en vivo y es transmitido a todos los miembros del grupo. El proceso post-adjudicación es el siguiente:</p>
                  <ul class='list-disc pl-6 space-y-3 mt-4'>
                    <li><b>Aceptación (48hs):</b> Tras resultar adjudicado (por sorteo o licitación), el miembro tiene <b>48 horas corridas</b> para aceptar la adjudicación a través de la plataforma.</li>
                    <li><b>Presentación de Garantías (72hs hábiles):</b> Una vez aceptada, dispone de <b>72 horas hábiles</b> para presentar las garantías solicitadas (ej. recibo de sueldo, garantía propietaria o seguro de caución).</li>
                    <li><b>Integración de Capital por Licitación (24hs):</b> En caso de una adjudicación por licitación, una vez aprobadas las garantías, el miembro dispone de <b>24 horas</b> para la integración del capital licitado.</li>
                    <li><b>Liquidación de Capital:</b> Una vez cumplidos los pasos anteriores, se te liquidará el capital. <b>Nota:</b> Si al momento de la adjudicación existe un saldo pendiente del "Derecho de Suscripción", este será descontado del capital a recibir.</li>
                  </ul>
                  <p class='mt-4'>El incumplimiento de estos plazos puede resultar en la pérdida del derecho de adjudicación para el mes en curso.</p>`
    },
    {
        id: 'bid-failure',
        title: "4. Incumplimiento de Licitación Ganadora",
        content: "Si un miembro gana una licitación pero no integra el monto ofertado en el plazo estipulado, se aplicará una multa del 2% + IVA (21%) sobre el valor de la oferta. Esta multa se descontará del capital que el miembro reciba en el momento de una futura adjudicación. En caso de que no adjudique a futuro, la multa se retendrá de su liquidación final al darse de baja o subastar su plan. Adicionalmente, quedará inhabilitado para participar en licitaciones por los siguientes 5 meses."
    },
    {
        id: 'late-payment',
        title: "5. Gestión de Mora y Consecuencias",
        content: "A los 15 días corridos de la fecha de vencimiento de una cuota, se suspenden los derechos del miembro a participar en sorteos y licitaciones. Si un miembro acumula 3 cuotas impagas (consecutivas o no), su plan será subastado forzosamente en el mercado secundario. El monto recaudado se utilizará para cubrir la deuda pendiente (cuotas, mora, gastos) y el remanente, si lo hubiera, quedará a disposición del miembro para su retiro."
    },
    {
        id: 'auction',
        title: "6. Subasta de Planes (Mercado Secundario)",
        content: `<p>Los miembros pueden vender su plan a otro inversor a través de nuestra plataforma de subastas, garantizando una salida flexible y segura. El funcionamiento es el siguiente:</p>
                   <div class='mt-4 space-y-4'>
                     <div class='space-y-2'>
                       <h4 class='font-semibold text-foreground'>Publicación y Precio Mínimo</h4>
                       <ul class='list-disc pl-6 mt-2 space-y-2'>
                         <li>El vendedor publica su plan en subasta. Se establece un <b>precio mínimo</b> de forma automática, calculado para cubrir cualquier deuda pendiente del vendedor (cuotas vencidas, mora, etc.), asegurando que el comprador adquiera el plan <b>libre de deudas</b>.</li>
                         <li>La comisión del vendedor (2% + IVA) se descuenta del monto final de la venta.</li>
                       </ul>
                     </div>
                     <div class='space-y-2'>
                       <h4 class='font-semibold text-foreground'>Proceso de Oferta y Garantía de Venta</h4>
                       <ul class='list-disc pl-6 mt-2 space-y-2'>
                         <li>Los compradores interesados realizan ofertas por el plan durante un plazo de 48 horas.</li>
                         <li>Al ganar una subasta, el comprador tiene 24 horas para integrar el capital ofertado en su wallet.</li>
                         <li>Si un plan no recibe ninguna oferta al finalizar el plazo, <b>la plataforma absorberá el plan</b>, abonando al vendedor el precio mínimo de subasta. Esto garantiza una liquidación segura para el vendedor y la integridad del grupo.</li>
                       </ul>
                     </div>
                     <div class='space-y-2'>
                        <h4 class='font-semibold text-foreground'>Fondo de Reserva y Sostenibilidad</h4>
                        <ul class='list-disc pl-6 mt-2 space-y-2'>
                          <li>Para financiar esta garantía, la plataforma genera un <b>fondo de reserva</b> en cada grupo, compuesto por el 15% de los ingresos del "Derecho de Suscripción" y el 15% de los "Gastos Administrativos".</li>
                          <li>Cuando la plataforma absorbe un plan, utiliza este fondo para cubrir las cuotas mensuales a valor de alícuota pura, asegurando que el capital del grupo se complete para todos los miembros.</li>
                        </ul>
                     </div>
                     <div class='space-y-2'>
                       <h4 class='font-semibold text-foreground'>Para el Comprador</h4>
                       <ul class='list-disc pl-6 mt-2 space-y-2'>
                         <li>La comisión de compra (2% + IVA) se descontará del capital que reciba al momento de resultar adjudicado en el futuro.</li>
                         <li>Un plan adquirido en subasta <b>no puede volver a subastarse</b>. La única opción de salida para el comprador es el modelo de baja del plan.</li>
                         <li>En caso de solicitar la baja, en la liquidación final se descontará tanto la comisión de compra pendiente como la multa por rescisión de contrato.</li>
                       </ul>
                     </div>
                   </div>
                   `
    },
    {
        id: 'cancellation',
        title: "7. Política de Baja de Plan",
        content: `<p>Un miembro puede solicitar la baja de su plan bajo las siguientes condiciones:</p>
                   <ul class='list-disc pl-6 space-y-3 mt-4'>
                    <li><b>Planes No Adjudicados:</b> Se puede solicitar la baja en cualquier momento. El capital aportado en concepto de alícuotas puras (la parte de la cuota que va al fondo del grupo) quedará retenido hasta la finalización del plazo original del grupo. Al momento de la devolución, se aplicará un descuento del 5% + IVA (21%) sobre dicho capital en concepto de gastos por rescisión de contrato.</li>
                    <li><b>Planes Adjudicados:</b> Un plan que ya ha sido adjudicado (o está en proceso de ello) <b>no puede darse de baja</b>, ya que el miembro ha recibido o está por recibir el capital del grupo. La única vía de salida para un plan adjudicado es continuar hasta el final o, si no fue adquirido por subasta, venderlo en el mercado secundario.</li>
                   </ul>`
    },
    {
        id: 'privacy',
        title: "8. Política de Privacidad y Uso de Datos",
        content: "Sinergia Capital se compromete a proteger tu privacidad. Los datos personales recopilados se utilizan exclusivamente para la gestión de la plataforma, verificación de identidad y comunicación. No compartimos tu información con terceros para fines comerciales. Puedes consultar nuestra política de privacidad completa para obtener más detalles sobre cómo manejamos tus datos."
    }
];

const faqs = [
    {
        id: 'vs-banco',
        title: '¿Qué diferencia hay con un crédito bancario?',
        content: `
            <ul class='list-disc pl-6 space-y-2 text-muted-foreground'>
                <li><b>Costo Financiero:</b> Sinergia Capital opera con una <strong>tasa 0% real</strong>. No hay intereses. En un crédito bancario, el Costo Financiero Total (CFT) puede duplicar o triplicar el monto que solicitaste.</li>
                <li><b>Flexibilidad de Uso:</b> Te entregamos el capital en tu wallet para que lo uses con total libertad. Un banco suele atar el préstamo a un fin específico (ej. comprar un auto determinado) y audita el gasto.</li>
                <li><b>Requisitos de Acceso:</b> Nuestro sistema es más accesible. Aunque verificamos la solvencia para proteger al grupo, las barreras de entrada son menores que las de los bancos tradicionales.</li>
            </ul>
        `
    },
    {
        id: 'vs-plan-ahorro',
        title: '¿Y con un plan de ahorro tradicional (ej. automotriz)?',
        content: `
            <ul class='list-disc pl-6 space-y-2 text-muted-foreground'>
                <li><b>Naturaleza del Activo:</b> La diferencia fundamental es que nosotros te damos <strong>capital líquido (dinero)</strong>. Un plan de ahorro te entrega un bien (ej. un auto), limitando tu poder de negociación y libertad de elección.</li>
                <li><b>Costos Ocultos:</b> Los planes tradicionales suelen incluir un "derecho de adjudicación" y gastos de sellado que no son transparentes. En Sinergia Capital, esos costos no existen.</li>
                <li><b>Flexibilidad de Salida:</b> Si tus planes cambian, puedes vender tu participación en nuestro <strong>mercado secundario (subastas)</strong>. En un plan tradicional, salir anticipadamente suele implicar una gran pérdida de dinero.</li>
            </ul>
        `
    },
    {
        id: 'vs-informal',
        title: '¿Por qué es más seguro que una "tanda" o círculo de ahorro informal?',
        content: `
            <ul class='list-disc pl-6 space-y-2 text-muted-foreground'>
                <li><b>Seguridad Jurídica:</b> Operamos con un <strong>Contrato de Adhesión</strong> y reglas claras. Un círculo informal se basa solo en la confianza, sin respaldo legal si alguien falla.</li>
                <li><b>Gestión de Incumplimiento:</b> Si un miembro deja de pagar, la plataforma gestiona la situación (ej. subasta forzosa) para asegurar que el grupo no se vea perjudicado. En una tanda, si alguien no paga, el sistema colapsa.</li>
                <li><b>Garantía de Salida:</b> Nuestra <strong>garantía de venta</strong> en la subasta te asegura que puedes liquidar tu plan incluso si no hay compradores inmediatos. En un círculo informal, no tienes vías de salida seguras.</li>
                <li><b>Transparencia Total:</b> Todo el proceso es digital y auditable. Los sorteos son transmitidos y los resultados de las licitaciones son públicos para los miembros, eliminando cualquier tipo de desconfianza.</li>
            </ul>
        `
    },
    {
        id: 'profitability',
        title: '¿Cómo es rentable el sistema si no cobra intereses?',
        content: `
            <p class='text-muted-foreground'>El modelo de negocio es sostenible gracias a una estructura de comisiones transparente que cubre los costos operativos, el desarrollo de la plataforma y la gestión de riesgos. Las principales fuentes de ingresos son:</p>
            <ul class='list-disc pl-6 space-y-2 text-muted-foreground mt-4'>
                <li><strong>Gastos Administrativos Mensuales:</strong> Un 10% (+ IVA) sobre la alícuota pura de cada cuota. Es el ingreso principal que sostiene la operación diaria.</li>
                <li><strong>Derecho de Suscripción:</strong> Un 3% (+ IVA) sobre el capital total, que cubre los costos iniciales de incorporación y estructuración del grupo.</li>
                <li><strong>Comisiones del Mercado Secundario:</strong> Un 2% (+ IVA) para el comprador y un 2% (+ IVA) para el vendedor en cada transacción de subasta, incentivando un mercado líquido.</li>
                <li><strong>Penalidades y Cargos por Gestión:</strong> Multas por incumplimiento de licitación o por la rescisión anticipada de un plan, que cubren los costos administrativos de dichas gestiones.</li>
            </ul>
            <p class="text-muted-foreground mt-4">Estos ingresos permiten que la plataforma ofrezca una tasa de interés 0% sobre el capital y financie servicios clave, como la <strong>garantía de venta</strong> en las subastas.</p>
        `
    }
];

export default function ReglasPage() {
  return (
    <div className="container mx-auto px-0 max-w-4xl">
      <PageHeader
        title="Reglas y Políticas"
        description="Entender cómo funciona Sinergia Capital es clave para tu éxito financiero."
      />
      <Card>
        <CardContent className="p-6">
            <Accordion type="single" collapsible className="w-full">
                {rules.map((rule, index) => (
                    <AccordionItem value={`item-${index}`} key={rule.id}>
                        <AccordionTrigger className="font-headline text-lg text-left">{rule.title}</AccordionTrigger>
                        <AccordionContent>
                           <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: rule.content }} />
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </CardContent>
        <CardFooter className="flex-col items-start gap-4 p-6 bg-muted/50">
            <h3 className="font-headline text-lg font-semibold">Documentación Legal</h3>
            <p className="text-sm text-muted-foreground">
                Al unirte a un grupo, aceptas los términos de la plataforma. Te recomendamos leer la documentación completa para entender tus derechos y obligaciones.
            </p>
            <div className="flex gap-4">
                <Button asChild>
                    <Link href="/contrato-de-adhesion">
                        <FileText className="mr-2 h-4 w-4" /> Ver Contrato de Adhesión
                    </Link>
                </Button>
                 <Button asChild variant="outline">
                    <Link href="/politica-de-privacidad">
                        <FileText className="mr-2 h-4 w-4" /> Ver Política de Privacidad
                    </Link>
                </Button>
            </div>
        </CardFooter>
      </Card>
       <CardContent className="p-6 pt-10">
          <div className="flex items-center gap-3 mb-6">
            <HelpCircle className="h-8 w-8 text-primary" />
            <h2 className="text-2xl font-headline font-bold text-foreground">Preguntas Frecuentes (FAQ)</h2>
          </div>
            <Accordion type="single" collapsible className="w-full" defaultValue="faq-3">
                {faqs.map((faq, index) => (
                    <AccordionItem value={`faq-${index}`} key={faq.id}>
                        <AccordionTrigger className="font-semibold text-base text-left">{faq.title}</AccordionTrigger>
                        <AccordionContent>
                           <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: faq.content }} />
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </CardContent>
    </div>
  );
}
