import type { User } from '@/lib/definitions';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, User as UserIcon } from 'lucide-react';
import { Avatar, AvatarFallback } from '../ui/avatar';

type UserReliabilityScoreProps = {
  user: User;
};

export function UserReliabilityScore({ user }: UserReliabilityScoreProps) {
  let badgeColor = 'bg-red-100 text-red-800 border-red-200';
  if (user.reliabilityScore > 90) {
    badgeColor = 'bg-green-100 text-green-800 border-green-200';
  } else if (user.reliabilityScore > 75) {
    badgeColor = 'bg-blue-100 text-blue-800 border-blue-200';
  } else if (user.reliabilityScore > 50) {
    badgeColor = 'bg-yellow-100 text-yellow-800 border-yellow-200';
  }

  const anonymizedId = `...${user.id.slice(-6)}`;

  return (
    <div className="flex items-center gap-3">
       <Avatar>
        <AvatarFallback><UserIcon /></AvatarFallback>
      </Avatar>
      <div>
        <div className="font-semibold text-sm">Vendedor {anonymizedId}</div>
        <div className="flex items-center gap-2">
            <Badge variant="outline" className={`font-semibold ${badgeColor}`}>
                <ShieldCheck className="mr-1 h-3 w-3" />
                Ranking: {user.reliabilityScore}
            </Badge>
        </div>
      </div>
    </div>
  );
}
