'use client';

import { groups } from "@/lib/data";
import { GroupCard } from "@/components/pages/dashboard/group-card";

type GroupListProps = {
  capitalFilter: string;
  termFilter: string;
  sortBy: 'progress' | 'fee_asc' | 'fee_desc' | 'default';
};

export function GroupList({ capitalFilter, termFilter, sortBy }: GroupListProps) {
  
  let filteredGroups = groups.filter(g => g.status === 'Abierto');

  if (capitalFilter !== 'all') {
    filteredGroups = filteredGroups.filter(g => g.capital === Number(capitalFilter));
  }
  if (termFilter !== 'all') {
    filteredGroups = filteredGroups.filter(g => g.term === Number(termFilter));
  }

  switch (sortBy) {
    case 'progress':
      filteredGroups.sort((a, b) => (b.members / b.totalMembers) - (a.members / a.totalMembers));
      break;
    case 'fee_asc':
      filteredGroups.sort((a, b) => a.averageFee - b.averageFee);
      break;
    case 'fee_desc':
      filteredGroups.sort((a, b) => b.averageFee - a.averageFee);
      break;
    case 'default':
    default:
      filteredGroups.sort((a, b) => a.id.localeCompare(b.id));
      break;
  }

  if (filteredGroups.length === 0) {
    return (
      <div className="text-center py-20 bg-card rounded-lg border">
        <h2 className="text-2xl font-headline">No hay grupos que coincidan con tu búsqueda.</h2>
        <p className="text-muted-foreground mt-2">Intenta cambiar los filtros.</p>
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
