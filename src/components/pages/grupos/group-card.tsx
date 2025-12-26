'use client';

import { useState } from 'react';
import type { Group } from '@/lib/definitions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Users, Calendar, Target, Hourglass, Ticket, HandCoins } from 'lucide-react';
import Link from 'next/link';
import { isValid, parse, differenceInMonths } from 'date-fns';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { getMyGroups } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { statusConfig } from '@/lib/config';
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
import { useRouter } from 'next/navigation';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';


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
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState("wallet");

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
  
  const averageFee = group.capital / group.term;

  const handleJoin = () => {
    const activeGroups = myGroups.filter(g => g.status !== 'Cerrado');
    const activeGroupsCount = activeGroups.length;

    if (activeGroupsCount >= 5) {
      toast({
        variant: "destructive",
        title: "Límite de grupos alcanzado",
        description: "Ya eres miembro de 5 grupos activos o pendientes. Los grupos cerrados no cuentan para el límite.",
      });
      return false;
    }

    const totalCapital = activeGroups.reduce((sum, g) => sum + g.capital, 0);
    const newTotalCapital = totalCapital + group.capital;

    if (newTotalCapital > 150000) {
        toast({
            variant: "destructive",
            title: "Límite de capital excedido",
            description: `No puedes unirte. El capital total de tus grupos activos (USD ${totalCapital.toLocaleString()}) más este grupo (USD ${group.capital.toLocaleString()}) excede el límite de USD 150,000.`,
        });
        return false;
    }
    return true;
  };
  
  const onConfirmJoin = () => {
    if (handleJoin()) {
        router.push(`/grupos/${id}`);
    }
  }


  const renderActionButtons = () => {
    if (context === 'explore') {
      return (
        <AlertDialog>
          <AlertDialogTrigger asChild>
             <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Unirme al Grupo</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirmar Suscripción</AlertDialogTitle>
              <AlertDialogDescription className="space-y-4">
                <p>Para unirte, debes tener el monto de la primera cuota disponible en tu wallet o un método de pago válido configurado. Una vez que el grupo se complete, el débito se realizará automáticamente.</p>
                <div className='text-foreground text-left'>
                    <Label className='font-medium'>Seleccionar método de pago para débito automático:</Label>
                    <RadioGroup defaultValue="wallet" className='mt-2 space-y-2' onValueChange={setPaymentMethod}>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="wallet" id={`r-wallet-${id}`} />
                            <Label htmlFor={`r-wallet-${id}`}>Sinergia Wallet (Saldo disponible: USD 8,500.00)</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="bank" id={`r-bank-${id}`} />
                            <Label htmlFor={`r-bank-${id}`}>Cuenta Bancaria (CBU/Alias: **** 1234)</Label>
                        </div>
                    </RadioGroup>
                </div>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={onConfirmJoin}>Confirmar y Unirme</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      );
    }
    
    // Dashboard context
    return (
      <Button asChild className="w-full">
        <Link href={`/grupos/${id}`}>Ver Detalle</Link>
      </Button>
    );
  };

  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="font-headline text-2xl">USD {capital.toLocaleString('en-US')}</CardTitle>
                <CardDescription className="font-mono text-xs pt-1">GRUPO ID {id}</CardDescription>
            </div>
            <Badge variant="outline" className={`font-semibold ${currentStatus.color}`}>
                <StatusIcon className="mr-2 h-4 w-4" /> {status}
            </Badge>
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
            <span>Cuota promedio: <strong>USD {averageFee.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</strong></span>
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
