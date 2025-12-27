
'use client';

import { useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Users, Calendar, Target, MoreVertical, HandCoins, Landmark, Hourglass, Ticket, DollarSign, Award, PlayCircle, Clock, CheckCircle, CircleSlash } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { isValid, parse, differenceInMonths } from 'date-fns';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { Group, UserPlan } from '@/lib/definitions';

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
    'Abierto': { color: 'text-blue-600 bg-blue-50', icon: PlayCircle },
    'Pendiente': { color: 'text-amber-600 bg-amber-50', icon: Clock },
    'Activo': { color: 'text-green-600 bg-green-50', icon: CheckCircle },
    'Cerrado': { color: 'text-gray-600 bg-gray-50', icon: CircleSlash },
};

// Mock data generation - In a real app, this would come from an API
const generateMockGroups = (): Group[] => [
    { id: 'GR-001', capital: 50000, term: 60, status: 'Activo', statusDate: '01/01/2024', members: 120, totalMembers: 120, averageFee: 985.50 },
    { id: 'GR-002', capital: 20000, term: 48, status: 'Pendiente', statusDate: '01/06/2024', members: 90, totalMembers: 96, averageFee: 490.25 },
    { id: 'GR-003', capital: 100000, term: 60, status: 'Cerrado', statusDate: '01/12/2023', members: 120, totalMembers: 120, averageFee: 1950.00 },
    { id: 'GR-004', capital: 75000, term: 50, status: 'Activo', statusDate: '15/03/2024', members: 100, totalMembers: 100, averageFee: 1750.00 },
];

const generateMockPlanDetails = (groupId: string): UserPlan | undefined => {
    const plans: { [key: string]: UserPlan } = {
        'GR-001': { orderId: 42, groupId: 'GR-001', userId: 'user-123', payments: [], adjudicationStatus: 'Adjudicado', adjudicationMethod: 'Sorteo' },
        'GR-002': { orderId: 15, groupId: 'GR-002', userId: 'user-123', payments: [] },
        'GR-004': { orderId: 88, groupId: 'GR-004', userId: 'user-123', payments: [] },
    };
    return plans[groupId];
};

export function MisGruposDashboard() {
  const [showClosed, setShowClosed] = useState(true);
  const myGroups = generateMockGroups();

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
            const plan = generateMockPlanDetails(group.id);
            const { capital, id, status, term, members, totalMembers, statusDate, averageFee } = group;
            const progress = (members / totalMembers) * 100;
            const currentStatus = statusConfig[status];
            const StatusIcon = currentStatus.icon;

            let termProgress = 0;
            let monthsElapsed = 0;
            if (status === 'Activo' && statusDate) {
                const startDate = parse(statusDate, 'dd/MM/yyyy', new Date());
                if(isValid(startDate)) {
                    const now = new Date();
                    monthsElapsed = differenceInMonths(now, startDate);
                    if (monthsElapsed < 0) monthsElapsed = 0;
                    if (monthsElapsed > term) monthsElapsed = term;
                    termProgress = (monthsElapsed / term) * 100;
                }
            }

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
                                                <p>Adjudicado por {plan.adjudicationMethod}</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                )}
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4">
                        {status === 'Activo' ? (
                        <div className="space-y-2">
                            <div className="flex justify-between items-baseline">
                                <span className="text-sm text-muted-foreground flex items-center"><Hourglass className="mr-2 h-4 w-4" />Progreso del Plazo</span>
                                <span className="text-sm font-medium">{monthsElapsed} / {term} Cuotas</span>
                            </div>
                            <Progress value={termProgress} aria-label={`${termProgress.toFixed(0)}% del plazo completado`} />
                        </div>
                        ) : (
                        <div className="space-y-2">
                            <div className="flex justify-between items-baseline">
                                <span className="text-sm text-muted-foreground flex items-center"><Users className="mr-2 h-4 w-4" />Progreso</span>
                                <span className="text-sm font-medium">{members}/{totalMembers} Miembros</span>
                            </div>
                            <Progress value={progress} aria-label={`${progress}% completado`} />
                        </div>
                        )}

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
