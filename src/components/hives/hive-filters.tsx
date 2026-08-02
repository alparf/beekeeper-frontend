'use client';

import { Apiary } from '@/types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface HiveFiltersProps {
  apiaries: Apiary[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  apiaryFilter: string;
  onApiaryFilterChange: (apiaryId: string) => void;
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
}

const statuses = [
  { value: '', label: 'Все статусы' },
  { value: 'активный', label: 'Активные' },
  { value: 'резервный', label: 'Резервные' },
  { value: 'списанный', label: 'Списанные' },
];

export function HiveFilters({
  apiaries,
  searchQuery,
  onSearchChange,
  apiaryFilter,
  onApiaryFilterChange,
  statusFilter,
  onStatusFilterChange,
}: HiveFiltersProps) {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <Label htmlFor="search">Поиск по номеру</Label>
          <Input
            id="search"
            placeholder="Номер улья..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="apiary">Пасека</Label>
          <select
            id="apiary"
            value={apiaryFilter}
            onChange={(e) => onApiaryFilterChange(e.target.value)}
            className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            <option value="">Все пасеки</option>
            {apiaries.map((apiary) => (
              <option key={apiary.id} value={apiary.id}>
                {apiary.name}
              </option>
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
            {statuses.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}