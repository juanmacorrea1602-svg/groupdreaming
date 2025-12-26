'use client';

import { useState, useEffect } from 'react';
import type { Group, UserPlan, FeePayment } from '@/lib/definitions';
import { getGroupById, getPlanDetails } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DollarSign, HandCoins, Landmark, Eye, Loader2 } from "lucide-react";
import { FeeReceiptDialog } from './fee-receipt-dialog';
import { Badge } from '@/components/ui/badge';
import { differenceInMonths, isValid, parse } from 'date-fns';
import Link from 'next/link';

type Adjudication = {
  month: number;
  raffleWinner: number;
  bidWinner: {
    orderId: number;
    installments: number;
  };
};

export function GroupDetailClient({ groupId }: { groupId: string }) {
  const [group, setGroup] = useState<Group | null>(null);
  const [plan, setPlan] = useState<UserPlan | undefined>(undefined);
  const [isMember, setIsMember] = useState(false);
  const [loading, setLoading] = useState(true);

  const [showAllFees, setShowAllFees] = useState(false);
  const [selectedFee, setSelectedFee] = useState<FeePayment | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const groupData = getGroupById(groupId);
    if (groupData) {
      setGroup(groupData);
      
      const userPlan = getPlanDetails(groupId);
      setPlan(userPlan);
      setIsMember(!!userPlan);
    }
    setLoading(false);
  }, [groupId]);

  const handleJoinClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // This is a mock function, in a real scenario you would check against a service
    const myCurrentGroupCount = 4; // Mock value
    if (myCurrentGroupCount >= 5) {
      e.preventDefault();
      toast({
        variant: "destructive",
        title: "Límite de grupos alcanzado",
        description: "Ya eres miembro de 5 grupos. No puedes unirte a más.",
      });
    } else {
        toast({
            title: "¡Suscripción en proceso!",
            description: "Has sido añadido al grupo. Revisa tu panel para confirmarlo.",
        });
        // This is a mock to simulate joining
        setIsMember(true);
        const newPlan = getPlanDetails(groupId) || {
            orderId: Math.floor(Math.random() * (group?.totalMembers || 0)) + 1,
            groupId: groupId,
            userId: 'user-1',
            payments: []
        };
        setPlan(newPlan);
    }
  };

  if (loading) {
    return (
       <div className="container mx-auto px-0 flex justify-center items-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
       </div>
    )
  }

  if (!group) {
    return (
      <div className="container mx-auto px-0">
        <PageHeader title="Grupo no encontrado" description="El grupo que estás buscando no existe o no está disponible."/>
      </div>
    );
  }
  
  const fees = plan?.payments || [];
  const feesToShow = showAllFees ? fees : fees.slice(0, 5);

  const statusConfig = {
    'Pagado': 'bg-green-100 text-green-800',
    'Pendiente': 'bg-yellow-100 text-yellow-800',
    'Vencido': 'bg-red-100 text-red-800',
  };

  const getAdjudicationHistory = (): Adjudication[] => {
    if (group.status !== 'Activo' || !group.statusDate) {
      return [];
    }
  
    const startDate = parse(group.statusDate, 'dd/MM/yyyy', new Date());
    if (!isValid(startDate)) return [];
    
    const now = new Date();
    const monthsElapsed = differenceInMonths(now, startDate);
  
    if (monthsElapsed < 0) return [];
    
    const history: Adjudication[] = [];
    const usedOrderIds: number[] = [];

    for (let i = 0; i < monthsElapsed; i++) {
      const monthNumber = i + 1;
      
      let raffleWinnerOrderId;
      do {
        raffleWinnerOrderId = ((monthNumber * 3) + i) % group.totalMembers + 1;
      } while (usedOrderIds.includes(raffleWinnerOrderId));
      usedOrderIds.push(raffleWinnerOrderId);

      let bidWinnerOrderId;
       do {
        bidWinnerOrderId = ((monthNumber * 5) + i) % group.totalMembers + 1;
      } while (usedOrderIds.includes(bidWinnerOrderId));
      usedOrderIds.push(bidWinnerOrderId);
      
      const bidInstallments = Math.floor(Math.random() * (group.term / 2)) + 1;
  
      history.push({
        month: monthNumber,
        raffleWinner: raffleWinnerOrderId,
        bidWinner: {
          orderId: bidWinnerOrderId,
          installments: bidInstallments
        }
      });
    }
    return history.sort((a,b) => b.month - a.month);
  };

  const adjudicationHistory = getAdjudicationHistory();

  return (
    <div className="container mx-auto px-0">
      <PageHeader
        title={`Detalle del Grupo: USD ${group.capital.toLocaleString('en-US')}`}
        description={isMember ? `Tu dashboard personalizado para el grupo ID ${group.id}.` : `Información general del grupo ID ${group.id}.`}
      />
      
      {isMember && plan ? (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
              <Card>
                  <CardHeader>
                      <CardTitle className="font-headline">Plan de Cuotas</CardTitle>
                      <CardDescription>Desglose de tus próximas cuotas.</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <Table>
                          <TableHeader>
                              <TableRow>
                                  <TableHead>Cuota</TableHead>
                                  <TableHead>Fecha</TableHead>
                                  <TableHead>Estado</TableHead>
                                  <TableHead className="text-right">Total</TableHead>
                                  <TableHead className="text-right">Acción</TableHead>
                              </TableRow>
                          </TableHeader>
                          <TableBody>
                              {feesToShow.map((fee) => (
                                  <TableRow key={fee.feeNumber}>
                                      <TableCell>#{fee.feeNumber}</TableCell>
                                      <TableCell>{fee.date}</TableCell>
                                      <TableCell>
                                        <Badge variant="outline" className={statusConfig[fee.status]}>{fee.status}</Badge>
                                      </TableCell>
                                      <TableCell className="text-right font-bold">${fee.total.toFixed(2)}</TableCell>
                                      <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" onClick={() => setSelectedFee(fee)}>
                                          <Eye className="h-4 w-4" />
                                          <span className="sr-only">Ver Recibo</span>
                                        </Button>
                                      </TableCell>
                                  </TableRow>
                              ))}
                          </TableBody>
                      </Table>
                      {fees.length > 5 && (
                        <div className="text-center mt-4">
                            <Button variant="link" onClick={() => setShowAllFees(!showAllFees)}>
                                {showAllFees ? 'Ver menos' : 'Ver plan de cuotas completo'}
                            </Button>
                        </div>
                      )}
                  </CardContent>
              </Card>
              
              {group.status === 'Activo' && (
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Historial de Adjudicaciones</CardTitle>
                        <CardDescription>Ganadores por sorteo y licitación de cada mes.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {adjudicationHistory.length > 0 ? (
                             <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead>Mes</TableHead>
                                    <TableHead>Ganador Sorteo (ID)</TableHead>
                                    <TableHead>Ganador Licitación (ID / Cuotas)</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {adjudicationHistory.map((entry) => (
                                    <TableRow key={entry.month}>
                                      <TableCell className="font-medium">{entry.month}</TableCell>
                                      <TableCell>#{entry.raffleWinner}</TableCell>
                                      <TableCell>#{entry.bidWinner.orderId} ({entry.bidWinner.installments} cuotas)</TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                        ) : (
                            <p className="text-muted-foreground text-sm">Aún no hay adjudicaciones en este grupo.</p>
                        )}
                    </CardContent>
                </Card>
              )}
          </div>

          <div className="lg:col-span-1 space-y-6">
              <Card>
                  <CardHeader>
                      <CardTitle className="font-headline">Tu Plan</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                       <div className="text-sm">
                            <div className="text-muted-foreground">ORDEN ID:</div>
                            <p className="font-mono font-bold text-primary">{plan.orderId}</p>
                        </div>
                       <div className="text-sm">
                          <div className="text-muted-foreground">Estado:</div>
                          <p className="font-bold">Al día</p>
                       </div>
                  </CardContent>
              </Card>
               <Card>
                  <CardHeader>
                      <CardTitle className="font-headline">Acciones Rápidas</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col space-y-3">
                      <Button variant="outline" disabled={group.status !== 'Activo'}><HandCoins className="mr-2 h-4 w-4"/>Licitar</Button>
                      <Button variant="outline" disabled={group.status !== 'Activo'}><DollarSign className="mr-2 h-4 w-4"/>Adelantar Cuotas</Button>
                      <Button disabled={group.status !== 'Activo'}><Landmark className="mr-2 h-4 w-4"/>Publicar en Subasta</Button>
                  </CardContent>
              </Card>
          </div>
        </div>
        ) : (
          <Card className="max-w-lg mx-auto">
              <CardHeader>
                  <CardTitle className="font-headline">Aún no eres miembro de este grupo</CardTitle>
                  <CardDescription>Puedes unirte para empezar a participar en los sorteos y licitaciones.</CardDescription>
              </CardHeader>
              <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-2">
                      <li><span className="font-semibold text-foreground">Capital:</span> ${group.capital.toLocaleString('en-US')}</li>
                      <li><span className="font-semibold text-foreground">Plazo:</span> {group.term} cuotas</li>
                      <li><span className="font-semibold text-foreground">Cuota Promedio:</span> ${group.averageFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</li>
                      <li><span className="font-semibold text-foreground">Miembros actuales:</span> {group.members} / {group.totalMembers}</li>
                  </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" onClick={handleJoinClick} disabled={group.status !== 'Abierto'}>
                  {group.status === 'Abierto' ? 'Unirme al Grupo' : 'El grupo no está abierto para suscripciones'}
                </Button>
              </CardFooter>
          </Card>
        )}

      {selectedFee && group && (
        <FeeReceiptDialog 
            fee={selectedFee}
            group={group}
            isOpen={!!selectedFee}
            onOpenChange={(open) => !open && setSelectedFee(null)}
        />
      )}
    </div>
  );
}

    