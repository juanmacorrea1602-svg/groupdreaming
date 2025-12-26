'use client';

import { useState } from 'react';
import { PageHeader } from "@/components/shared/page-header";
import { GroupList } from "@/components/pages/grupos/group-list";
import { groups } from '@/lib/data';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';

const capitalOptions = Array.from(new Set(groups.map(g => g.capital))).sort((a, b) => a - b);
const termOptions = Array.from(new Set(groups.map(g => g.term))).sort((a, b) => a - b);

const maxAverageFee = Math.max(...groups.map(g => g.averageFee));
const feeRangeStep = 250;
const feeRanges = Array.from({ length: Math.ceil(maxAverageFee / feeRangeStep) }, (_, i) => {
  const min = i * feeRangeStep;
  const max = (i + 1) * feeRangeStep - 1;
  return { 
    id: `fee-range-${min}-${max}`,
    label: `$${min} - $${max}`, 
    min, 
    max 
  };
});


type SortOption = 'progress' | 'fee_asc' | 'fee_desc' | 'default';

export default function GruposPage() {
  const [capitalFilters, setCapitalFilters] = useState<number[]>([]);
  const [termFilters, setTermFilters] = useState<number[]>([]);
  const [feeRangeFilters, setFeeRangeFilters] = useState<{min: number, max: number}[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('default');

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
    setSortBy('default');
  };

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
          <CardTitle className="font-headline text-xl">Filtros y Orden</CardTitle>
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
                      {option.toLocaleString('en-US')}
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
          <div className="space-y-4">
            <h3 className="font-semibold">Ordenar por</h3>
            <RadioGroup 
              value={sortBy} 
              onValueChange={(value) => setSortBy(value as SortOption)}
              className="grid grid-cols-1 gap-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="default" id="sort-default" />
                <Label htmlFor="sort-default" className="font-normal">Defecto</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="progress" id="sort-progress" />
                <Label htmlFor="sort-progress" className="font-normal">Progreso</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="fee_asc" id="sort-fee-asc" />
                <Label htmlFor="sort-fee-asc" className="font-normal">Cuota (Menor)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="fee_desc" id="sort-fee-desc" />
                <Label htmlFor="sort-fee-desc" className="font-normal">Cuota (Mayor)</Label>
              </div>
            </RadioGroup>
          </div>
        </CardContent>
      </Card>
      
      <GroupList 
        capitalFilters={capitalFilters} 
        termFilters={termFilters} 
        feeRangeFilters={feeRangeFilters}
        sortBy={sortBy} 
      />
    </div>
  );
}
