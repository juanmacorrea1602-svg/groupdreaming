'use client';

import type { Group } from '@/lib/definitions';
import type { SortKey, SortDirection } from '@/app/grupos/page';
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
import { ArrowUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';

type GroupTableProps = {
  groups: Group[];
  onSort: (key: SortKey) => void;
  sortConfig: { key: SortKey; direction: SortDirection } | null;
};

const SortableHeader = ({
  sortKey,
  label,
  onSort,
  sortConfig,
}: {
  sortKey: SortKey;
  label: string;
  onSort: (key: SortKey) => void;
  sortConfig: GroupTableProps['sortConfig'];
}) => {
  const isSorted = sortConfig?.key === sortKey;
  const direction = sortConfig?.direction;

  return (
    <TableHead>
      <Button variant="ghost" onClick={() => onSort(sortKey)} className="-ml-4 h-8">
        {label}
        <ArrowUpDown
          className={cn(
            'ml-2 h-4 w-4 text-muted-foreground/50',
            isSorted && 'text-foreground'
          )}
        />
      </Button>
    </TableHead>
  );
};

export function GroupTable({ groups, onSort, sortConfig }: GroupTableProps) {
  const { toast } = useToast();
  const myGroups = getMyGroups();

  const handleJoinClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (myGroups.length >= 5) {
      e.preventDefault();
      toast({
        variant: 'destructive',
        title: 'Límite de grupos alcanzado',
        description: 'Ya eres miembro de 5 grupos. No puedes unirte a más.',
      });
    }
  };

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <SortableHeader sortKey="capital" label="Capital (USD)" onSort={onSort} sortConfig={sortConfig} />
            <SortableHeader sortKey="term" label="Plazo" onSort={onSort} sortConfig={sortConfig} />
            <SortableHeader sortKey="averageFee" label="Cuota Promedio" onSort={onSort} sortConfig={sortConfig} />
            <SortableHeader sortKey="progress" label="Progreso" onSort={onSort} sortConfig={sortConfig} />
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
