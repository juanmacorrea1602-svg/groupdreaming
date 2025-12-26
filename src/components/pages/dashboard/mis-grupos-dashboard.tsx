'use client';

import { useState } from 'react';
import { getMyGroups } from "@/lib/data";
import { GroupCard } from "./group-card";
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export function MisGruposDashboard() {
  const [showClosed, setShowClosed] = useState(true);
  const myGroups = getMyGroups();

  const filteredGroups = showClosed ? myGroups : myGroups.filter(g => g.status !== 'Cerrado');

  if (myGroups.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-headline">Aún no te has unido a ningún grupo</h2>
        <p className="text-muted-foreground mt-2">Explora los grupos disponibles y comienza a invertir en tu futuro.</p>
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
