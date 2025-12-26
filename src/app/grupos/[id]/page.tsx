import { getGroupById, getPlanDetails } from '@/lib/data';
import { GroupDetailClient } from '@/components/pages/grupos/group-detail-client';

// This is a server component, so we can make it async and fetch data directly.
export default function GroupDetailPage({ params }: { params: { id: string } }) {
  const id = params.id;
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

  // We pass the fetched data as props to the client component.
  return <GroupDetailClient group={group} plan={plan} />;
}
