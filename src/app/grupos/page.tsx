'use client';

import { useState } from 'react';
import { PageHeader } from "@/components/shared/page-header";
import { GroupList } from "@/components/pages/grupos/group-list";
import { CreateGroupDialog } from "@/components/pages/grupos/create-group-dialog";
import { groups } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const capitalOptions = Array.from(new Set(groups.map(g => g.capital))).sort((a, b) => a - b);
const termOptions = Array.from(new Set(groups.map(g => g.term))).sort((a, b) => a - b);

export default function GruposPage() {
  const [capitalFilter, setCapitalFilter] = useState<string>('all');
  const [termFilter, setTermFilter] = useState<string>('all');
  const [sortByProgress, setSortByProgress] = useState<boolean>(false);

  return (
    <div className="container mx-auto px-0">
      <div className="flex flex-col md:flex-row justify-between md:items-start mb-8 gap-4">
        <div>
          <PageHeader
            title="Explorar Grupos"
            description="Encuentra un grupo que se ajuste a tus metas o crea uno nuevo."
          />
        </div>
        <CreateGroupDialog />
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="font-headline text-xl">Filtros y Orden</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
          <div className="space-y-2">
            <Label htmlFor="capital-filter">Capital (USD)</Label>
            <Select value={capitalFilter} onValueChange={setCapitalFilter}>
              <SelectTrigger id="capital-filter">
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                {capitalOptions.map(option => (
                  <SelectItem key={option} value={String(option)}>
                    {option.toLocaleString('en-US')}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="term-filter">Plazo (Cuotas)</Label>
            <Select value={termFilter} onValueChange={setTermFilter}>
              <SelectTrigger id="term-filter">
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                {termOptions.map(option => (
                  <SelectItem key={option} value={String(option)}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center space-x-2 h-10">
            <Switch id="sort-by-progress" checked={sortByProgress} onCheckedChange={setSortByProgress} />
            <Label htmlFor="sort-by-progress">Ordenar por progreso</Label>
          </div>
        </CardContent>
      </Card>
      
      <GroupList capitalFilter={capitalFilter} termFilter={termFilter} sortByProgress={sortByProgress} />
    </div>
  );
}
