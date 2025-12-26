'use client';

import { GroupCard } from "@/components/pages/dashboard/group-card";
import type { Group } from "@/lib/definitions";

type GroupListProps = {
  groups: Group[];
};

export function GroupList({ groups }: GroupListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {groups.map(group => (
        <GroupCard key={group.id} group={group} context="explore" />
      ))}
    </div>
  );
}