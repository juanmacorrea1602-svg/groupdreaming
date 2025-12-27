
'use client';

import { useParams, useRouter } from 'next/navigation';
import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { HandCoins, Landmark, MinusCircle, DollarSign, Download, Clock, CheckCircle, Users, Calendar, Target, Award, Ticket, ShieldQuestion, CircleSlash, Eye, Bot, AlertTriangle, PlayCircle } from 'lucide-react';
import type { FeePayment, Group, UserPlan, AdjudicationHistory } from '@/lib/definitions';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { format, isValid, parse, subMonths, addMonths } from 'date-fns';
import { es } from 'date-fns/locale';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { JoinGroupDialog } from '@/components/features/join-group-dialog';
import { formatCurrency } from '@/lib/utils';

// Mock data generation
const allGroups: Group[] = [
    { id: 'GR-001', capital: 50000, term: 60, status: 'Activo', statusDate: '01/01/2024', members: 120, totalMembers: 120, averageFee: 985.50, adjudicationHistory: generateAdjudicationHistory('01/01/2024', 6) },
    { id: 'GR-002', capital: 20000, term: 48, status: 'Pendiente', statusDate: '01/06/2024', members: 90, totalMembers: 96, averageFee: 490.25 },
    { id: 'GR-003', capital: 100000, term: 60, status: 'Cerrado', statusDate: '01/12/2023', members: 120, totalMembers: 120, averageFee: 1950.00 },
    { id: 'GR-004', capital: 75000, term: 50, status: 'Activo', statusDate: '15/03/2024', members: 100, totalMembers: 100, averageFee: 1750.00, adjudicationHistory: generateAdjudicationHistory('15/03/2024', 4) },
    { id: 'GR-005', capital: 10000, term: 24, status: 'Abierto', statusDate: '01/07/2024', members: 10, totalMembers: 48, averageFee: 510.00 },
];

const allPlans: { [key: string]: UserPlan } = {
    'GR-001': { orderId: 42, groupId: 'GR-001', userId: 'user-123', payments: generatePayments(60, 50000, 6), adjudicationStatus: 'Adjudicado', adjudicationMethod: 'Sorteo' },
    'GR-002': { orderId: 15, groupId: 'GR-002', userId: 'user-123', payments: generatePayments(48, 20000, 0) },
    'GR-004': { orderId: 88, groupId: 'GR-004', userId: 'user-123', payments: generatePayments(50, 75000, 4), adjudicationStatus: 'Pendiente de Garantía', adjudicationMethod: 'Licitación' },
};

function generatePayments(term: number, capital: number, paidCount: number): FeePayment[] {
    const alicuota = capital / term;
    return Array.from({ length: term }, (_, i) => {
        const feeNumber = i + 1;
        const date = format(addMonths(new Date(2024, 0, 15), i), 'dd/MM/yyyy');
        const status = i < paidCount ? 'Pagado' : 'Pendiente';
        const gastosAdmin = alicuota * 0.1;
        const seguroVida = (capital - (i * alicuota)) * 0.0009;
        const suscripcion = i < term * 0.25 ? (capital * 0.03) / (term * 0.25) : 0;
        const total = alicuota + gastosAdmin + seguroVida + suscripcion;
        return { feeNumber, date, status, alicuota, gastosAdmin, seguroVida, suscripcion, total };
    });
}

function generateAdjudicationHistory(startDateStr: string, months: number): AdjudicationHistory[] {
    const startDate = parse(startDateStr, 'dd/MM/yyyy', new Date());
    return Array.from({ length: months }, (_, i) => {
        const monthDate = addMonths(startDate, i);
        return {
            month: format(monthDate, 'MMMM yyyy', { locale: es }),
            lotteryWinner: Math.floor(Math.random() * 120) + 1,
            lotterySubstitute1: Math.floor(Math.random() * 120) + 1,
            lotterySubstitute2: Math.floor(Math.random() * 120) + 1,
            bidWinner: Math.floor(Math.random() * 120) + 1,
            bidSubstitute: Math.floor(Math.random() * 120) + 1,
        };
    });
}

function generateGenericPayments(group: Group): FeePayment[] {
    return generatePayments(group.term, group.capital, 0);
}

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
    'Abierto': { color: 'text-blue-600 bg-blue-50', icon: PlayCircle },
    'Pendiente': { color: 'text-amber-600 bg-amber-50', icon: Clock },
    'Activo': { color: 'text-green-600 bg-green-50', icon: CheckCircle },
    'Cerrado': { color: 'text-gray-600 bg-gray-50', icon: CircleSlash },
};


export default function GroupDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const id = params.id as string;
  const [bidInstallments, setBidInstallments] = useState([1]);
  const [selectedFees, setSelectedFees] = useState<number[]>([]);
  const [selectedFeeDetail, setSelectedFeeDetail] = useState<FeePayment | null>(null);
  const [isAutoBid, setIsAutoBid] = useState(false);
  const [maxBidInstallments, setMaxBidInstallments] = useState(1);


  const group = allGroups.find(g => g.id === id);
  const plan = allPlans[id]; // This will be undefined if user is not a member

  if (!group) {
    return (
        <div className="container mx-auto px-0">
            <PageHeader title="Grupo no encontrado" description="No pudimos encontrar los detalles para este grupo." />
        </div>
    );
  }
  
  const currentStatus = statusConfig[group.status];
  const StatusIcon = currentStatus.icon;

  const paidFees = plan?.payments.filter(p => p.status === 'Pagado') || [];
  const pendingFees = plan?.payments.filter(p => p.status === 'Pendiente') || [];
  const capitalPaid = paidFees?.reduce((sum, p) => sum + p.alicuota, 0) || 0;
  const remainingInstallments = group.term - paidFees.length;
  const pureInstallment = group.capital / group.term;
  const bidAmount = bidInstallments[0] * pureInstallment;
  
  const advancedFeesToPay = pendingFees.filter(fee => selectedFees.includes(fee.feeNumber));
  const advancedTotalOriginal = advancedFeesToPay.reduce((sum, fee) => sum + fee.total, 0);
  const advancedTotalDiscount = advancedFeesToPay.reduce((sum, fee) => sum + fee.gastosAdmin + fee.seguroVida, 0);
  const advancedFinalAmount = advancedTotalOriginal - advancedTotalDiscount;

  const handleDownloadReceipt = (fee: FeePayment) => {
    toast({
        title: 'Recibo generado',
        description: `Se ha generado el recibo para la cuota #${fee.feeNumber}.`,
    });
  };

  const genericPayments = !plan ? generateGenericPayments(group) : [];

  const handleJoinSuccess = (groupId: string) => {
    toast({
        title: "¡Suscripción confirmada!",
        description: `Te has unido al grupo ${groupId}. Cuando el grupo se complete, recibirás una notificación.`,
    });
    router.push('/?newGroupId=' + groupId);
  }
  
  const handleConfirmBid = () => {
    if (isAutoBid) {
        if (maxBidInstallments < 1 || maxBidInstallments > remainingInstallments) {
            toast({
                variant: 'destructive',
                title: "Valor inválido",
                description: `El número máximo de cuotas debe estar entre 1 y ${remainingInstallments}.`,
            });
            return;
        }
         toast({
            title: "Licitación Automática configurada",
            description: `El sistema ofertará por ti hasta un máximo de ${maxBidInstallments} cuotas. ¡Mucha suerte!`,
        });
    } else {
        toast({
            title: "Oferta de licitación enviada",
            description: `Has ofertado ${bidInstallments[0]} cuotas por un total de USD ${formatCurrency(bidAmount)}. ¡Mucha suerte!`,
        });
    }
    // Simulate being outbid after a few seconds
    setTimeout(() => {
        toast({
            variant: "destructive",
            title: "¡Tu oferta ha sido superada!",
            description: `Alguien ha ofertado más de ${bidInstallments[0]} cuotas en el Grupo ${group.id}.`,
        });
    }, 8000);
  }
  
  const handleFeeSelection = (feeNumber: number, checked: boolean | 'indeterminate') => {
      if (checked) {
          setSelectedFees(prev => [...prev, feeNumber]);
      } else {
          setSelectedFees(prev => prev.filter(id => id !== feeNumber));
      }
  }

  const handleConfirmAdvancePayment = () => {
      if (selectedFees.length === 0) {
          toast({
              variant: 'destructive',
              title: "Ninguna cuota seleccionada",
              description: "Por favor, selecciona al menos una cuota para adelantar.",
          });
          return;
      }

      toast({
          title: "Pago adelantado procesado",
          description: `Se ha procesado el débito de ${selectedFees.length} cuota(s) por un total de USD ${formatCurrency(advancedFinalAmount)}.`,
      });
      setSelectedFees([]);
  }
  
  const handleConfirmAuction = () => {
    toast({
        title: "Plan listado para subasta",
        description: `Tu plan en el Grupo ${group.id} ha sido publicado en el mercado secundario.`
    });
  }
  
  const handleConfirmCancellation = () => {
    toast({
        title: "Baja de plan procesada",
        description: `Has solicitado la baja de tu plan en el Grupo ${group.id}.`
    });
  }

  const isAuctionDisabled = group.status === 'Pendiente' || plan?.acquiredViaAuction || !!plan?.adjudicationStatus;

  // Example data for auction dialog
  const capitalAportadoEjemplo = capitalPaid || 5000; // Use real data if available
  const moraEjemplo = 0;
  const cuotasVencidasEjemplo = 0;
  const precioBaseEjemplo = capitalAportadoEjemplo - moraEjemplo - cuotasVencidasEjemplo;
  const comisionVentaEjemplo = precioBaseEjemplo * 0.02 * 1.21;
  const liquidacionMinimaEjemplo = precioBaseEjemplo - comisionVentaEjemplo;

  // Example data for cancellation dialog
  const penalidadRescisionEjemplo = capitalAportadoEjemplo * 0.05 * 1.21;
  const comisionCompraPendienteEjemplo = plan?.acquiredViaAuction ? (capitalAportadoEjemplo * 0.02 * 1.21) : 0;
  const montoARecibirEjemplo = capitalAportadoEjemplo - penalidadRescisionEjemplo - comisionCompraPendienteEjemplo;


  const auctionButton = (
    <AlertDialog>
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className="inline-block">
                       <AlertDialogTrigger asChild>
                            <Button variant="outline" disabled={isAuctionDisabled}>
                                <Landmark className="mr-2 h-4 w-4" /> Subastar Plan
                            </Button>
                        </AlertDialogTrigger>
                    </div>
                </TooltipTrigger>
                {isAuctionDisabled && (
                    <TooltipContent>
                        {plan?.adjudicationStatus 
                            ? <p>Un plan adjudicado no puede ser subastado.</p>
                            : plan?.acquiredViaAuction 
                                ? <p>Los planes adquiridos en subasta no pueden ser revendidos.</p>
                                : <p>Las subastas solo están disponibles en grupos activos.</p>
                        }
                    </TooltipContent>
                )}
            </Tooltip>
        </TooltipProvider>
        <AlertDialogContent className="max-w-lg">
            <AlertDialogHeader>
                <AlertDialogTitle>¿Estás seguro de que quieres subastar tu plan?</AlertDialogTitle>
                <AlertDialogDescription>
                   Tu plan se publicará en el mercado secundario. Para garantizar una venta transparente, la plataforma calcula un <strong>Precio Base</strong>. Este es el punto de partida para las ofertas.
                </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="text-sm space-y-3 rounded-lg border bg-background p-4 mt-4">
                <h4 className="font-semibold text-foreground">Ejemplo de Cálculo del Precio Base:</h4>
                <div className="flex justify-between"><span>Capital aportado (Alícuotas Puras):</span> <span className="font-medium">+ USD {formatCurrency(capitalAportadoEjemplo)}</span></div>
                <div className="flex justify-between"><span>Cuotas Vencidas:</span> <span className="font-medium">- USD {formatCurrency(cuotasVencidasEjemplo)}</span></div>
                <div className="flex justify-between"><span>Intereses por Mora:</span> <span className="font-medium">- USD {formatCurrency(moraEjemplo)}</span></div>
                <Separator />
                <div className="flex justify-between font-bold text-foreground"><span>Precio Base (Punto de partida):</span> <span>USD {formatCurrency(precioBaseEjemplo)}</span></div>
            </div>
            <div className="text-sm space-y-3 rounded-lg border bg-background p-4">
                <h4 className="font-semibold text-foreground">Ejemplo de Liquidación Mínima (si se vende al Precio Base):</h4>
                <div className="flex justify-between"><span>Precio Base de Venta:</span> <span className="font-medium">+ USD {formatCurrency(precioBaseEjemplo)}</span></div>
                <div className="flex justify-between"><span>Comisión por Venta (2% + IVA):</span> <span className="font-medium">- USD {formatCurrency(comisionVentaEjemplo)}</span></div>
                <Separator />
                <div className="flex justify-between font-bold text-foreground"><span>Monto a Recibir (Estimado):</span> <span>USD {formatCurrency(liquidacionMinimaEjemplo)}</span></div>
            </div>
            <div className="text-sm text-muted-foreground pt-2">
                Los compradores ofertarán a partir del Precio Base. Esta acción es irreversible una vez que se confirma la subasta.
            </div>
            <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={handleConfirmAuction}>Confirmar y Subastar</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
  );
  
  const cancellationButton = (
    <AlertDialog>
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className="ml-auto">
                        <AlertDialogTrigger asChild>
                            <Button variant="destructive" disabled={!!plan?.adjudicationStatus}>
                                <MinusCircle className="mr-2 h-4 w-4" /> Dar de Baja
                            </Button>
                        </AlertDialogTrigger>
                    </div>
                </TooltipTrigger>
                {plan?.adjudicationStatus && (
                    <TooltipContent>
                        <p>Un plan que ya ha sido adjudicado no puede darse de baja.</p>
                    </TooltipContent>
                )}
            </Tooltip>
        </TooltipProvider>
        <AlertDialogContent className="max-w-lg">
            <AlertDialogHeader>
                <AlertDialogTitle className="flex items-center gap-2"><AlertTriangle className="text-destructive" /> ¿Estás seguro de que quieres dar de baja tu plan?</AlertDialogTitle>
            </AlertDialogHeader>
            <div>
                Esta acción es irreversible. El capital que aportaste en <strong>alícuotas puras</strong> será retenido y se te devolverá al finalizar el plazo original del grupo, con los descuentos correspondientes.
            </div>
            <div className="text-sm space-y-3 rounded-lg border bg-background p-4 mt-4">
                <h4 className="font-semibold text-foreground">Ejemplo de Liquidación Final (Estimado):</h4>
                <div className="flex justify-between"><span>Capital aportado (Alícuotas Puras):</span> <span className="font-medium">+ USD {formatCurrency(capitalAportadoEjemplo)}</span></div>
                <div className="flex justify-between"><span>Penalidad por Rescisión (5% + IVA):</span> <span className="font-medium">- USD {formatCurrency(penalidadRescisionEjemplo)}</span></div>
                {plan?.acquiredViaAuction && (
                    <div className="flex justify-between"><span>Comisión de Compra Pendiente:</span> <span className="font-medium">- USD {formatCurrency(comisionCompraPendienteEjemplo)}</span></div>
                )}
                <Separator />
                <div className="flex justify-between font-bold text-foreground"><span>Monto a Recibir (al final del plazo):</span> <span>USD {formatCurrency(montoARecibirEjemplo)}</span></div>
            </div>
            <div className="text-sm text-muted-foreground pt-2">
               Recibirás la liquidación final en tu wallet una vez que el grupo haya finalizado.
            </div>
            <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={handleConfirmCancellation} className="bg-destructive hover:bg-destructive/90">Confirmar Baja</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
  );

  const isBidDisabled = group.status !== 'Activo' || !!plan?.adjudicationStatus;

  const bidButton = (
      <Button disabled={isBidDisabled}><HandCoins className="mr-2 h-4 w-4" /> Licitar</Button>
  );
  
  const handleApproveGuarantee = () => {
    toast({
        title: "¡Felicitaciones! Garantía Aprobada",
        description: `Has sido adjudicado en el grupo ${group.id}. El capital está disponible en tu wallet.`
    })
  }

  return (
    <div className="container mx-auto px-0 space-y-8">
        <div className="flex justify-between items-start">
            <div>
                 <PageHeader title={`Grupo USD ${group.capital.toLocaleString('es-AR', {minimumFractionDigits: 0, maximumFractionDigits: 0})}`} />
                 <span className="font-mono text-xs -mt-8 block text-muted-foreground">ID: {group.id}</span>
            </div>
            <Badge variant="outline" className={`font-semibold text-base mt-4 ${currentStatus.color}`}>
                <StatusIcon className="mr-2 h-5 w-5" /> {group.status}
            </Badge>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            {plan ? (
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-xl">Mi Plan</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div className="space-y-1">
                                <div className="text-muted-foreground">N° de Orden</div>
                                <div className="font-semibold text-base">{plan.orderId}</div>
                            </div>
                            <div className="space-y-1">
                                <div className="text-muted-foreground">Cuotas Pagadas</div>
                                <div className="font-semibold text-base">{paidFees?.length} / {group.term}</div>
                            </div>
                            <div className="space-y-1">
                                <div className="text-muted-foreground">Capital Aportado</div>
                                <div className="font-semibold text-base">USD {formatCurrency(capitalPaid)}</div>
                            </div>
                            <div className="space-y-1">
                                <div className="text-muted-foreground">Adjudicación</div>
                                <div className="font-semibold text-base flex items-center">
                                    {plan.adjudicationStatus ? (
                                        <>
                                        <Award className="h-4 w-4 mr-2 text-green-600" />
                                        <span>{plan.adjudicationMethod}</span>
                                        </>
                                    ) : (
                                        <>
                                            <ShieldQuestion className="h-4 w-4 mr-2 text-yellow-600" />
                                            <span>Pendiente</span>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="border-t pt-4 flex items-center gap-2">
                             <AlertDialog>
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <div className="inline-block">
                                                <AlertDialogTrigger asChild>
                                                    {bidButton}
                                                </AlertDialogTrigger>
                                            </div>
                                        </TooltipTrigger>
                                        {isBidDisabled && (
                                            <TooltipContent>
                                                {group.status !== 'Activo' 
                                                    ? <p>Solo puedes licitar en grupos activos.</p>
                                                    : <p>No puedes licitar en un plan que ya ha sido adjudicado.</p>
                                                }
                                            </TooltipContent>
                                        )}
                                    </Tooltip>
                                </TooltipProvider>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                    <AlertDialogTitle>Licitar para Adjudicación</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        {isAutoBid
                                            ? 'Configura tu oferta máxima y el sistema pujará por ti automáticamente, una cuota a la vez, hasta alcanzar tu límite.'
                                            : 'Selecciona la cantidad de cuotas que deseas adelantar para realizar tu oferta. La oferta más alta del mes gana.'
                                        }
                                    </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    
                                    <div className="py-4 space-y-6">
                                        <div className="flex items-center justify-center space-x-2">
                                            <Switch id="autobid-switch" checked={isAutoBid} onCheckedChange={setIsAutoBid} />
                                            <Label htmlFor="autobid-switch" className='flex items-center gap-2'><Bot className="h-5 w-5" /> Licitación Automática</Label>
                                        </div>

                                        {isAutoBid ? (
                                             <div className="text-center space-y-2">
                                                <Label htmlFor="max-bid" className="text-sm text-muted-foreground">N° máximo de cuotas a ofertar</Label>
                                                <Input 
                                                    id="max-bid"
                                                    type="number"
                                                    value={maxBidInstallments}
                                                    onChange={(e) => setMaxBidInstallments(parseInt(e.target.value, 10))}
                                                    min={1}
                                                    max={remainingInstallments}
                                                    className="w-40 mx-auto text-center text-xl font-bold"
                                                />
                                                <div className="text-xs text-muted-foreground">Tu oferta máxima será de USD {formatCurrency(maxBidInstallments * pureInstallment)}</div>
                                            </div>
                                        ) : (
                                            <div className="text-center">
                                                <div className="text-sm text-muted-foreground">Oferta Total</div>
                                                <div className="text-3xl font-bold">USD {formatCurrency(bidAmount)}</div>
                                                <div className="text-xs text-muted-foreground">({bidInstallments[0]} cuotas de USD {formatCurrency(pureInstallment)})</div>
                                            </div>
                                        )}

                                        {!isAutoBid && (
                                            <Slider
                                                defaultValue={[1]}
                                                value={bidInstallments}
                                                onValueChange={setBidInstallments}
                                                min={1}
                                                max={remainingInstallments}
                                                step={1}
                                            />
                                        )}
                                    </div>
                                    
                                    <AlertDialogFooter>
                                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                    <AlertDialogAction onClick={handleConfirmBid}>Confirmar Oferta</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button disabled={group.status !== 'Activo' || pendingFees.length === 0} variant="outline"><DollarSign className="mr-2 h-4 w-4" /> Adelantar Cuotas</Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent className="max-w-2xl">
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Adelantar Cuotas</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            Selecciona las cuotas pendientes que deseas pagar. Al adelantar, se bonifican los gastos administrativos y el seguro de vida.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <div className="grid grid-cols-2 gap-6 max-h-[400px]">
                                        <ScrollArea className="h-full col-span-1 pr-4">
                                            <div className="space-y-2">
                                                {pendingFees.map(fee => (
                                                    <div key={fee.feeNumber} className="flex items-center space-x-3 rounded-md border p-3">
                                                        <Checkbox 
                                                            id={`fee-${fee.feeNumber}`} 
                                                            checked={selectedFees.includes(fee.feeNumber)}
                                                            onCheckedChange={(checked) => handleFeeSelection(fee.feeNumber, checked)}
                                                        />
                                                        <div className="flex justify-between w-full">
                                                            <Label htmlFor={`fee-${fee.feeNumber}`} className="font-medium">
                                                                Cuota #{fee.feeNumber}
                                                                <span className="block text-xs text-muted-foreground">Vence: {fee.date}</span>
                                                            </Label>
                                                            <div className="text-right">
                                                                <span className="font-semibold">USD {formatCurrency(fee.total)}</span>
                                                                <span className="block text-xs text-muted-foreground">Alicuota: {formatCurrency(fee.alicuota)}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </ScrollArea>
                                        <div className="col-span-1 bg-muted/50 rounded-lg p-4 flex flex-col justify-between">
                                            <div>
                                                <h4 className="font-semibold mb-4 text-lg">Resumen de Pago</h4>
                                                <div className="space-y-2 text-sm">
                                                    <div className="flex justify-between">
                                                        <span>Cuotas seleccionadas:</span>
                                                        <span className="font-medium">{selectedFees.length}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span>Monto original:</span>
                                                        <span className="font-medium">USD {formatCurrency(advancedTotalOriginal)}</span>
                                                    </div>
                                                    <div className="flex justify-between text-green-600">
                                                        <span>Descuento (G. Admin + Seguro):</span>
                                                        <span className="font-medium">- USD {formatCurrency(advancedTotalDiscount)}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                <Separator className="my-4" />
                                                <div className="flex justify-between text-xl font-bold">
                                                    <span>Total a Pagar:</span>
                                                    <span>USD {formatCurrency(advancedFinalAmount)}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel onClick={() => setSelectedFees([])}>Cancelar</AlertDialogCancel>
                                        <AlertDialogAction onClick={handleConfirmAdvancePayment}>Confirmar Pago</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                            {auctionButton}
                            {cancellationButton}
                            {plan?.adjudicationStatus === 'Pendiente de Garantía' && (
                                <Button onClick={handleApproveGuarantee} className="bg-green-600 hover:bg-green-700">Aprobar Garantía (Sim)</Button>
                            )}
                        </div>
                    </CardContent>
                </Card>
            ) : (
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-xl">¿Listo para unirte?</CardTitle>
                        <CardDescription>Confirma tu suscripción para asegurar tu lugar en este grupo.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <JoinGroupDialog group={group} onJoinSuccess={handleJoinSuccess}>
                            <Button size="lg" className="w-full">Unirme al Grupo</Button>
                        </JoinGroupDialog>
                    </CardContent>
                </Card>
            )}
            
            <AlertDialog open={!!selectedFeeDetail} onOpenChange={(open) => !open && setSelectedFeeDetail(null)}>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-xl">{plan ? "Mi Plan de Cuotas" : "Plan de Cuotas General"}</CardTitle>
                        {!plan && <CardDescription>Este es un ejemplo de cómo sería tu plan de cuotas en este grupo.</CardDescription>}
                    </CardHeader>
                    <CardContent>
                        <div className="border rounded-lg max-h-[500px] overflow-auto">
                            <Table>
                                <TableHeader className="sticky top-0 bg-muted/95 backdrop-blur-sm">
                                    <TableRow>
                                        <TableHead className="w-[80px]">Cuota</TableHead>
                                        {plan && <TableHead className="min-w-[100px]">Vencimiento</TableHead>}
                                        <TableHead className="min-w-[100px]">Estado</TableHead>
                                        <TableHead className="text-right font-bold min-w-[120px]">Total</TableHead>
                                        <TableHead className="text-center w-[250px]">Info Adjudicación</TableHead>
                                        {plan && <TableHead className="text-center">Acciones</TableHead>}
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {(plan?.payments || genericPayments).map(fee => {
                                        let adjudicationInfo = null;
                                        if (plan && group.status === 'Activo' && group.adjudicationHistory) {
                                            const feeDate = parse(fee.date, 'dd/MM/yyyy', new Date());
                                            if (isValid(feeDate)) {
                                                const monthString = format(feeDate, 'MMMM yyyy', { locale: es }).toLowerCase();
                                                const historyItem = group.adjudicationHistory.find(item => item.month.toLowerCase() === monthString);
                                                if (historyItem) {
                                                    adjudicationInfo = (
                                                        <div className="flex items-center justify-center gap-4">
                                                            <div className="flex items-center gap-1">
                                                                <TooltipProvider>
                                                                    <Tooltip>
                                                                        <TooltipTrigger><Ticket className="h-4 w-4 text-blue-500" /></TooltipTrigger>
                                                                        <TooltipContent><p>Sorteo</p></TooltipContent>
                                                                    </Tooltip>
                                                                </TooltipProvider>
                                                                <Badge variant="secondary">#{historyItem.lotteryWinner}</Badge>
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <TooltipProvider>
                                                                    <Tooltip>
                                                                        <TooltipTrigger><HandCoins className="h-4 w-4 text-green-500" /></TooltipTrigger>
                                                                        <TooltipContent><p>Licitación</p></TooltipContent>
                                                                    </Tooltip>
                                                                </TooltipProvider>
                                                                <Badge variant="secondary">#{historyItem.bidWinner}</Badge>
                                                            </div>
                                                        </div>
                                                    );
                                                }
                                            }
                                        }

                                        return (
                                        <TableRow key={fee.feeNumber}>
                                            <TableCell className="font-medium">{fee.feeNumber}</TableCell>
                                            {plan && <TableCell>{fee.date}</TableCell>}
                                            <TableCell>
                                                <Badge variant={fee.status === 'Pagado' ? 'secondary' : fee.status === 'Pendiente' ? 'outline' : 'destructive'}>{fee.status}</Badge>
                                            </TableCell>
                                            <TableCell className="text-right font-bold">{formatCurrency(fee.total)}</TableCell>
                                            <TableCell className="text-center">
                                                {adjudicationInfo || <span className="text-xs text-muted-foreground">-</span>}
                                            </TableCell>
                                            {plan && (
                                                <TableCell className="text-center">
                                                    <AlertDialogTrigger asChild>
                                                        <Button variant="outline" size="sm" onClick={() => setSelectedFeeDetail(fee)}>
                                                            <Eye className="mr-2 h-4 w-4"/>
                                                            Detalle
                                                        </Button>
                                                    </AlertDialogTrigger>
                                                </TableCell>
                                            )}
                                        </TableRow>
                                    )})
                                    }
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
                 {selectedFeeDetail && (
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Detalle de Cuota #{selectedFeeDetail.feeNumber}</AlertDialogTitle>
                            <AlertDialogDescription>
                                Composición de la cuota con vencimiento el {selectedFeeDetail.date}.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <div className="py-4 space-y-2">
                             <div className="flex justify-between items-center text-sm">
                                <span className="text-muted-foreground">Alícuota Pura</span>
                                <span>+ USD {formatCurrency(selectedFeeDetail.alicuota)}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-muted-foreground">Gastos Administrativos</span>
                                <span>+ USD {formatCurrency(selectedFeeDetail.gastosAdmin)}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-muted-foreground">Seguro de Vida</span>
                                <span>+ USD {formatCurrency(selectedFeeDetail.seguroVida)}</span>
                            </div>
                             <div className="flex justify-between items-center text-sm">
                                <span className="text-muted-foreground">Derecho de Suscripción</span>
                                <span>+ USD {formatCurrency(selectedFeeDetail.suscripcion)}</span>
                            </div>
                            {selectedFeeDetail.mora && selectedFeeDetail.mora > 0 && (
                                <div className="flex justify-between items-center text-sm text-destructive">
                                    <span className="text-destructive">Intereses por Mora</span>
                                    <span>+ USD {formatCurrency(selectedFeeDetail.mora)}</span>
                                </div>
                            )}
                            <Separator className="my-2" />
                             <div className="flex justify-between items-center font-bold text-base">
                                <span>Total de la Cuota</span>
                                <span>USD {formatCurrency(selectedFeeDetail.total)}</span>
                            </div>
                        </div>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cerrar</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDownloadReceipt(selectedFeeDetail)}>
                                <Download className="mr-2 h-4 w-4" />
                                Generar Cupón / Recibo
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                )}
            </AlertDialog>

        </div>
        <div className="lg:col-span-1 space-y-8">
            <Card>
                 <CardHeader>
                    <CardTitle className="font-headline text-xl">Info del Grupo</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                    <div className="flex items-center justify-between">
                        <span className="text-muted-foreground flex items-center gap-2"><Users className="h-4 w-4" /> Miembros</span>
                        <span className="font-medium">{group.members} / {group.totalMembers}</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-muted-foreground flex items-center gap-2"><Calendar className="h-4 w-4" /> Plazo</span>
                        <span className="font-medium">{group.term} cuotas</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-muted-foreground flex items-center gap-2"><Target className="h-4 w-4" /> Cuota Promedio</span>
                        <span className="font-medium">USD {formatCurrency(group.averageFee)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-muted-foreground flex items-center gap-2"><Award className="h-4 w-4" /> Adjudicaciones</span>
                         <TooltipProvider>
                            <div className="flex items-center gap-3">
                            <Tooltip>
                                <TooltipTrigger>
                                <div className="flex items-center gap-1 font-medium">
                                    <Ticket className="h-4 w-4" /> 1/mes
                                </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                <p>1 por Sorteo</p>
                                </TooltipContent>
                            </Tooltip>
                            <Tooltip>
                                <TooltipTrigger>
                                <div className="flex items-center gap-1 font-medium">
                                    <HandCoins className="h-4 w-4" /> 1/mes
                                </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                <p>1 por Licitación</p>
                                </TooltipContent>
                            </Tooltip>
                            </div>
                        </TooltipProvider>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
