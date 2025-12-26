import { PageHeader } from "@/components/shared/page-header";
import { MisGruposDashboard } from "@/components/pages/dashboard/mis-grupos-dashboard";

export default function Home() {
  return (
    <div className="container mx-auto px-0">
      <PageHeader
        title="Mis Grupos"
        description="Aquí puedes ver un resumen de tus grupos, estado y acciones disponibles."
      />
      <MisGruposDashboard />
    </div>
  );
}
