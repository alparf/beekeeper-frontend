'use client';

import { Hive } from '@/types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface HarvestFiltersProps {
  hives: Hive[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  hiveFilter: string;
  onHiveFilterChange: (hiveId: string) => void;
  typeFilter: string;
  onTypeFilterChange: (type: string) => void;
}

const typeOptions = [
  { value: '', label: 'Все типы' },
  { value: 'цветочный', label: 'Цветочный' },
  { value: 'липовый', label: 'Липовый' },
  { value: 'гречишный', label: 'Гречишный' },
  { value: 'подсолнечниковый', label: 'Подсолнечниковый' },
  { value: 'разнотравье', label: 'Разнотравье' },
  { value: 'другой', label: 'Другой' },
];

export function HarvestFilters({
  hives = [],
  searchQuery,
  onSearchChange,
  hiveFilter,
  onHiveFilterChange,
  typeFilter,
  onTypeFilterChange,
}: HarvestFiltersProps) {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <Label htmlFor="search">Поиск (примечания)</Label>
          <Input
            id="search"
            placeholder="Поиск по примечаниям..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="hive">Улей</Label>
          <select
            id="hive"
            value={hiveFilter}
            onChange={(e) => onHiveFilterChange(e.target.value)}
            className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            <option value="">Все ульи</option>
            {Array.isArray(hives) && hives.map((hive) => (
              <option key={hive.id} value={hive.id}>
                {hive.number}
              </option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="type">Тип мёда</Label>
          <select
            id="type"
            value={typeFilter}
            onChange={(e) => onTypeFilterChange(e.target.value)}
            className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            {typeOptions.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}