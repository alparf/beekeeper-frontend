'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface TreatmentFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  typeFilter: string;
  onTypeFilterChange: (type: string) => void;
  effectiveFilter: string;
  onEffectiveFilterChange: (filter: string) => void;
}

const typeOptions = [
  { value: '', label: 'Все типы' },
  { value: 'клещ', label: 'От клеща' },
  { value: 'нозематоз', label: 'От нозематоза' },
  { value: 'гнилец', label: 'От гнильца' },
  { value: 'профилактика', label: 'Профилактика' },
  { value: 'другое', label: 'Другое' },
];

const effectiveOptions = [
  { value: '', label: 'Все' },
  { value: 'true', label: 'Эффективные' },
  { value: 'false', label: 'Неэффективные' },
];

export function TreatmentFilters({
  searchQuery,
  onSearchChange,
  typeFilter,
  onTypeFilterChange,
  effectiveFilter,
  onEffectiveFilterChange,
}: TreatmentFiltersProps) {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <Label htmlFor="search">Поиск (препарат, примечания)</Label>
          <Input
            id="search"
            placeholder="Название препарата..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="type">Тип обработки</Label>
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

        <div>
          <Label htmlFor="effective">Эффективность</Label>
          <select
            id="effective"
            value={effectiveFilter}
            onChange={(e) => onEffectiveFilterChange(e.target.value)}
            className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            {effectiveOptions.map((e) => (
              <option key={e.value} value={e.value}>{e.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}