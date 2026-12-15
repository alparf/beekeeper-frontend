'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface TreatmentFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  yearFilter: string;
  onYearFilterChange: (year: string) => void;
  typeFilter: string;
  onTypeFilterChange: (type: string) => void;
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
}

const typeOptions = [
  { value: '', label: 'Все типы' },
  { value: 'клещ', label: 'От клеща' },
  { value: 'нозематоз', label: 'От нозематоза' },
  { value: 'гнилец', label: 'От гнильца' },
  { value: 'профилактика', label: 'Профилактика' },
  { value: 'другое', label: 'Другое' },
];

const statusOptions = [
  { value: '', label: 'Все статусы' },
  { value: 'true', label: 'Выполнена' },
  { value: 'false', label: 'Ожидается' },
];

export function TreatmentFilters({
  searchQuery,
  onSearchChange,
  yearFilter,
  onYearFilterChange,
  typeFilter,
  onTypeFilterChange,
  statusFilter,
  onStatusFilterChange,
}: TreatmentFiltersProps) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 11 }, (_, i) => currentYear - i);

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
          <Label htmlFor="status">Статус</Label>
          <select
            id="status"
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            {statusOptions.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}