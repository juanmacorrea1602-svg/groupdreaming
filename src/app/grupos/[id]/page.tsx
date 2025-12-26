import { getGroupById, getPlanDetails } from '@/lib/data';
import { GroupDetailClient } from '@/components/pages/grupos/group-detail-client';
import { use } from 'react';

export default function GroupDetailPage({ params }: { params: { id: string } }) {
  // `params` can be a promise in newer Next.js versions, but here we can still access it.
  // The promises for data fetching are resolved with `use`.
  const group = use(Promise.resolve(getGroupById(params.id)));
  const plan = use(Promise.resolve(getPlanDetails(params.id)));

  if (!group) {
    return (
      <div className="container mx-auto px-0">
        <h1 className="text-2xl font-bold">Grupo no encontrado</h1>
        <p>El grupo que estás buscando no existe.</p>
      </div>
    );
  }

  // GroupDetailClient remains a client component, receiving data as props.
  return <GroupDetailClient group={group} plan={plan} />;
}
