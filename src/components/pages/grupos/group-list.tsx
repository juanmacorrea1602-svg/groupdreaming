import { getOpenGroups } from "@/lib/data";
import { GroupCard } from "@/components/pages/dashboard/group-card";

export function GroupList() {
  const openGroups = getOpenGroups();

  if (openGroups.length === 0) {
    return (
      <div className="text-center py-20 bg-card rounded-lg border">
        <h2 className="text-2xl font-headline">No hay grupos abiertos actualmente.</h2>
        <p className="text-muted-foreground mt-2">¡Sé el primero en crear un nuevo grupo y empezar a invertir!</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {openGroups.map(group => (
        <GroupCard key={group.id} group={group} context="explore" />
      ))}
    </div>
  );
}
