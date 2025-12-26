'use client';

import { groups } from "@/lib/data";
import { GroupCard } from "@/components/pages/dashboard/group-card";

type GroupListProps = {
  capitalFilter: string;
  termFilter: string;
  sortByProgress: boolean;
};

export function GroupList({ capitalFilter, termFilter, sortByProgress }: GroupListProps) {
  
  let filteredGroups = groups.filter(g => g.status === 'Abierto');

  if (capitalFilter !== 'all') {
    filteredGroups = filteredGroups.filter(g => g.capital === Number(capitalFilter));
  }
  if (termFilter !== 'all') {
    filteredGroups = filteredGroups.filter(g => g.term === Number(termFilter));
  }

  if (sortByProgress) {
    filteredGroups.sort((a, b) => (b.members / b.totalMembers) - (a.members / a.totalMembers));
  } else {
    filteredGroups.sort((a, b) => a.id.localeCompare(b.id));
  }

  if (filteredGroups.length === 0) {
    return (
      <div className="text-center py-20 bg-card rounded-lg border">
        <h2 className="text-2xl font-headline">No hay grupos que coincidan con tu búsqueda.</h2>
        <p className="text-muted-foreground mt-2">Intenta cambiar los filtros o crea un nuevo grupo.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredGroups.map(group => (
        <GroupCard key={group.id} group={group} context="explore" />
      ))}
    </div>
  );
}
