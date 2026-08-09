'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface InspectionFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  hiveTypeFilter: string;
  onHiveTypeFilterChange: (hiveType: string) => void;
  behaviorFilter: string;
  onBehaviorFilterChange: (behavior: string) => void;
}

const behaviorOptions = [
  { value: '', label: 'Все поведения' },
  { value: 'спокойное', label: 'Спокойное' },
  { value: 'агрессивное', label: 'Агрессивное' },
  { value: 'тревожное', label: 'Тревожное' },
];

const hiveTypeOptions = [
  { value: '', label: 'Все типы ульев' },
  { value: 'дадан', label: 'Дадан' },
  { value: 'рута', label: 'Рута' },
  { value: 'горизонтальный', label: 'Горизонтальный' },
  { value: 'другое', label: 'Другое' },
];

export function InspectionFilters({
  searchQuery,
  onSearchChange,
  hiveTypeFilter,
  onHiveTypeFilterChange,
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
          <Label htmlFor="hiveType">Тип улья</Label>
          <select
            id="hiveType"
            value={hiveTypeFilter}
            onChange={(e) => onHiveTypeFilterChange(e.target.value)}
            className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            {hiveTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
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