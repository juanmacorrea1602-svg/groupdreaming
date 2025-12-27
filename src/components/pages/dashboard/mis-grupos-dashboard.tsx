
'use client';

import { useState } from 'react';
import { getMyGroups } from "@/lib/data";
import { GroupCard } from "@/components/pages/grupos/group-card";
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function MisGruposDashboard() {
  const [showClosed, setShowClosed] = useState(true);
  const myGroups = getMyGroups();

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
          {filteredGroups.map(group => (
            <GroupCard key={group.id} group={group} context="dashboard" />
          ))}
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
