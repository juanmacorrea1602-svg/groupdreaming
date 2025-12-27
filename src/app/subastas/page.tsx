
'use client';

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart, Calendar, Tag, Users as UsersIcon, Hourglass, FileText, DollarSign, Trophy, ShieldCheck, CalendarClock, User, AlertTriangle, Bot } from "lucide-react";
import Link from "next/link";
import { differenceInMonths, parse, isValid, differenceInDays, addDays } from 'date-fns';
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import type { AuctionPlan, User, Group, UserPlan, FeePayment } from "@/lib/definitions";
import { formatCurrency } from "@/lib/utils";

// Mock data generation
const mockUsers: User[] = [
    { id: 'user-abc', name: 'Vendedor Anónimo 1', avatarUrl: '', wallet: { balance: 0, transactions: [], autoDebit: { enabled: true, paymentMethod: 'wallet' } } },
    { id: 'user-def', name: 'Vendedor Anónimo 2', avatarUrl: '', wallet: { balance: 0, transactions: [], autoDebit: { enabled: true, paymentMethod: 'wallet' } }, hasDefaultedOnBid: true },
    { id: 'user-ghi', name: 'Vendedor Anónimo 3', avatarUrl: '', wallet: { balance: 0, transactions: [], autoDebit: { enabled: true, paymentMethod: 'wallet' } } },
];

const mockGroups: Group[] = [
    { id: 'GR-001', capital: 50000, term: 60, status: 'Activo', statusDate: '01/01/2024', members: 120, totalMembers: 120, averageFee: 985.50 },
    { id: 'GR-004', capital: 75000, term: 50, status: 'Activo', statusDate: '15/03/2024', members: 100, totalMembers: 100, averageFee: 1750.00 },
];

const mockPlans: UserPlan[] = [
    { orderId: 42, groupId: 'GR-001', userId: 'user-abc', payments: Array(12).fill(0).map((_, i) => ({ feeNumber: i + 1, status: 'Pagado' } as FeePayment)), adjudicationStatus: 'Adjudicado', adjudicationMethod: 'Sorteo', adjudicationDate: '10/05/2024' },
    { orderId: 88, groupId: 'GR-004', userId: 'user-def', payments: Array(5).fill(0).map((_, i) => ({ feeNumber: i + 1, status: 'Pagado' } as FeePayment)), adjudicationStatus: 'Pendiente de Garantía', adjudicationMethod: 'Licitación', adjudicationDate: '20/06/2024' },
    { orderId: 23, groupId: 'GR-001', userId: 'user-ghi', payments: Array(8).fill(0).map((_, i) => ({ feeNumber: i + 1, status: 'Pagado' } as FeePayment)) },
];

const auctionPlans: AuctionPlan[] = [
    {
        id: 'AUC-001',
        plan: mockPlans[0],
        group: mockGroups[0],
        sellerId: mockUsers[0].id,
        minPrice: 12000,
        maxPrice: 40000,
        currentBid: 14500,
        bidders: 8,
        endDate: addDays(new Date(), 1)
    },
    {
        id: 'AUC-002',
        plan: mockPlans[1],
        group: mockGroups[1],
        sellerId: mockUsers[1].id,
        minPrice: 8000,
        maxPrice: 60000,
        currentBid: 9200,
        bidders: 5,
        endDate: addDays(new Date(), 2)
    },
    {
        id: 'AUC-003',
        plan: mockPlans[2],
        group: mockGroups[0],
        sellerId: mockUsers[2].id,
        minPrice: 7500,
        maxPrice: 45000,
        currentBid: 7500,
        bidders: 0,
        endDate: addDays(new Date(), 1)
    }
];

export default function SubastasPage() {
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<AuctionPlan | null>(null);
  const [isAutoBid, setIsAutoBid] = useState(false);
  const [bidAmount, setBidAmount] = useState(0);
  const [maxBidAmount, setMaxBidAmount] = useState(0);
  const [incrementAmount, setIncrementAmount] = useState(0);

  const getTimeRemaining = (endDate: Date) => {
    const now = new Date().getTime();
    const distance = endDate.getTime() - now;

    if (distance < 0) {
      return "Cerrada";
    }

    const hours = Math.floor(distance / (1000 * 60 * 60));
    
    return `${hours} hora${hours !== 1 ? 's' : ''}`;
  }
  
  const handleOpenBidModal = (plan: AuctionPlan) => {
    const alicuota = plan.group.capital / plan.group.term;
    const minIncrement = alicuota * 0.5;
    const nextMinBid = plan.currentBid + minIncrement;

    setBidAmount(nextMinBid);
    setMaxBidAmount(nextMinBid);
    setIncrementAmount(minIncrement);
    setIsAutoBid(false);
    setSelectedPlan(plan);
  }

  const handleConfirmBid = () => {
    if (!selectedPlan) return;
    const alicuota = selectedPlan.group.capital / selectedPlan.group.term;
    const minIncrement = alicuota * 0.5;

    if (isAutoBid) {
         if (maxBidAmount <= selectedPlan.currentBid) {
            toast({
                variant: 'destructive',
                title: "Monto máximo inválido",
                description: `Tu oferta máxima debe ser mayor que la oferta actual de USD ${formatCurrency(selectedPlan.currentBid)}.`,
            });
            return;
        }
        if (incrementAmount < minIncrement) {
             toast({
                variant: 'destructive',
                title: "Incremento inválido",
                description: `El incremento automático debe ser de al menos USD ${formatCurrency(minIncrement)}.`,
            });
            return;
        }
        toast({
            title: "Oferta Automática configurada",
            description: `El sistema ofertará por ti hasta un máximo de USD ${formatCurrency(maxBidAmount)} con incrementos de USD ${formatCurrency(incrementAmount)}.`,
        });
    } else {
        const requiredMinBid = selectedPlan.currentBid + minIncrement;
        if (bidAmount < requiredMinBid) {
            toast({
                variant: 'destructive',
                title: "Oferta inválida",
                description: `Tu oferta debe ser de al menos USD ${formatCurrency(requiredMinBid)} (oferta actual + 50% de la alícuota).`,
            });
            return;
        }
        toast({
            title: "Oferta realizada",
            description: `Has ofertado USD ${formatCurrency(bidAmount)} por el plan ${selectedPlan.plan.orderId}.`,
        });
    }
     // Simulate being outbid after a few seconds
    setTimeout(() => {
        toast({
            variant: "destructive",
            title: "¡Tu oferta ha sido superada!",
            description: `Alguien ha ofertado más en la subasta del plan #${selectedPlan.plan.orderId}.`,
        });
    }, 10000);
    setSelectedPlan(null);
  }

  const alicuota = selectedPlan ? selectedPlan.group.capital / selectedPlan.group.term : 0;
  const minIncrement = alicuota * 0.5;

  return (
    <div className="container mx-auto px-0">
      <PageHeader
        title="Subastas"
        description="Mercado secundario para comprar y vender planes de inversión activos."
      />
       <AlertDialog open={!!selectedPlan} onOpenChange={(open) => !open && setSelectedPlan(null)}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {auctionPlans.map(plan => {
                const seller = mockUsers.find(u => u.id === plan.sellerId);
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
                
                let guaranteeDaysRemaining: number | null = null;
                if (plan.plan.adjudicationStatus && plan.plan.adjudicationDate) {
                    const adjudicationDate = parse(plan.plan.adjudicationDate, 'dd/MM/yyyy', new Date());
                    if (isValid(adjudicationDate)) {
                        const deadline = new Date(adjudicationDate);
                        deadline.setDate(deadline.getDate() + 5); // 2 para aceptar + 3 para presentar
                        const remaining = differenceInDays(deadline, new Date());
                        guaranteeDaysRemaining = remaining > 0 ? remaining : 0;
                    }
                }

                const issuedFees = plan.plan.payments.filter(p => p.status === 'Pagado').length;
                const alicuota = plan.group.capital / plan.group.term;
                const anonymizedId = `...${seller.id.slice(-6)}`;

                return (
                  <Card key={plan.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <Badge variant="secondary" className="mb-2">ID Plan: {plan.plan.orderId}</Badge>
                          <CardTitle className="font-headline text-2xl">
                            USD {formatCurrency(plan.group.capital)}
                          </CardTitle>
                          <CardDescription>
                            Grupo ID {plan.group.id} - {plan.group.term} cuotas
                          </CardDescription>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-muted-foreground">Oferta actual</div>
                          <div className="text-2xl font-bold text-primary">USD {formatCurrency(plan.currentBid)}</div>
                          <div className="text-xs text-muted-foreground">{plan.bidders} ofertantes</div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {plan.plan.adjudicationStatus && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm">
                          <div className="flex items-center gap-2 font-bold text-green-800">
                            <Trophy className="h-5 w-5" />
                            <span>Adjudicado por {plan.plan.adjudicationMethod}</span>
                          </div>
                          <div className="mt-2 pl-7 space-y-1 text-green-700">
                              <div className="flex items-center gap-2">
                                    <ShieldCheck className="h-4 w-4" />
                                    <span>Estado: {plan.plan.adjudicationStatus}</span>
                              </div>
                              {guaranteeDaysRemaining !== null && plan.plan.adjudicationStatus === 'Pendiente de Garantía' && (
                                  <div className="flex items-center gap-2">
                                      <CalendarClock className="h-4 w-4" />
                                      <span>{guaranteeDaysRemaining} días restantes para presentar garantías.</span>
                                  </div>
                              )}
                          </div>
                        </div>
                      )}
                      <div className={cn("grid grid-cols-2 md:grid-cols-3 gap-4 text-sm", plan.plan.adjudicationStatus && "pt-4")}>
                          <div className="flex items-center gap-2"><Hourglass className="h-4 w-4 text-muted-foreground" /> <span>Progreso: {monthsElapsed} / {plan.group.term} meses</span></div>
                          <div className="flex items-center gap-2"><FileText className="h-4 w-4 text-muted-foreground" /> <span>{issuedFees} cuotas emitidas</span></div>
                          <div className="flex items-center gap-2"><DollarSign className="h-4 w-4 text-muted-foreground" /> <span>Alícuota: ${Math.round(alicuota)}</span></div>
                          <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <div className="flex items-center gap-2"><Tag className="h-4 w-4 text-muted-foreground" /> <span>Min: ${formatCurrency(plan.minPrice)}</span></div>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>El precio mínimo cubre las deudas pendientes del vendedor.</p>
                                </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                          <div className="flex items-center gap-2"><UsersIcon className="h-4 w-4 text-muted-foreground" /> <span>{plan.bidders} Ofertantes</span></div>
                          <div className="flex items-center gap-2"><Calendar className="h-4 w-4 text-muted-foreground" /> <span>Cierra en: {getTimeRemaining(plan.endDate)}</span></div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback><User /></AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-semibold text-sm flex items-center gap-2">
                              <span>Vendedor {anonymizedId}</span>
                              {seller.hasDefaultedOnBid && (
                                  <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <AlertTriangle className="h-4 w-4 text-amber-500" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>Este vendedor tiene un incumplimiento de licitación previo.</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                              )}
                            </div>
                          </div>
                        </div>
                        <AlertDialogTrigger asChild>
                           <Button onClick={() => handleOpenBidModal(plan)}>Ofertar <ArrowRight className="ml-2 h-4 w-4" /></Button>
                        </AlertDialogTrigger>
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
                    <p>1. Los vendedores publican sus planes. Todas las operaciones son seguras y requieren validación de identidad.</p>
                    <p>2. Los compradores ofertan por los planes. Puedes ver la reputación del vendedor para tomar una decisión informada.</p>
                    <p>3. Al ganar, tienes 24hs para integrar el capital ofertado en tu wallet. La comisión del comprador (2% + IVA) se descontará del capital que recibas cuando resultes adjudicado.</p>
                    <p>4. Una vez debitado el monto, el plan se transfiere a tu cuenta y continúas con los pagos de las cuotas restantes.</p>
                    <p>5. Todos los planes se entregan libres de deuda. El monto mínimo de la subasta ya incluye cualquier concepto adeudado por el vendedor, el cual será retenido de la venta.</p>
                    <p>6. **Garantía de Venta:** Si un plan no recibe oferentes en el plazo de 48hs, la plataforma absorberá el plan, abonando el precio mínimo al vendedor y garantizando la liquidación.</p>
                </CardContent>
              </Card>
            </div>
          </div>
           {selectedPlan && (
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Realizar Oferta</AlertDialogTitle>
                        <AlertDialogDescription>
                            Estás ofertando por el plan #{selectedPlan.plan.orderId} del grupo {selectedPlan.group.id}.
                            La oferta actual es de <strong>USD {formatCurrency(selectedPlan.currentBid)}</strong>.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <div className="py-4 space-y-6">
                        <div className="flex items-center justify-center space-x-2">
                            <Switch id="autobid-switch-auction" checked={isAutoBid} onCheckedChange={setIsAutoBid} />
                            <Label htmlFor="autobid-switch-auction" className='flex items-center gap-2'><Bot className="h-5 w-5" /> Oferta Automática</Label>
                        </div>

                        {isAutoBid ? (
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="max-bid-amount">Mi oferta máxima (USD)</Label>
                                    <Input 
                                        id="max-bid-amount" 
                                        type="number" 
                                        value={maxBidAmount}
                                        onChange={(e) => setMaxBidAmount(parseFloat(e.target.value))}
                                        placeholder={`Mayor a ${formatCurrency(selectedPlan.currentBid)}`} 
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="increment-amount">Incremento automático (USD)</Label>
                                    <Input 
                                        id="increment-amount" 
                                        type="number" 
                                        value={incrementAmount}
                                        onChange={(e) => setIncrementAmount(parseFloat(e.target.value))}
                                        placeholder={`Mínimo ${formatCurrency(minIncrement)}`} 
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        Mínimo sugerido (50% de la alícuota): USD {formatCurrency(minIncrement)}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <Label htmlFor="bid-amount">Mi oferta (USD)</Label>
                                <Input 
                                    id="bid-amount" 
                                    type="number" 
                                    value={bidAmount}
                                    onChange={(e) => setBidAmount(parseFloat(e.target.value))}
                                    placeholder={`Mínimo ${formatCurrency(selectedPlan.currentBid + minIncrement)}`} 
                                />
                                <p className="text-xs text-muted-foreground">
                                    La oferta mínima es de USD {formatCurrency(selectedPlan.currentBid + minIncrement)}
                                </p>
                            </div>
                        )}
                    </div>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction onClick={handleConfirmBid}>Confirmar Oferta</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            )}
      </AlertDialog>
    </div>
  );
}
