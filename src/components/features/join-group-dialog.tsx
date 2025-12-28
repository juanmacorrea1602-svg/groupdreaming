
'use client';

import { useState } from 'react';
import type { Group } from '@/lib/definitions';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { allGroups, allPlans } from '@/lib/data';

interface JoinGroupDialogProps {
    group: Group;
    children: React.ReactNode;
    onJoinSuccess: (groupId: string) => void;
}

export function JoinGroupDialog({ group, children, onJoinSuccess }: JoinGroupDialogProps) {
    const { toast } = useToast();
    const [isOpen, setIsOpen] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState("wallet");

    const handleJoinAttempt = () => {
        // In a real app, this would come from an API
        const myGroupIds = Object.keys(allPlans);
        const myGroups = allGroups.filter(g => myGroupIds.includes(g.id));
        const activeAndPendingGroups = myGroups.filter(g => g.status !== 'Cerrado');
        
        if (activeAndPendingGroups.length >= 5) {
            toast({
                variant: 'destructive',
                title: 'Límite de grupos alcanzado',
                description: 'Ya eres miembro de 5 grupos activos o pendientes. Los grupos cerrados no cuentan para el límite.',
            });
            return;
        }

        const totalCapital = activeAndPendingGroups.reduce((sum, g) => sum + g.capital, 0);
        const newTotalCapital = totalCapital + group.capital;

        if (newTotalCapital > 150000) {
            toast({
                variant: "destructive",
                title: "Límite de capital excedido",
                description: `No puedes unirte. El capital total de tus grupos activos (USD ${totalCapital.toLocaleString('es-AR')}) más este grupo (USD ${group.capital.toLocaleString('es-AR')}) excede el límite de USD 150.000.`,
            });
            return;
        }
        
        setIsOpen(true);
    };

    const onConfirmJoin = () => {
        setIsOpen(false);
        onJoinSuccess(group.id);
    }

    const firstFee = group.averageFee;

    return (
        <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
            <div onClick={handleJoinAttempt}>
                {children}
            </div>
            {isOpen && (
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Confirmar Suscripción</AlertDialogTitle>
                    <AlertDialogDescription asChild>
                        <div className="space-y-4 pt-2">
                            <p>Para unirte a <strong>Grupo USD {group.capital.toLocaleString('es-AR')}</strong>, debes tener el monto de la primera cuota (aprox. USD {firstFee.toLocaleString('es-AR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}) disponible. Una vez que el grupo se complete, el débito se realizará automáticamente.</p>
                            <div className='text-foreground text-left'>
                                <Label className='font-medium'>Seleccionar método de pago para débito automático:</Label>
                                <RadioGroup defaultValue="wallet" className='mt-2 space-y-2' onValueChange={setPaymentMethod}>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="wallet" id={`r-wallet-${group.id}`} />
                                        <Label htmlFor={`r-wallet-${group.id}`}>Group Dreaming Wallet (Saldo disponible: USD 8.500,00)</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="bank" id={`r-bank-${group.id}`} />
                                        <Label htmlFor={`r-bank-${group.id}`}>Cuenta Bancaria (CBU/Alias: **** 1234)</Label>
                                    </div>
                                </RadioGroup>
                            </div>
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
    )
}
