'use client';

import { Hive } from '@/types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface InspectionFiltersProps {
  hives: Hive[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  hiveFilter: string;
  onHiveFilterChange: (hiveId: string) => void;
  behaviorFilter: string;
  onBehaviorFilterChange: (behavior: string) => void;
}

const behaviorOptions = [
  { value: '', label: 'Все поведения' },
  { value: 'спокойное', label: 'Спокойное' },
  { value: 'агрессивное', label: 'Агрессивное' },
  { value: 'тревожное', label: 'Тревожное' },
];

export function InspectionFilters({
  hives = [],
  searchQuery,
  onSearchChange,
  hiveFilter,
  onHiveFilterChange,
  behaviorFilter,
  onBehaviorFilterChange,
}: InspectionFiltersProps) {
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
          <Label htmlFor="behavior">Поведение</Label>
          <select
            id="behavior"
            value={behaviorFilter}
            onChange={(e) => onBehaviorFilterChange(e.target.value)}
            className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            {behaviorOptions.map((b) => (
              <option key={b.value} value={b.value}>{b.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}