
'use client';

import { PageHeader } from "@/components/shared/page-header";
import { MisGruposDashboard } from "@/components/pages/dashboard/mis-grupos-dashboard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Users, Award } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import type { Group, UserPlan } from "@/lib/definitions";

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


export default function MisGruposPage() {
    const myGroups = generateMockGroups();

    const activeGroups = myGroups.filter(g => g.status !== 'Cerrado');
    const totalCapital = activeGroups.reduce((sum, g) => sum + g.capital, 0);
    const adjudications = myGroups.filter(g => {
        const plan = generateMockPlanDetails(g.id);
        return plan?.adjudicationStatus === 'Adjudicado';
    }).length;

    return (
    <div className="container mx-auto px-0">
        <PageHeader title="Mis Grupos" description="Tu centro de control financiero." />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Capital Suscripto (Activo)</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">USD {formatCurrency(totalCapital)}</div>
                    <p className="text-xs text-muted-foreground">de un máximo de USD 200.000</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Grupos Activos/Pendientes</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{activeGroups.length}</div>
                    <p className="text-xs text-muted-foreground">de un máximo de 5</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Planes Adjudicados</CardTitle>
                    <Award className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{adjudications}</div>
                     <p className="text-xs text-muted-foreground">Total de planes con capital recibido</p>
                </CardContent>
            </Card>
        </div>
        
        <MisGruposDashboard />
    </div>
    );
}
