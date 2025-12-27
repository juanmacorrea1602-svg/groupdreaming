
'use client';

import type { Group } from '@/lib/definitions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Users, Calendar, Target, MoreVertical, HandCoins, Landmark, Hourglass, Ticket, DollarSign, Award } from 'lucide-react';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { isValid, parse, differenceInMonths } from 'date-fns';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { statusConfig } from '@/lib/config';
import { getMyGroups, getPlanDetails } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

type GroupCardProps = {
  group: Group;
  context: 'dashboard' | 'explore';
};

export function GroupCard({ group, context }: GroupCardProps) {
  const { capital, id, status, term, members, totalMembers, statusDate } = group;
  const progress = (members / totalMembers) * 100;
  const currentStatus = statusConfig[status];
  const StatusIcon = currentStatus.icon;
  const myGroups = getMyGroups();
  const { toast } = useToast();
  const plan = context === 'dashboard' ? getPlanDetails(group.id) : undefined;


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
  
  const averageFee = group.averageFee;

  const handleJoinClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const activeGroups = myGroups.filter(g => g.status !== 'Cerrado');
    const activeGroupsCount = activeGroups.length;

    if (activeGroupsCount >= 5) {
      e.preventDefault();
      toast({
        variant: "destructive",
        title: "Límite de grupos alcanzado",
        description: "Ya eres miembro de 5 grupos activos o pendientes. Los grupos cerrados no cuentan para el límite.",
      });
      return;
    }

    const totalCapital = activeGroups.reduce((sum, g) => sum + g.capital, 0);
    const newTotalCapital = totalCapital + group.capital;

    if (newTotalCapital > 200000) {
        e.preventDefault();
        toast({
            variant: "destructive",
            title: "Límite de capital excedido",
            description: `No puedes unirte. El capital total de tus grupos activos (USD ${totalCapital.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}) más este grupo (USD ${group.capital.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}) excede el límite de USD 200.000.`,
        });
    }
  };


  const renderActionButtons = () => {
    if (context === 'explore') {
        return (
          <Button asChild className="w-full">
            <Link href={`/grupos/${id}`} onClick={handleJoinClick}>Ver Detalles y Unirme</Link>
          </Button>
        );
    }
    
    // Dashboard context
    return (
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
    );
  };

  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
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
        {renderActionButtons()}
      </CardFooter>
    </Card>
  );
}
