'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface ColonyFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  strengthFilter: string;
  onStrengthFilterChange: (strength: string) => void;
  breedFilter: string;
  onBreedFilterChange: (breed: string) => void;
}

const strengthOptions = [
  { value: '', label: 'Все силы' },
  { value: 'сильная', label: 'Сильные' },
  { value: 'средняя', label: 'Средние' },
  { value: 'слабая', label: 'Слабые' },
  { value: 'без матки', label: 'Без матки' },
];

const breedOptions = [
  { value: '', label: 'Все породы' },
  { value: 'карпатка', label: 'Карпатка' },
  { value: 'среднерусская', label: 'Среднерусская' },
  { value: 'итальянская', label: 'Итальянская' },
  { value: 'бакфаст', label: 'Бакфаст' },
  { value: 'другая', label: 'Другая' },
];

export function ColonyFilters({
  searchQuery,
  onSearchChange,
  strengthFilter,
  onStrengthFilterChange,
  breedFilter,
  onBreedFilterChange,
}: ColonyFiltersProps) {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <Label htmlFor="search">Поиск (номер улья)</Label>
          <Input
            id="search"
            placeholder="Номер улья..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="strength">Сила семьи</Label>
          <select
            id="strength"
            value={strengthFilter}
            onChange={(e) => onStrengthFilterChange(e.target.value)}
            className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            {strengthOptions.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="breed">Порода</Label>
          <select
            id="breed"
            value={breedFilter}
            onChange={(e) => onBreedFilterChange(e.target.value)}
            className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            {breedOptions.map((b) => (
              <option key={b.value} value={b.value}>{b.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}