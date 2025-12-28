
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
import { Slider } from '@/components/ui/slider';
import { formatCurrency } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';

export type SortKey = 'capital' | 'term' | 'averageFee' | 'progress';

type ViewMode = 'card' | 'list';

const capitalMarks = [5000, 15000, 25000, 35000, 50000];
const termMarks = [12, 36, 60, 84, 120];

const feeRanges = [
    { value: '0-250', label: 'Hasta $250' },
    { value: '250-500', label: '$250 - $500' },
    { value: '500-750', label: '$500 - $750' },
    { value: '750-1000', label: '$750 - $1,000' },
    { value: '1000-1500', label: '$1,000 - $1,500' },
];

export default function GruposPage() {
  const [sortKey, setSortKey] = useState<SortKey | null>('progress');
  const [viewMode, setViewMode] = useState<ViewMode>('card');
  const [capitalRange, setCapitalRange] = useState([5000, 50000]);
  const [termRange, setTermRange] = useState([12, 120]);
  const [selectedFeeRanges, setSelectedFeeRanges] = useState<string[]>([]);


  const handleClearFilters = () => {
    setSortKey('progress');
    setCapitalRange([5000, 50000]);
    setTermRange([12, 120]);
    setSelectedFeeRanges([]);
  };

  const handleFeeRangeChange = (rangeValue: string, checked: boolean | 'indeterminate') => {
      if (checked) {
          setSelectedFeeRanges(prev => [...prev, rangeValue]);
      } else {
          setSelectedFeeRanges(prev => prev.filter(r => r !== rangeValue));
      }
  }
  
  let filteredGroups: Group[] = allGroups.filter(g => g.status === 'Abierto');
  
  // Apply filters
    filteredGroups = filteredGroups.filter(g => 
        g.capital >= capitalRange[0] && g.capital <= capitalRange[1] &&
        g.term >= termRange[0] && g.term <= termRange[1]
    );
    
    if (selectedFeeRanges.length > 0) {
        filteredGroups = filteredGroups.filter(g => 
            selectedFeeRanges.some(range => {
                const [minFee, maxFee] = range.split('-').map(Number);
                return g.averageFee >= minFee && g.averageFee <= maxFee;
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
            <div className="space-y-4 md:col-span-2">
                <h3 className="font-semibold mb-2">Capital (USD)</h3>
                <Slider
                    min={5000}
                    max={50000}
                    step={5000}
                    value={capitalRange}
                    onValueChange={setCapitalRange}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                    {capitalMarks.map(mark => <span key={mark}>{formatCurrency(mark)}</span>)}
                </div>
            </div>
            <div className="space-y-4 md:col-span-2">
                <h3 className="font-semibold mb-2">Plazo (Meses)</h3>
                <Slider
                    min={12}
                    max={120}
                    step={12}
                    value={termRange}
                    onValueChange={setTermRange}
                />
                 <div className="flex justify-between text-xs text-muted-foreground">
                    {termMarks.map(mark => <span key={mark}>{mark}</span>)}
                </div>
            </div>

            <Separator className="col-span-1 md:col-span-2 lg:col-span-4 my-2" />

             <div className="space-y-3 lg:col-span-2">
              <h3 className="font-semibold">Cuota Promedio (USD)</h3>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                 {feeRanges.map(range => (
                    <div key={range.value} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`fee-${range.value}`} 
                        checked={selectedFeeRanges.includes(range.value)}
                        onCheckedChange={(checked) => handleFeeRangeChange(range.value, checked)}
                      />
                      <Label htmlFor={`fee-${range.value}`}>{range.label}</Label>
                    </div>
                 ))}
              </div>
          </div>

           <div className="space-y-3 lg:col-span-2">
              <h3 className="font-semibold">Ordenar por</h3>
              <RadioGroup value={sortKey || ''} onValueChange={(value) => setSortKey(value as SortKey)} className="flex flex-wrap gap-x-4 gap-y-2">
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
