// This is a server component that passes params to the client component.
import { GroupDetailClient } from '@/components/pages/grupos/group-detail-client';

export default function GroupDetailPage({ params }: { params: { id: string } }) {
  const id = params.id;

  // We pass the id to the client component, which will handle data fetching.
  return <GroupDetailClient groupId={id} />;
}
