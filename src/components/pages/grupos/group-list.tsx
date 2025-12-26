'use client';

import { groups } from "@/lib/data";
import { GroupCard } from "@/components/pages/dashboard/group-card";

type GroupListProps = {
  capitalFilters: number[];
  termFilters: number[];
  feeRangeFilters: { min: number, max: number }[];
  sortBy: 'progress' | 'fee_asc' | 'fee_desc' | 'default';
};

export function GroupList({ capitalFilters, termFilters, feeRangeFilters, sortBy }: GroupListProps) {
  
  let filteredGroups = groups.filter(g => g.status === 'Abierto');

  if (capitalFilters.length > 0) {
    filteredGroups = filteredGroups.filter(g => capitalFilters.includes(g.capital));
  }
  if (termFilters.length > 0) {
    filteredGroups = filteredGroups.filter(g => termFilters.includes(g.term));
  }

  if (feeRangeFilters.length > 0) {
    filteredGroups = filteredGroups.filter(g => 
        feeRangeFilters.some(range => g.averageFee >= range.min && g.averageFee <= range.max)
    );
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
