import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const rules = [
    {
        title: "Adjudicación y Garantías",
        content: "El sorteo se realiza en vivo. Tras ganar, tienes 48hs para aceptar y 72hs para presentar garantías (recibo de sueldo, garantía propietaria o caución)."
    },
    {
        title: "Incumplimiento de Licitación",
        content: "Si ganas una licitación y no integras el monto ofertado en 72hs, se aplicará una multa del 2% + IVA del valor propuesto y no podrás licitar por 5 meses."
    },
    {
        title: "Modelo de Baja y Recupero",
        content: "Si te das de baja, dejas de pagar cuotas. El capital de tus alícuotas puras queda retenido hasta el fin del grupo, con un descuento del 5% + IVA por rescisión."
    },
    {
        title: "Subasta de Planes (Mercado Secundario)",
        content: "Puedes vender tu plan a otro inversor. La comisión es del 2% + IVA para vendedor y comprador. El comprador puede financiar su comisión."
    },
    {
        title: "Gestión de Mora",
        content: "A los 15 días de mora, se suspenden tus derechos a sorteos/licitaciones. Con 3 cuotas impagas, tu plan se subasta forzosamente para cubrir la deuda."
    }
]

export default function ReglasPage() {
  return (
    <div className="container mx-auto px-0 max-w-4xl">
      <PageHeader
        title="Reglas y Políticas"
        description="Entender cómo funciona Group Dreaming 1.0 es clave para tu éxito financiero."
      />
      <Card>
        <CardContent className="p-6">
            <Accordion type="single" collapsible className="w-full">
                {rules.map((rule, index) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                        <AccordionTrigger className="font-headline text-lg">{rule.title}</AccordionTrigger>
                        <AccordionContent className="text-base text-muted-foreground">
                            {rule.content}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
