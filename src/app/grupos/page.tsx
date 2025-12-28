
'use client';

import { useState } from 'react';
import { PageHeader } from "@/components/shared/page-header";
import { GroupList } from "@/components/pages/grupos/group-list";
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LayoutGrid, List } from 'lucide-react';
import { GroupTable } from '@/components/pages/grupos/group-table';
import type { Group } from '@/lib/definitions';
import { cn } from '@/lib/utils';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { allGroups } from '@/lib/data';
import { Checkbox } from '@/components/ui/checkbox';

export type SortKey = 'capital' | 'term' | 'averageFee' | 'progress';

type ViewMode = 'card' | 'list';

const capitalRanges = [
    { value: '5000-10000', label: '$5.000 - $10.000' },
    { value: '10001-20000', label: '$10.001 - $20.000' },
    { value: '20001-30000', label: '$20.001 - $30.000' },
    { value: '30001-40000', label: '$30.001 - $40.000' },
    { value: '40001-50000', label: '$40.001 - $50.000' },
];

const termRanges = [
    { value: '12-24', label: '12 - 24 meses' },
    { value: '25-48', label: '25 - 48 meses' },
    { value: '49-72', label: '49 - 72 meses' },
    { value: '73-96', label: '73 - 96 meses' },
    { value: '97-120', label: '97 - 120 meses' },
];

const feeRanges = [
    { value: '0-250', label: 'Hasta $250' },
    { value: '251-500', label: '$251 - $500' },
    { value: '501-750', label: '$501 - $750' },
    { value: '751-1000', label: '$751 - $1.000' },
    { value: '1001-1500', label: '$1.001 - $1.500' },
];

export default function GruposPage() {
  const [sortKey, setSortKey] = useState<SortKey | null>('progress');
  const [viewMode, setViewMode] = useState<ViewMode>('card');
  const [selectedCapitalRanges, setSelectedCapitalRanges] = useState<string[]>([]);
  const [selectedTermRanges, setSelectedTermRanges] = useState<string[]>([]);
  const [selectedFeeRanges, setSelectedFeeRanges] = useState<string[]>([]);


  const handleClearFilters = () => {
    setSortKey('progress');
    setSelectedCapitalRanges([]);
    setSelectedTermRanges([]);
    setSelectedFeeRanges([]);
  };

  const handleCheckboxChange = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    rangeValue: string, 
    checked: boolean | 'indeterminate'
  ) => {
      if (checked) {
          setter(prev => [...prev, rangeValue]);
      } else {
          setter(prev => prev.filter(r => r !== rangeValue));
      }
  }
  
  let filteredGroups: Group[] = allGroups.filter(g => g.status === 'Abierto');
  
  // Apply filters
    if (selectedCapitalRanges.length > 0) {
        filteredGroups = filteredGroups.filter(g => 
            selectedCapitalRanges.some(range => {
                const [min, max] = range.split('-').map(Number);
                return g.capital >= min && g.capital <= max;
            })
        );
    }
    
    if (selectedTermRanges.length > 0) {
        filteredGroups = filteredGroups.filter(g => 
            selectedTermRanges.some(range => {
                const [min, max] = range.split('-').map(Number);
                return g.term >= min && g.term <= max;
            })
        );
    }

    if (selectedFeeRanges.length > 0) {
        filteredGroups = filteredGroups.filter(g => 
            selectedFeeRanges.some(range => {
                const [min, max] = range.split('-').map(Number);
                return g.averageFee >= min && g.averageFee <= max;
            })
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
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
            <div className="space-y-3">
                <h3 className="font-semibold">Capital (USD)</h3>
                {capitalRanges.map(range => (
                    <div key={range.value} className="flex items-center space-x-2">
                        <Checkbox 
                        id={`capital-${range.value}`} 
                        checked={selectedCapitalRanges.includes(range.value)}
                        onCheckedChange={(checked) => handleCheckboxChange(setSelectedCapitalRanges, range.value, checked)}
                        />
                        <Label htmlFor={`capital-${range.value}`}>{range.label}</Label>
                    </div>
                ))}
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold">Plazo (Meses)</h3>
               {termRanges.map(range => (
                    <div key={range.value} className="flex items-center space-x-2">
                        <Checkbox 
                        id={`term-${range.value}`} 
                        checked={selectedTermRanges.includes(range.value)}
                        onCheckedChange={(checked) => handleCheckboxChange(setSelectedTermRanges, range.value, checked)}
                        />
                        <Label htmlFor={`term-${range.value}`}>{range.label}</Label>
                    </div>
                ))}
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold">Cuota Promedio (USD)</h3>
              {feeRanges.map(range => (
                <div key={range.value} className="flex items-center space-x-2">
                    <Checkbox 
                    id={`fee-${range.value}`} 
                    checked={selectedFeeRanges.includes(range.value)}
                    onCheckedChange={(checked) => handleCheckboxChange(setSelectedFeeRanges, range.value, checked)}
                    />
                    <Label htmlFor={`fee-${range.value}`}>{range.label}</Label>
                </div>
              ))}
            </div>

           <div className="space-y-3">
              <h3 className="font-semibold">Ordenar por</h3>
              <RadioGroup value={sortKey || ''} onValueChange={(value) => setSortKey(value as SortKey)} className="flex flex-col space-y-3">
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
