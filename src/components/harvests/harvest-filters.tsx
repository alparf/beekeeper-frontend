'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface HarvestFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  yearFilter: string;
  onYearFilterChange: (year: string) => void;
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
  searchQuery,
  onSearchChange,
  yearFilter,
  onYearFilterChange,
  typeFilter,
  onTypeFilterChange,
}: HarvestFiltersProps) {
  // Генерируем список годов от текущего на 10 лет назад
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 11 }, (_, i) => currentYear - i);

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
          <Label htmlFor="year">Сезон (год)</Label>
          <select
            id="year"
            value={yearFilter}
            onChange={(e) => onYearFilterChange(e.target.value)}
            className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            <option value="">Все сезоны</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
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