
'use client';

import { useState } from 'react';
import type { Group, FeePayment } from '@/lib/definitions';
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
import { format, addMonths } from 'date-fns';

interface JoinGroupDialogProps {
    group: Group;
    children: React.ReactNode;
    onJoinSuccess: (groupId: string) => void;
}

// Mock data generation - In a real app, this would come from an API
const generateMockMyGroups = (): Group[] => [
    { id: 'GR-001', capital: 50000, term: 60, status: 'Activo', statusDate: '01/01/2024', members: 120, totalMembers: 120, averageFee: 985.50 },
    { id: 'GR-002', capital: 20000, term: 48, status: 'Pendiente', statusDate: '01/06/2024', members: 90, totalMembers: 96, averageFee: 490.25 },
];

function generateGenericPayments(group: Group): FeePayment[] {
    const alicuota = group.capital / group.term;
    return Array.from({ length: group.term }, (_, i) => {
        const feeNumber = i + 1;
        const date = format(addMonths(new Date(2024, 0, 15), i), 'dd/MM/yyyy');
        const status = 'Pendiente';
        const gastosAdmin = alicuota * 0.1;
        const seguroVida = (group.capital - (i * alicuota)) * 0.0009;
        const suscripcion = i < group.term * 0.25 ? (group.capital * 0.03) / (group.term * 0.25) : 0;
        const total = alicuota + gastosAdmin + seguroVida + suscripcion;
        return { feeNumber, date, status, alicuota, gastosAdmin, seguroVida, suscripcion, total };
    });
}


export function JoinGroupDialog({ group, children, onJoinSuccess }: JoinGroupDialogProps) {
    const { toast } = useToast();
    const myGroups = generateMockMyGroups();
    const [isOpen, setIsOpen] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState("wallet");

    const handleJoinAttempt = () => {
        const activeGroups = myGroups.filter(g => g.status !== 'Cerrado');
        const activeGroupsCount = activeGroups.length;

        if (activeGroupsCount >= 5) {
            toast({
                variant: 'destructive',
                title: 'Límite de grupos alcanzado',
                description: 'Ya eres miembro de 5 grupos activos o pendientes. Los grupos cerrados no cuentan para el límite.',
            });
            return;
        }

        const totalCapital = activeGroups.reduce((sum, g) => sum + g.capital, 0);
        const newTotalCapital = totalCapital + group.capital;

        if (newTotalCapital > 200000) {
            toast({
                variant: "destructive",
                title: "Límite de capital excedido",
                description: `No puedes unirte. El capital total de tus grupos activos (USD ${totalCapital.toLocaleString('es-AR')}) más este grupo (USD ${group.capital.toLocaleString('es-AR')}) excede el límite de USD 200.000.`,
            });
            return;
        }
        
        setIsOpen(true);
    };

    const onConfirmJoin = () => {
        setIsOpen(false);
        onJoinSuccess(group.id);
    }

    const firstFee = generateGenericPayments(group)[0]?.total || 0;

    return (
        <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
            <div onClick={handleJoinAttempt}>
                {children}
            </div>
            {isOpen && (
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Confirmar Suscripción</AlertDialogTitle>
                    <AlertDialogDescription className="space-y-4 pt-2">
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
