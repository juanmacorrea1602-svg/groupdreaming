'use client';
import { getGroupById, getPlanDetails } from '@/lib/data';
import { GroupDetailClient } from '@/components/pages/grupos/group-detail-client';
import { use } from 'react';

export default function GroupDetailPage({ params }: { params: { id: string } }) {
  const groupPromise = Promise.resolve(getGroupById(params.id));
  const planPromise = Promise.resolve(getPlanDetails(params.id));

  const group = use(groupPromise);
  const plan = use(planPromise);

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
