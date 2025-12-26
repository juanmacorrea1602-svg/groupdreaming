import { PageHeader } from "@/components/shared/page-header";
import { GroupList } from "@/components/pages/grupos/group-list";
import { CreateGroupDialog } from "@/components/pages/grupos/create-group-dialog";

export default function GruposPage() {
  return (
    <div className="container mx-auto px-0">
      <div className="flex justify-between items-start mb-8">
        <div>
          <PageHeader
            title="Explorar Grupos"
            description="Encuentra un grupo que se ajuste a tus metas o crea uno nuevo."
          />
        </div>
        <CreateGroupDialog />
      </div>
      <GroupList />
    </div>
  );
}
