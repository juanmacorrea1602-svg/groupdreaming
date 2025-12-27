
'use client';

import { useState } from 'react';
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DollarSign, ArrowDown, ArrowUp, Banknote, CreditCard, Settings, Wallet as WalletIcon, ArrowRight, Shield } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from '@/lib/utils';
import type { Transaction, User } from '@/lib/definitions';
import { formatCurrency } from '@/lib/utils';
import { format, subDays } from 'date-fns';

// Mock data generation
const generateTransactions = (): Transaction[] => {
    const today = new Date();
    return [
        { id: 'tx-1', date: format(today, 'dd/MM/yyyy'), type: 'Pago de Cuota', amount: -985.50, description: 'Cuota #6 - Grupo GR-001' },
        { id: 'tx-2', date: format(subDays(today, 5), 'dd/MM/yyyy'), type: 'Depósito', amount: 2000.00, description: 'Transferencia bancaria' },
        { id: 'tx-3', date: format(subDays(today, 15), 'dd/MM/yyyy'), type: 'Comisión', amount: -50.00, description: 'Comisión de subasta - Plan #23' },
        { id: 'tx-4', date: format(subDays(today, 32), 'dd/MM/yyyy'), type: 'Pago de Cuota', amount: -985.50, description: 'Cuota #5 - Grupo GR-001' },
        { id: 'tx-5', date: format(subDays(today, 40), 'dd/MM/yyyy'), type: 'Adjudicación', amount: 50000.00, description: 'Capital Grupo GR-001' },
    ];
};

const generateCurrentUser = (): User => ({
    id: 'user-123',
    name: 'Juan Perez',
    avatarUrl: '/avatars/01.png',
    wallet: {
        balance: 8500.00,
        transactions: generateTransactions(),
        autoDebit: {
            enabled: true,
            paymentMethod: 'wallet',
        }
    }
});


export default function WalletPage() {
    const user = generateCurrentUser();
    const [autoDebitEnabled, setAutoDebitEnabled] = useState(user.wallet.autoDebit.enabled);
    const [paymentMethod, setPaymentMethod] = useState(user.wallet.autoDebit.paymentMethod);
    const sortedTransactions = [...user.wallet.transactions].sort((a, b) => new Date(b.date.split('/').reverse().join('-')).getTime() - new Date(a.date.split('/').reverse().join('-')).getTime());

    const getTransactionIcon = (type: Transaction['type']) => {
        switch(type) {
            case 'Depósito': return <ArrowDown className="h-4 w-4 text-green-500" />;
            case 'Retiro': return <ArrowUp className="h-4 w-4 text-red-500" />;
            case 'Pago de Cuota': return <CreditCard className="h-4 w-4 text-blue-500" />;
            case 'Comisión': return <DollarSign className="h-4 w-4 text-gray-500" />;
            case 'Adjudicación': return <Banknote className="h-4 w-4 text-purple-500" />;
            case 'Seguro de Caución': return <Shield className="h-4 w-4 text-orange-500" />;
            default: return <DollarSign className="h-4 w-4 text-gray-500" />;
        }
    }

    return (
        <div className="container mx-auto px-0">
            <PageHeader title="Mi Wallet" description="Administra tus fondos y configuraciones de pago." />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-xl">Últimos Movimientos</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <div className="border rounded-lg max-h-[500px] overflow-auto">
                                <Table>
                                    <TableHeader className="sticky top-0 bg-muted/95 backdrop-blur-sm">
                                        <TableRow>
                                            <TableHead className="w-[120px]">Fecha</TableHead>
                                            <TableHead>Descripción</TableHead>
                                            <TableHead className="text-right">Monto (USD)</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {sortedTransactions.map(tx => (
                                            <TableRow key={tx.id}>
                                                <TableCell className="font-medium">{tx.date}</TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-3">
                                                        {getTransactionIcon(tx.type)}
                                                        <div>
                                                            <div className="font-medium">{tx.type}</div>
                                                            <div className="text-xs text-muted-foreground">{tx.description}</div>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell className={cn(
                                                    "text-right font-mono",
                                                    tx.amount > 0 ? "text-green-600" : "text-red-600"
                                                )}>
                                                    {tx.amount > 0 ? '+' : ''}{formatCurrency(tx.amount)}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                             </div>
                        </CardContent>
                         <CardFooter>
                            <Button variant="outline" className="w-full">
                                Ver todos los movimientos <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
                <div className="lg:col-span-1 space-y-8">
                    <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base font-medium">
                                <WalletIcon /> Saldo Disponible
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-4xl font-bold">USD {formatCurrency(user.wallet.balance)}</p>
                        </CardContent>
                        <CardContent className="flex gap-2">
                           <Button variant="secondary" className="w-full">Depositar</Button>
                           <Button variant="ghost" className="w-full hover:bg-white/20">Retirar</Button>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-xl flex items-center gap-2">
                               <Settings className="h-5 w-5" /> Débito Automático
                            </CardTitle>
                            <CardDescription>
                                Configura cómo se pagarán automáticamente tus cuotas mensuales.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between rounded-lg border p-3">
                                <Label htmlFor="auto-debit-switch" className="font-medium">
                                    Activar débito automático
                                </Label>
                                <Switch 
                                    id="auto-debit-switch"
                                    checked={autoDebitEnabled}
                                    onCheckedChange={setAutoDebitEnabled}
                                />
                            </div>
                            
                            <RadioGroup 
                                value={paymentMethod}
                                onValueChange={(value) => setPaymentMethod(value as 'wallet' | 'bank')}
                                disabled={!autoDebitEnabled}
                            >
                                <Label className="text-muted-foreground">Fuente de pago principal</Label>
                                <div className="space-y-2 mt-2">
                                    <div className={cn("flex items-center space-x-2 rounded-md border p-3", !autoDebitEnabled && "opacity-50")}>
                                        <RadioGroupItem value="wallet" id="r-wallet" />
                                        <Label htmlFor="r-wallet" className="flex-1 cursor-pointer">
                                            Group Dreaming Wallet
                                            <span className="block text-xs text-muted-foreground">Usar saldo disponible</span>
                                        </Label>
                                    </div>
                                    <div className={cn("flex items-center space-x-2 rounded-md border p-3", !autoDebitEnabled && "opacity-50")}>
                                        <RadioGroupItem value="bank" id="r-bank" />
                                        <Label htmlFor="r-bank" className="flex-1 cursor-pointer">
                                            Cuenta Bancaria
                                            <span className="block text-xs text-muted-foreground">CBU/Alias: **** 1234</span>
                                        </Label>
                                    </div>
                                </div>
                            </RadioGroup>
                             <Button disabled={
                                autoDebitEnabled === user.wallet.autoDebit.enabled &&
                                paymentMethod === user.wallet.autoDebit.paymentMethod
                             }>Guardar Cambios</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
