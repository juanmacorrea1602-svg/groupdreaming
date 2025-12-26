'use client';

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { auctionPlans, users } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart, Calendar, Tag, Users as UsersIcon, Hourglass, FileText, DollarSign } from "lucide-react";
import Link from "next/link";
import { UserReliabilityScore } from "@/components/features/user-reliability-score";
import { differenceInMonths, parse, isValid } from 'date-fns';


export default function SubastasPage() {
  const getTimeRemaining = (endDate: Date) => {
    const now = new Date().getTime();
    const distance = endDate.getTime() - now;

    if (distance < 0) {
      return "Cerrada";
    }

    const hours = Math.floor(distance / (1000 * 60 * 60));
    
    return `${hours} hora${hours !== 1 ? 's' : ''}`;
  }

  return (
    <div className="container mx-auto px-0">
      <PageHeader
        title="Subastas"
        description="Mercado secundario para comprar y vender planes de inversión activos."
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {auctionPlans.map(plan => {
            const seller = users.find(u => u.id === plan.sellerId);
            if (!seller) return null;

            let monthsElapsed = 0;
            if (plan.group.status === 'Activo' && plan.group.statusDate) {
                const startDate = parse(plan.group.statusDate, 'dd/MM/yyyy', new Date());
                if(isValid(startDate)) {
                    const now = new Date();
                    monthsElapsed = differenceInMonths(now, startDate);
                    if (monthsElapsed < 0) monthsElapsed = 0;
                    if (monthsElapsed > plan.group.term) monthsElapsed = plan.group.term;
                }
            }

            const issuedFees = plan.plan.payments.filter(p => p.status === 'Pagado').length;
            const alicuota = plan.group.capital / plan.group.term;

            return (
              <Card key={plan.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <Badge variant="secondary" className="mb-2">ID Plan: {plan.plan.orderId}</Badge>
                      <CardTitle className="font-headline text-2xl">
                        USD {plan.group.capital.toLocaleString('en-US')}
                      </CardTitle>
                      <CardDescription>
                        Grupo ID {plan.group.id} - {plan.group.term} cuotas
                      </CardDescription>
                    </div>
                    <div className="text-right">
                       <div className="text-sm text-muted-foreground">Oferta actual</div>
                       <div className="text-2xl font-bold text-primary">USD {Math.round(plan.currentBid).toLocaleString('en-US')}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-2"><Hourglass className="h-4 w-4 text-muted-foreground" /> <span>Progreso: {monthsElapsed} / {plan.group.term} meses</span></div>
                    <div className="flex items-center gap-2"><FileText className="h-4 w-4 text-muted-foreground" /> <span>{issuedFees} cuotas emitidas</span></div>
                    <div className="flex items-center gap-2"><DollarSign className="h-4 w-4 text-muted-foreground" /> <span>Alícuota: ${Math.round(alicuota).toLocaleString('en-US')}</span></div>
                    <div className="flex items-center gap-2"><Tag className="h-4 w-4 text-muted-foreground" /> <span>Min: ${Math.round(plan.minPrice).toLocaleString('en-US')}</span></div>
                    <div className="flex items-center gap-2"><UsersIcon className="h-4 w-4 text-muted-foreground" /> <span>{plan.bidders} Ofertantes</span></div>
                    <div className="flex items-center gap-2"><Calendar className="h-4 w-4 text-muted-foreground" /> <span>Cierra en: {getTimeRemaining(plan.endDate)}</span></div>
                </CardContent>
                <CardFooter className="flex justify-between items-center">
                    <UserReliabilityScore user={seller} />
                    <Button asChild>
                        <Link href="#">Ofertar <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
        <div className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardHeader>
                <CardTitle className="font-headline">¿Cómo funciona?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
                <p>1. Los vendedores publican sus planes indicando un precio mínimo de subasta.</p>
                <p>2. Los compradores ofertan por los planes. Puedes ver el ranking de reputación del vendedor.</p>
                <p>3. Al ganar, tienes 24hs para integrar el capital ofertado en tu wallet. La comisión de la subasta se prorrateará en las cuotas restantes, y en caso de ser adjudicado, se descontará de ahí.</p>
                <p>4. Una vez debitado el monto, el plan se transfiere a tu cuenta y continúas con los pagos de las cuotas restantes.</p>
                <p>5. Todos los planes se entregan libres de deuda. El monto mínimo de la subasta ya incluye cualquier concepto adeudado por el vendedor, el cual será retenido de la venta.</p>
                <p>6. Si no hay oferentes en el plazo de 48hs, la plataforma absorberá el plan abonando el mínimo a subastar.</p>
                <p>7. Todas las operaciones son seguras y requieren validación de identidad.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
