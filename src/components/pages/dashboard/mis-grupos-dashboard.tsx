
'use client';

import { useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Users, Calendar, Target, MoreVertical, HandCoins, Landmark, Hourglass, Ticket, DollarSign, Award } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { isValid, parse, differenceInMonths } from 'date-fns';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { Group } from '@/lib/definitions';
import { statusConfig } from '@/lib/definitions';
import { allGroups, allPlans } from '@/lib/data';

export function MisGruposDashboard() {
  const [showClosed, setShowClosed] = useState(true);

  // Correctly filter to show only the groups the user is a member of.
  const myGroupIds = Object.keys(allPlans);
  const myGroups = allGroups.filter(group => myGroupIds.includes(group.id));

  const filteredGroups = showClosed ? myGroups : myGroups.filter(g => g.status !== 'Cerrado');

  if (myGroups.length === 0) {
    return (
      <div className="text-center py-20 bg-card border rounded-lg">
        <h2 className="text-2xl font-headline">Aún no te has unido a ningún grupo</h2>
        <p className="text-muted-foreground mt-2 mb-6">Explora los grupos disponibles y comienza a invertir en tu futuro.</p>
        <Button asChild>
            <Link href="/grupos">Explorar Grupos</Link>
        </Button>
      </div>
    )
  }

  return (
    <>
      <div className="flex justify-end items-center mb-4">
          <div className="flex items-center space-x-2">
              <Switch id="show-closed" checked={showClosed} onCheckedChange={setShowClosed} />
              <Label htmlFor="show-closed">Mostrar grupos cerrados</Label>
          </div>
      </div>
      {filteredGroups.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGroups.map(group => {
            const plan = allPlans[group.id];
            const { capital, id, status, term, members, totalMembers, statusDate, averageFee } = group;
            
            let progress;
            let progressLabel;
            let progressValue;
            let progressMax;

            if (status === 'Activo' && statusDate) {
                const startDate = parse(statusDate, 'dd/MM/yyyy', new Date());
                let monthsElapsed = 0;
                if(isValid(startDate)) {
                    const now = new Date();
                    monthsElapsed = differenceInMonths(now, startDate) + 1; // +1 to include the current month
                    if (monthsElapsed < 0) monthsElapsed = 0;
                    if (monthsElapsed > term) monthsElapsed = term;
                }
                progress = (monthsElapsed / term) * 100;
                progressLabel = "Progreso del Plazo";
                progressValue = monthsElapsed;
                progressMax = term;
            } else {
                progress = (members / totalMembers) * 100;
                progressLabel = "Progreso";
                progressValue = members;
                progressMax = totalMembers;
            }


            const currentStatus = statusConfig[status];
            const StatusIcon = currentStatus.icon;


            return (
                <Card key={id} className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle className="font-headline text-2xl">USD {capital.toLocaleString('es-AR')}</CardTitle>
                                <CardDescription className="font-mono text-xs pt-1">GRUPO ID {id}</CardDescription>
                            </div>
                            <div className="text-right">
                                <Badge variant="outline" className={`font-semibold ${currentStatus.color} border-current`}>
                                    <StatusIcon className="mr-2 h-4 w-4" /> {status}
                                </Badge>
                                {plan?.adjudicationStatus && (
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <div className="flex items-center justify-end mt-2 text-green-600">
                                                    <Award className="h-5 w-5" />
                                                </div>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>{plan.adjudicationStatus} ({plan.adjudicationMethod})</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                )}
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4">
                        <div className="space-y-2">
                            <div className="flex justify-between items-baseline">
                                <span className="text-sm text-muted-foreground flex items-center">{status === 'Activo' ? <Hourglass className="mr-2 h-4 w-4" /> : <Users className="mr-2 h-4 w-4" />}{progressLabel}</span>
                                <span className="text-sm font-medium">{progressValue} / {progressMax} {status === 'Activo' ? 'Cuotas' : 'Miembros'}</span>
                            </div>
                            <Progress value={progress} aria-label={`${progress.toFixed(0)}% completado`} />
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <Target className="h-4 w-4 text-muted-foreground" />
                            <span>Cuota promedio: <strong>USD {averageFee.toLocaleString('es-AR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</strong></span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span>Plazo: <strong>{term} cuotas</strong></span>
                        </div>
                        </div>
                        <div className="text-xs text-muted-foreground flex items-center gap-4">
                        <span>Adjudicación:</span>
                        <TooltipProvider>
                            <div className="flex items-center gap-3">
                            <Tooltip>
                                <TooltipTrigger>
                                <div className="flex items-center gap-1">
                                    <Ticket className="h-4 w-4" />
                                </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                <p>1 por Sorteo</p>
                                </TooltipContent>
                            </Tooltip>
                            <Tooltip>
                                <TooltipTrigger>
                                <div className="flex items-center gap-1">
                                    <HandCoins className="h-4 w-4" />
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
                    <CardFooter>
                        <div className="flex items-center gap-2 w-full">
                            <Button asChild variant="outline" className="flex-1">
                            <Link href={`/grupos/${id}`}>Ver Detalle</Link>
                            </Button>
                            <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                                <span className="sr-only">Más acciones</span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem disabled={status !== 'Activo' || !!plan?.adjudicationStatus}><HandCoins className="mr-2 h-4 w-4" />Licitar</DropdownMenuItem>
                                <DropdownMenuItem disabled={status !== 'Activo'}><DollarSign className="mr-2 h-4 w-4" />Adelantar Cuotas</DropdownMenuItem>
                                <DropdownMenuItem disabled={status === 'Pendiente' || plan?.acquiredViaAuction || !!plan?.adjudicationStatus}><Landmark className="mr-2 h-4 w-4" />Subastar</DropdownMenuItem>
                            </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </CardFooter>
                </Card>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-card rounded-lg border">
          <h2 className="text-xl font-headline">No hay grupos activos o pendientes</h2>
          <p className="text-muted-foreground mt-2">Activa el interruptor para ver tus grupos cerrados.</p>
        </div>
      )}
    </>
  );
}
