import { getMyGroups } from "@/lib/data";
import { GroupCard } from "./group-card";

export function MisGruposDashboard() {
  const myGroups = getMyGroups();

  if (myGroups.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-headline">Aún no te has unido a ningún grupo</h2>
        <p className="text-muted-foreground mt-2">Explora los grupos disponibles y comienza a invertir en tu futuro.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {myGroups.map(group => (
        <GroupCard key={group.id} group={group} context="dashboard" />
      ))}
    </div>
  );
}
