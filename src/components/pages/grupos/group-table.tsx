
'use client';

import type { Group } from '@/lib/definitions';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { JoinGroupDialog } from '@/components/features/join-group-dialog';


type GroupTableProps = {
  groups: Group[];
};

export function GroupTable({ groups }: GroupTableProps) {
  const { toast } = useToast();
  const router = useRouter();

  const handleJoinSuccess = (groupId: string) => {
    toast({
        title: "¡Suscripción confirmada!",
        description: `Te has unido al grupo ${groupId}. La primera cuota se debitará cuando el grupo se active.`,
    });
    router.push(`/mis-grupos`);
  }

  return (
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Capital (USD)</TableHead>
              <TableHead>Plazo</TableHead>
              <TableHead>Cuota Promedio</TableHead>
              <TableHead>Progreso</TableHead>
              <TableHead className="text-right">Acción</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {groups.map((group) => {
              const progress = (group.members / group.totalMembers) * 100;
              return (
                <TableRow key={group.id}>
                  <TableCell className="font-medium">
                    {group.capital.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell>{group.term} cuotas</TableCell>
                  <TableCell>
                    ${group.averageFee.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={progress} className="h-2 w-24" />
                      <span className="text-xs text-muted-foreground w-12 text-right">
                        {Math.round(progress)}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                     <JoinGroupDialog group={group} onJoinSuccess={() => handleJoinSuccess(group.id)}>
                        <Button size="sm">Unirme</Button>
                     </JoinGroupDialog>
                     <Button size="sm" variant="outline" asChild className="ml-2">
                        <Link href={`/grupos/${group.id}`}>Detalles</Link>
                     </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
  );
}
