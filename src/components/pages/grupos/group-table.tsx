
'use client';

import { Group } from '@/lib/definitions';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { getMyGroups } from '@/lib/data';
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
import { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { generateGenericPayments } from '@/lib/data';
import Link from 'next/link';


type GroupTableProps = {
  groups: Group[];
};

export function GroupTable({ groups }: GroupTableProps) {
  const { toast } = useToast();
  const myGroups = getMyGroups();
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState("wallet");
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);

  const handleJoinAttempt = (group: Group) => {
    const activeGroups = myGroups.filter(g => g.status !== 'Cerrado');
    const activeGroupsCount = activeGroups.length;

    if (activeGroupsCount >= 5) {
      toast({
        variant: 'destructive',
        title: 'Límite de grupos alcanzado',
        description: 'Ya eres miembro de 5 grupos activos o pendientes. Los grupos cerrados no cuentan para el límite.',
      });
      return false;
    }

    const totalCapital = activeGroups.reduce((sum, g) => sum + g.capital, 0);
    const newTotalCapital = totalCapital + group.capital;

    if (newTotalCapital > 200000) {
        toast({
            variant: "destructive",
            title: "Límite de capital excedido",
            description: `No puedes unirte. El capital total de tus grupos activos (USD ${totalCapital.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}) más este grupo (USD ${group.capital.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}) excede el límite de USD 200.000.`,
        });
        return false;
    }
    
    setSelectedGroup(group);
    return true;
  };
  
  const onConfirmJoin = () => {
    if (!selectedGroup) return;

    toast({
        title: "¡Suscripción confirmada!",
        description: `Te has unido al grupo ${selectedGroup.id}. La primera cuota se debitará cuando el grupo se active desde ${paymentMethod === 'wallet' ? 'tu Group Dreaming Wallet' : 'tu cuenta bancaria'}.`,
    });
    router.push(`/mis-grupos`);
  }

  const firstFee = selectedGroup ? generateGenericPayments(selectedGroup)[0]?.total || 0 : 0;

  return (
    <AlertDialog onOpenChange={() => setSelectedGroup(null)}>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Capital (USD)</TableHead>
              <TableHead>Plazo</TableHead>
              <TableHead>Cuota Promedio</TableHead>
              <TableHead>Progreso</TableHead>
              <TableHead className="text-right">Acción</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {groups.map((group) => {
              const progress = (group.members / group.totalMembers) * 100;
              return (
                <TableRow key={group.id}>
                  <TableCell className="font-medium">
                    {group.capital.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell>{group.term} cuotas</TableCell>
                  <TableCell>
                    ${group.averageFee.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={progress} className="h-2 w-24" />
                      <span className="text-xs text-muted-foreground w-12 text-right">
                        {Math.round(progress)}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                     <AlertDialogTrigger asChild>
                        <Button size="sm" onClick={() => handleJoinAttempt(group)}>Unirme</Button>
                      </AlertDialogTrigger>
                     <Button size="sm" variant="outline" asChild className="ml-2">
                        <Link href={`/grupos/${group.id}`}>Detalles</Link>
                     </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
      {selectedGroup && (
         <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirmar Suscripción</AlertDialogTitle>
              <AlertDialogDescription className="space-y-4 pt-2">
                <p>Para unirte a <strong>Grupo USD {selectedGroup.capital.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>, debes tener el monto de la primera cuota (aprox. USD {firstFee.toLocaleString('es-AR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}) disponible. Una vez que el grupo se complete, el débito se realizará automáticamente.</p>
                <div className='text-foreground text-left'>
                    <Label className='font-medium'>Seleccionar método de pago para débito automático:</Label>
                    <RadioGroup defaultValue="wallet" className='mt-2 space-y-2' onValueChange={setPaymentMethod}>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="wallet" id={`r-wallet-table`} />
                            <Label htmlFor={`r-wallet-table`}>Group Dreaming Wallet (Saldo disponible: USD 8.500,00)</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="bank" id={`r-bank-table`} />
                            <Label htmlFor={`r-bank-table`}>Cuenta Bancaria (CBU/Alias: **** 1234)</Label>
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
      )}
    </AlertDialog>
  );
}
