
'use client';

import type { Group } from "@/lib/definitions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Users, Calendar, Target, HandCoins, Hourglass, Ticket, PlayCircle, Clock, CheckCircle, CircleSlash } from 'lucide-react';
import Link from 'next/link';
import { isValid, parse, differenceInMonths } from 'date-fns';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { JoinGroupDialog } from "@/components/features/join-group-dialog";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

type GroupListProps = {
  groups: Group[];
};

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
    'Abierto': { color: 'text-blue-600 bg-blue-50', icon: PlayCircle },
    'Pendiente': { color: 'text-amber-600 bg-amber-50', icon: Clock },
    'Activo': { color: 'text-green-600 bg-green-50', icon: CheckCircle },
    'Cerrado': { color: 'text-gray-600 bg-gray-50', icon: CircleSlash },
};


export function GroupList({ groups }: GroupListProps) {
  const router = useRouter();
  const { toast } = useToast();
  
  const handleJoinSuccess = (groupId: string) => {
    toast({
        title: "¡Suscripción confirmada!",
        description: `Te has unido al grupo ${groupId}. La primera cuota se debitará cuando el grupo se active.`,
    });
    router.push(`/mis-grupos`);
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {groups.map(group => {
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
                <div className="flex w-full items-center gap-2">
                    <JoinGroupDialog group={group} onJoinSuccess={() => handleJoinSuccess(group.id)}>
                        <Button className="w-full">Unirme</Button>
                    </JoinGroupDialog>
                    <Button variant="outline" asChild>
                        <Link href={`/grupos/${group.id}`}>Detalles</Link>
                    </Button>
                </div>
            </CardFooter>
            </Card>
        )
      })}
    </div>
  );
}
