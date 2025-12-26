import type { User } from '@/lib/definitions';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck } from 'lucide-react';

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

  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="person portrait"/>
        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
      </Avatar>
      <div>
        <div className="font-semibold text-sm">{user.name}</div>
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
