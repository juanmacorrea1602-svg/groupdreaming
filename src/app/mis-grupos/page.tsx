
'use client';

import { PageHeader } from "@/components/shared/page-header";
import { MisGruposDashboard } from "@/components/pages/dashboard/mis-grupos-dashboard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Users, Award } from "lucide-react";
import { getMyGroups, getPlanDetails } from "@/lib/data";

const formatCurrency = (value: number) => {
    return value.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}


export default function MisGruposPage() {
    const myGroups = getMyGroups();

    const activeGroups = myGroups.filter(g => g.status !== 'Cerrado');
    const totalCapital = activeGroups.reduce((sum, g) => sum + g.capital, 0);
    const adjudications = myGroups.filter(g => {
        const plan = getPlanDetails(g.id);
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
                    <p className="text-xs text-muted-foreground">de un máximo de USD 150.000</p>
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
