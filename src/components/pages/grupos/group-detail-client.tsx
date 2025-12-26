'use client';

import { useState } from 'react';
import type { Group, UserPlan, FeePayment } from '@/lib/definitions';
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DollarSign, HandCoins, Landmark, Eye } from "lucide-react";
import { FeeReceiptDialog } from './fee-receipt-dialog';
import { Badge } from '@/components/ui/badge';

export function GroupDetailClient({ group, plan }: { group: Group, plan: UserPlan | undefined }) {
  const [showAllFees, setShowAllFees] = useState(false);
  const [selectedFee, setSelectedFee] = useState<FeePayment | null>(null);
  
  const fees = plan?.payments || [];
  
  const feesToShow = showAllFees ? fees : fees.slice(0, 5);

  const statusConfig = {
    'Pagado': 'bg-green-100 text-green-800',
    'Pendiente': 'bg-yellow-100 text-yellow-800',
    'Vencido': 'bg-red-100 text-red-800',
  };

  return (
    <div className="container mx-auto px-0">
      <PageHeader
        title={`Detalle del Grupo: USD ${group.capital.toLocaleString('en-US')}`}
        description={`Tu dashboard personalizado para el grupo ID ${group.id}.`}
      />
      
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
                  </CardHeader>
                  <CardContent>
                      <div className="space-y-4">
                          { group.id === '2025052200001' && 
                            <>
                                <div className="flex justify-between items-center"><div>Mes 1: <Badge variant="outline">ORDEN ID: 3 (Licitación)</Badge></div><span className="text-sm text-muted-foreground">15/06/2024</span></div>
                                <div className="flex justify-between items-center"><div>Mes 2: <Badge variant="outline">ORDEN ID: 9 (Sorteo)</Badge></div><span className="text-sm text-muted-foreground">15/07/2024</span></div>
                            </>
                          }
                          { group.id !== '2025052200001' && <p className="text-sm text-muted-foreground">Aún no hay adjudicaciones en este grupo.</p>}
                      </div>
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
                     {plan && (
                      <div className="text-sm">
                          <div className="text-muted-foreground">ORDEN ID:</div>
                          <p className="font-mono font-bold text-primary">{plan.orderId}</p>
                      </div>
                     )}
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
      {selectedFee && (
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
