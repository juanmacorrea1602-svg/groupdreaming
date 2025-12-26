'use client';

import { useState } from 'react';
import { getGroupById, getPlanDetails } from "@/lib/data";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DollarSign, HandCoins, Landmark } from "lucide-react";

export default function GroupDetailPage({ params }: { params: { id: string } }) {
  const [showAllFees, setShowAllFees] = useState(false);
  
  const group = getGroupById(params.id);
  const plan = getPlanDetails(params.id);

  if (!group) {
    notFound();
  }
  
  const fees = Array.from({ length: group.term }, (_, i) => ({
    month: i + 1,
    alicuota: (group.capital / group.term).toFixed(2),
    gastosAdmin: ((group.capital / group.term) * 0.10 * 1.21).toFixed(2),
    seguro: ((group.capital * (1 - (i/group.term))) * 0.0009).toFixed(2),
    suscripcion: i < group.term * 0.25 ? ((group.capital * 0.03 * 1.21) / (group.term * 0.25)).toFixed(2) : '0.00',
    total: 0
  }));
  
  fees.forEach(fee => {
      fee.total = (parseFloat(fee.alicuota) + parseFloat(fee.gastosAdmin) + parseFloat(fee.seguro) + parseFloat(fee.suscripcion));
  });
  
  const feesToShow = showAllFees ? fees : fees.slice(0, 5);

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
                                <TableHead className="text-right">Alícuota</TableHead>
                                <TableHead className="text-right">G. Admin</TableHead>
                                <TableHead className="text-right">Seguro</TableHead>
                                <TableHead className="text-right">Suscripción</TableHead>
                                <TableHead className="text-right">Total</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {feesToShow.map((fee) => (
                                <TableRow key={fee.month}>
                                    <TableCell>#{fee.month}</TableCell>
                                    <TableCell className="text-right">${fee.alicuota}</TableCell>
                                    <TableCell className="text-right">${fee.gastosAdmin}</TableCell>
                                    <TableCell className="text-right">${fee.seguro}</TableCell>
                                    <TableCell className="text-right">${fee.suscripcion}</TableCell>
                                    <TableCell className="text-right font-bold">${fee.total.toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <div className="text-center mt-4">
                        <Button variant="link" onClick={() => setShowAllFees(!showAllFees)}>
                            {showAllFees ? 'Ver menos' : 'Ver plan de cuotas completo'}
                        </Button>
                    </div>
                </CardContent>
            </Card>
            
            {group.status === 'Activo' && (
              <Card>
                  <CardHeader>
                      <CardTitle className="font-headline">Historial de Adjudicaciones</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <div className="space-y-4">
                          <div className="flex justify-between items-center"><div>Mes 1: <Badge variant="outline">ORDEN ID: ORD-003-C (Licitación)</Badge></div><span className="text-sm text-muted-foreground">15/06/2024</span></div>
                          <div className="flex justify-between items-center"><div>Mes 2: <Badge variant="outline">ORDEN ID: ORD-009-G (Sorteo)</Badge></div><span className="text-sm text-muted-foreground">15/07/2024</span></div>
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
                    <Button variant="outline" disabled={group.status === 'Pendiente'}><DollarSign className="mr-2 h-4 w-4"/>Adelantar Cuotas</Button>
                    <Button disabled={group.status === 'Pendiente'}><Landmark className="mr-2 h-4 w-4"/>Publicar en Subasta</Button>
                </CardContent>
            </Card>
        </div>

      </div>
    </div>
  );
}
