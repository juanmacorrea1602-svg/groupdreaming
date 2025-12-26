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
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { getMyGroups } from '@/lib/data';

type GroupTableProps = {
  groups: Group[];
};

export function GroupTable({ groups }: GroupTableProps) {
  const { toast } = useToast();
  const myGroups = getMyGroups();

  const handleJoinClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const activeGroupsCount = myGroups.filter(g => g.status !== 'Cerrado').length;
    if (activeGroupsCount >= 5) {
      e.preventDefault();
      toast({
        variant: 'destructive',
        title: 'Límite de grupos alcanzado',
        description: 'Ya eres miembro de 5 grupos activos o pendientes. Los grupos cerrados no cuentan para el límite.',
      });
    }
  };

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
                  {group.capital.toLocaleString('en-US')}
                </TableCell>
                <TableCell>{group.term} cuotas</TableCell>
                <TableCell>
                  ${group.averageFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Progress value={progress} className="h-2" />
                    <span className="text-xs text-muted-foreground w-12 text-right">
                      {Math.round(progress)}%
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild size="sm">
                    <Link href={`/grupos/${group.id}`} onClick={handleJoinClick}>
                      Unirme
                    </Link>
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
