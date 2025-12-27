'use client';

import { useState } from 'react';
import { PageHeader } from "@/components/shared/page-header";
import { GroupList } from "@/components/pages/grupos/group-list";
import { groups } from '@/lib/data';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { LayoutGrid, List } from 'lucide-react';
import { GroupTable } from '@/components/pages/grupos/group-table';
import type { Group } from '@/lib/definitions';
import { cn } from '@/lib/utils';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const capitalOptions = Array.from(new Set(groups.map(g => g.capital))).sort((a, b) => a - b);
const termOptions = Array.from(new Set(groups.map(g => g.term))).sort((a, b) => a - b);

const maxAverageFee = Math.max(...groups.map(g => g.averageFee));
const feeRangeStep = 250;
const feeRanges = Array.from({ length: Math.ceil(maxAverageFee / feeRangeStep) }, (_, i) => {
  const min = i * feeRangeStep;
  const max = (i + 1) * feeRangeStep - 1;
  return { 
    id: `fee-range-${min}-${max}`,
    label: `$${min.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} - $${max.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 
    min, 
    max 
  };
});

export type SortKey = 'capital' | 'term' | 'averageFee' | 'progress';

type ViewMode = 'card' | 'list';

export default function GruposPage() {
  const [capitalFilters, setCapitalFilters] = useState<number[]>([]);
  const [termFilters, setTermFilters] = useState<number[]>([]);
  const [feeRangeFilters, setFeeRangeFilters] = useState<{min: number, max: number}[]>([]);
  const [sortKey, setSortKey] = useState<SortKey | null>('progress');
  const [viewMode, setViewMode] = useState<ViewMode>('card');

  const handleCapitalChange = (capital: number) => {
    setCapitalFilters(prev => 
      prev.includes(capital) ? prev.filter(c => c !== capital) : [...prev, capital]
    );
  };

  const handleTermChange = (term: number) => {
    setTermFilters(prev =>
      prev.includes(term) ? prev.filter(t => t !== term) : [...prev, term]
    );
  };
  
  const handleFeeRangeChange = (range: {min: number, max: number}) => {
    setFeeRangeFilters(prev =>
        prev.some(r => r.min === range.min)
            ? prev.filter(r => r.min !== range.min)
            : [...prev, range]
    );
  };

  const handleClearFilters = () => {
    setCapitalFilters([]);
    setTermFilters([]);
    setFeeRangeFilters([]);
    setSortKey('progress');
  };
  
  let filteredGroups: Group[] = groups.filter(g => g.status === 'Abierto');

  if (capitalFilters.length > 0) {
    filteredGroups = filteredGroups.filter(g => capitalFilters.includes(g.capital));
  }
  if (termFilters.length > 0) {
    filteredGroups = filteredGroups.filter(g => termFilters.includes(g.term));
  }
  if (feeRangeFilters.length > 0) {
    filteredGroups = filteredGroups.filter(g => 
        feeRangeFilters.some(range => g.averageFee >= range.min && g.averageFee <= range.max)
    );
  }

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
          <div className="space-y-2">
            <h3 className="font-semibold mb-3">Capital (USD)</h3>
            <ScrollArea className="h-48">
              <div className="space-y-2">
                {capitalOptions.map(option => (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox
                      id={`capital-${option}`}
                      checked={capitalFilters.includes(option)}
                      onCheckedChange={() => handleCapitalChange(option)}
                    />
                    <Label htmlFor={`capital-${option}`} className="font-normal">
                      {option.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </Label>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold mb-3">Plazo (Cuotas)</h3>
            <ScrollArea className="h-48">
              <div className="space-y-2">
                {termOptions.map(option => (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox
                      id={`term-${option}`}
                      checked={termFilters.includes(option)}
                      onCheckedChange={() => handleTermChange(option)}
                    />
                    <Label htmlFor={`term-${option}`} className="font-normal">
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold mb-3">Cuota Promedio (USD)</h3>
             <ScrollArea className="h-48">
              <div className="space-y-2">
                {feeRanges.map(range => (
                  <div key={range.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={range.id}
                      checked={feeRangeFilters.some(r => r.min === range.min)}
                      onCheckedChange={() => handleFeeRangeChange(range)}
                    />
                    <Label htmlFor={range.id} className="font-normal">
                      {range.label}
                    </Label>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
           <div className="space-y-2">
              <h3 className="font-semibold mb-3">Ordenar por</h3>
              <RadioGroup value={sortKey || ''} onValueChange={(value) => setSortKey(value as SortKey)}>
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
