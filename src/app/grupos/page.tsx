
'use client';

import { useState } from 'react';
import { PageHeader } from "@/components/shared/page-header";
import { GroupList } from "@/components/pages/grupos/group-list";
import { groups } from '@/lib/data';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { LayoutGrid, List } from 'lucide-react';
import { GroupTable } from '@/components/pages/grupos/group-table';
import type { Group } from '@/lib/definitions';
import { cn } from '@/lib/utils';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export type SortKey = 'capital' | 'term' | 'averageFee' | 'progress';

type ViewMode = 'card' | 'list';

export default function GruposPage() {
  const [sortKey, setSortKey] = useState<SortKey | null>('progress');
  const [viewMode, setViewMode] = useState<ViewMode>('card');


  const handleClearFilters = () => {
    setSortKey('progress');
  };
  
  let filteredGroups: Group[] = groups.filter(g => g.status === 'Abierto');


  if (sortKey) {
    filteredGroups.sort((a, b) => {
      if (sortKey === 'progress') {
        const progressA = a.members / a.totalMembers;
        const progressB = b.members / b.totalMembers;
        return progressB - progressA; // Higher progress first
      }
      return a[sortKey] - b[sortKey];
    });
  }

  return (
    <div className="container mx-auto px-0">
      <div className="flex flex-col md:flex-row justify-between md:items-start mb-8 gap-4">
        <div>
          <PageHeader
            title="Explorar Grupos"
            description="Encuentra un grupo que se ajuste a tus metas."
          />
        </div>
      </div>

      <Card className="mb-8">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="font-headline text-xl">Filtros</CardTitle>
          <Button variant="ghost" onClick={handleClearFilters}>Limpiar filtros</Button>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           <div className="space-y-2 lg:col-span-4">
              <h3 className="font-semibold mb-3">Ordenar por</h3>
              <RadioGroup value={sortKey || ''} onValueChange={(value) => setSortKey(value as SortKey)} className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="progress" id="sort-progress" />
                  <Label htmlFor="sort-progress">Progreso (más avanzados)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="capital" id="sort-capital" />
                  <Label htmlFor="sort-capital">Capital (menor a mayor)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="term" id="sort-term" />
                  <Label htmlFor="sort-term">Plazo (menor a mayor)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="averageFee" id="sort-fee" />
                  <Label htmlFor="sort-fee">Cuota (menor a mayor)</Label>
                </div>
              </RadioGroup>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end mb-4">
          <div className="flex items-center gap-1 rounded-md bg-muted p-1">
              <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setViewMode('card')}
                  className={cn('h-8 w-8 p-1.5', viewMode === 'card' && 'bg-background shadow-sm')}
              >
                  <LayoutGrid className="h-5 w-5" />
                  <span className="sr-only">Vista de Tarjeta</span>
              </Button>
              <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setViewMode('list')}
                  className={cn('h-8 w-8 p-1.5', viewMode === 'list' && 'bg-background shadow-sm')}
              >
                  <List className="h-5 w-5" />
                  <span className="sr-only">Vista de Lista</span>
              </Button>
          </div>
      </div>
      
      {filteredGroups.length > 0 ? (
        viewMode === 'card' ? (
          <GroupList groups={filteredGroups} />
        ) : (
          <GroupTable groups={filteredGroups} />
        )
      ) : (
        <div className="text-center py-20 bg-card rounded-lg border">
          <h2 className="text-2xl font-headline">No hay grupos que coincidan con tu búsqueda.</h2>
          <p className="text-muted-foreground mt-2">Intenta cambiar los filtros.</p>
        </div>
      )}
    </div>
  );
}
