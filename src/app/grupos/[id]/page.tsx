import { getGroupById, getPlanDetails } from '@/lib/data';
import { GroupDetailClient } from '@/components/pages/grupos/group-detail-client';

export default async function GroupDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const group = getGroupById(id);
  const plan = getPlanDetails(id);

  if (!group) {
    return (
      <div className="container mx-auto px-0">
        <h1 className="text-2xl font-bold">Grupo no encontrado</h1>
        <p>El grupo que estás buscando no existe.</p>
      </div>
    );
  }

  return <GroupDetailClient group={group} plan={plan} />;
}
