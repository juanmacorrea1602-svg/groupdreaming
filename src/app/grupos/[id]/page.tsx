import { getGroupById, getPlanDetails } from "@/lib/data";
import { notFound } from "next/navigation";
import { GroupDetailClient } from "@/components/pages/grupos/group-detail-client";

export default function GroupDetailPage({ params }: { params: { id: string } }) {
  const group = getGroupById(params.id);
  const plan = getPlanDetails(params.id);

  if (!group) {
    notFound();
  }

  return <GroupDetailClient group={group} plan={plan} />;
}
