'use client';

import { useState } from 'react';
import { PageHeader } from "@/components/shared/page-header";
import { GroupList } from "@/components/pages/grupos/group-list";
import { groups } from '@/lib/data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const capitalOptions = Array.from(new Set(groups.map(g => g.capital))).sort((a, b) => a - b);
const termOptions = Array.from(new Set(groups.map(g => g.term))).sort((a, b) => a - b);

type SortOption = 'progress' | 'fee_asc' | 'fee_desc' | 'default';

export default function GruposPage() {
  const [capitalFilter, setCapitalFilter] = useState<string>('all');
  const [termFilter, setTermFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');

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
        <CardHeader>
          <CardTitle className="font-headline text-xl">Filtros y Orden</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <h3 className="font-semibold">Filtros</h3>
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
          </div>
          <div className="space-y-4 lg:col-span-2">
            <h3 className="font-semibold">Ordenar por</h3>
            <RadioGroup 
              value={sortBy} 
              onValueChange={(value) => setSortBy(value as SortOption)}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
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
      
      <GroupList capitalFilter={capitalFilter} termFilter={termFilter} sortBy={sortBy} />
    </div>
  );
}
