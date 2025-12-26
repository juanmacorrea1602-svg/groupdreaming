'use client';

import { useParams } from 'next/navigation';
import { getGroupById, getPlanDetails } from '@/lib/data';
import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { HandCoins, Landmark, MinusCircle, DollarSign, Download, PlayCircle, Clock, CheckCircle, CircleSlash, Users, Calendar, Target, Award, Ticket, UserCheck, ShieldQuestion } from 'lucide-react';
import type { FeePayment } from '@/lib/definitions';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { eachMonthOfInterval, format, isValid, parse } from 'date-fns';
import { es } from 'date-fns/locale';

const statusConfig = {
    'Abierto': { color: 'bg-blue-100 text-blue-800 border-blue-200', icon: PlayCircle },
    'Pendiente': { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: Clock },
    'Activo': { color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle },
    'Cerrado': { color: 'bg-gray-100 text-gray-800 border-gray-200', icon: CircleSlash },
};

const formatCurrency = (value: number) => {
    return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}


export default function GroupDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const group = getGroupById(id);
  const plan = getPlanDetails(id);

  if (!group || !plan) {
    return (
        <div className="container mx-auto px-0">
            <PageHeader title="Grupo no encontrado" description="No pudimos encontrar los detalles para este grupo." />
        </div>
    );
  }
  
  const currentStatus = statusConfig[group.status];
  const StatusIcon = currentStatus.icon;

  const paidFees = plan.payments.filter(p => p.status === 'Pagado');
  const capitalPaid = paidFees.reduce((sum, p) => sum + p.alicuota, 0);

  const handleDownloadReceipt = (fee: FeePayment) => {
    alert(`Descargando recibo para la cuota #${fee.feeNumber}... (funcionalidad simulada)`);
  };

  const getAdjudicationMonths = () => {
    if (group.status !== 'Activo' || !group.statusDate) return [];

    const startDate = parse(group.statusDate, 'dd/MM/yyyy', new Date());
    if (!isValid(startDate)) return [];
    
    const now = new Date();
    
    // Ensure start date is not in the future
    if (startDate > now) return [];

    const interval = { start: startDate, end: now };
    return eachMonthOfInterval(interval);
  };

  const adjudicationMonths = getAdjudicationMonths();

  return (
    <div className="container mx-auto px-0 space-y-8">
        <div className="flex justify-between items-start">
            <div>
                 <PageHeader title={`Grupo USD ${group.capital.toLocaleString('en-US')}`} />
                 <span className="font-mono text-xs -mt-8 block text-muted-foreground">ID: {group.id}</span>
            </div>
            <Badge variant="outline" className={`font-semibold text-base mt-4 ${currentStatus.color}`}>
                <StatusIcon className="mr-2 h-5 w-5" /> {group.status}
            </Badge>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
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
                            <div className="font-semibold text-base">{paidFees.length} / {group.term}</div>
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
                     <div className="border-t pt-4 flex gap-2">
                        <Button disabled={group.status !== 'Activo'}><HandCoins className="mr-2 h-4 w-4" /> Licitar</Button>
                        <Button disabled={group.status !== 'Activo'} variant="outline"><DollarSign className="mr-2 h-4 w-4" /> Adelantar Cuotas</Button>
                        <Button disabled={group.status === 'Pendiente'} variant="outline"><Landmark className="mr-2 h-4 w-4" /> Subastar Plan</Button>
                        <Button variant="destructive" className="ml-auto"><MinusCircle className="mr-2 h-4 w-4" /> Dar de Baja</Button>
                     </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-xl">Plan de Cuotas</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="border rounded-lg max-h-[500px] overflow-auto">
                        <Table>
                            <TableHeader className="sticky top-0 bg-muted/95 backdrop-blur-sm">
                                <TableRow>
                                    <TableHead className="w-[80px]">Cuota</TableHead>
                                    <TableHead>Vencimiento</TableHead>
                                    <TableHead>Estado</TableHead>
                                    <TableHead className="text-right">Alícuota</TableHead>
                                    <TableHead className="text-right">G. Admin</TableHead>
                                    <TableHead className="text-right">Seguro</TableHead>
                                    <TableHead className="text-right">Suscripción</TableHead>
                                    <TableHead className="text-right">Mora</TableHead>
                                    <TableHead className="text-right font-bold">Total</TableHead>
                                    <TableHead className="text-center">Recibo</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {plan.payments.map(fee => (
                                    <TableRow key={fee.feeNumber}>
                                        <TableCell className="font-medium">{fee.feeNumber}</TableCell>
                                        <TableCell>{fee.date}</TableCell>
                                        <TableCell>
                                            <Badge variant={fee.status === 'Pagado' ? 'secondary' : fee.status === 'Pendiente' ? 'outline' : 'destructive'}>{fee.status}</Badge>
                                        </TableCell>
                                        <TableCell className="text-right">{formatCurrency(fee.alicuota)}</TableCell>
                                        <TableCell className="text-right">{formatCurrency(fee.gastosAdmin)}</TableCell>
                                        <TableCell className="text-right">{formatCurrency(fee.seguroVida)}</TableCell>
                                        <TableCell className="text-right">{formatCurrency(fee.suscripcion)}</TableCell>
                                        <TableCell className="text-right text-destructive">{fee.mora ? formatCurrency(fee.mora) : '-'}</TableCell>
                                        <TableCell className="text-right font-bold">{formatCurrency(fee.total)}</TableCell>
                                        <TableCell className="text-center">
                                            <Button variant="ghost" size="icon" disabled={fee.status !== 'Pagado'} onClick={() => handleDownloadReceipt(fee)}>
                                                <Download className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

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
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-xl">Historial de Adjudicaciones</CardTitle>
                </CardHeader>
                <CardContent>
                    {adjudicationMonths.length > 0 ? (
                        <div className="space-y-4">
                            {adjudicationMonths.map(month => {
                                const monthString = format(month, 'MMMM yyyy', { locale: es });
                                const historyItem = group.adjudicationHistory?.find(item => item.month.toLowerCase() === monthString.toLowerCase());

                                return (
                                <div key={monthString} className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground capitalize">{monthString}</span>
                                    {historyItem ? (
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-2">
                                                <Badge variant="secondary">#{historyItem.lotteryWinner}</Badge>
                                                <Ticket className="h-4 w-4 text-blue-500" />
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Badge variant="secondary">#{historyItem.bidWinner}</Badge>
                                                <HandCoins className="h-4 w-4 text-green-500" />
                                            </div>
                                        </div>
                                    ) : (
                                        <Badge variant="outline" className="font-normal">Sin adjudicaciones este mes</Badge>
                                    )}
                                </div>
                            )})}
                        </div>
                    ) : (
                         <div className="text-center py-8">
                            <UserCheck className="h-10 w-10 mx-auto text-muted-foreground/50" />
                            <p className="mt-4 text-sm text-muted-foreground">
                                {group.status === 'Activo' ? 'El historial de adjudicaciones aparecerá aquí una vez que comiencen.' : 'Aún no hay adjudicaciones en este grupo.'}
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
