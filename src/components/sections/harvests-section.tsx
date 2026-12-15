'use client';

import { useState, useEffect } from 'react';
import { Harvest, Hive, Apiary } from '@/types';
import { useApi } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';
import { HarvestList } from '@/components/harvests/harvest-list';
import { HarvestForm } from '@/components/harvests/harvest-form';
import { HarvestFilters } from '@/components/harvests/harvest-filters';
import { printHarvestReport } from '@/components/harvests/harvest-report';

const TYPE_LABELS: Record<string, string> = {
  'майский': 'Майский (весенний)',
  'летний': 'Летний',
  'поздний': 'Поздний (осенний)',
};

export function HarvestsSection() {
  const [harvests, setHarvests] = useState<Harvest[]>([]);
  const [hives, setHives] = useState<Hive[]>([]);
  const [apiaries, setApiaries] = useState<Apiary[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingHarvest, setEditingHarvest] = useState<Harvest | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const [yearFilter, setYearFilter] = useState(String(new Date().getFullYear()));
  const [typeFilter, setTypeFilter] = useState('');
  const { getBaseUrl } = useApi();

  const fetchData = async () => {
    try {
      setLoading(true);
      const [harvestsRes, hivesRes, apiariesRes] = await Promise.all([
        fetch(`${getBaseUrl()}/harvests`),
        fetch(`${getBaseUrl()}/hives`),
        fetch(`${getBaseUrl()}/apiaries`),
      ]);
      const [harvestsData, hivesData, apiariesData] = await Promise.all([
        harvestsRes.json(),
        hivesRes.json(),
        apiariesRes.json(),
      ]);
      setHarvests(harvestsData);
      setHives(hivesData);
      setApiaries(apiariesData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async (data: Omit<Harvest, 'id' | 'createdAt' | 'updatedAt'>) => {
    await fetch(`${getBaseUrl()}/harvests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setShowForm(false);
    fetchData();
  };

  const handleUpdate = async (data: Omit<Harvest, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingHarvest) return;
    await fetch(`${getBaseUrl()}/harvests/${editingHarvest.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setEditingHarvest(undefined);
    setShowForm(false);
    fetchData();
  };

  const handleDelete = async (id: number) => {
    await fetch(`${getBaseUrl()}/harvests/${id}`, { method: 'DELETE' });
    fetchData();
  };

  const handleEdit = (harvest: Harvest) => {
    setEditingHarvest(harvest);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingHarvest(undefined);
  };

  const filtered = harvests
    .filter(harvest => {
      const hive = hives.find(h => h.id === harvest.hiveId);
      const matchSearch = (hive?.number || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (harvest.notes || '').toLowerCase().includes(searchQuery.toLowerCase());
      const matchYear = yearFilter
        ? new Date(harvest.date).getFullYear().toString() === yearFilter
        : true;
      const matchType = typeFilter ? harvest.type === typeFilter : true;
      return matchSearch && matchYear && matchType;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const handlePrintReport = () => {
    const filterDescription: string[] = [];
    if (searchQuery) filterDescription.push(`Поиск: «${searchQuery}»`);
    if (yearFilter) filterDescription.push(`Сезон: ${yearFilter}`);
    if (typeFilter) filterDescription.push(`Тип мёда: ${TYPE_LABELS[typeFilter] || typeFilter}`);

    printHarvestReport({
      harvests: filtered,
      hives,
      apiaries,
      filterDescription,
      title: yearFilter ? `Отчёт по медосбору — сезон ${yearFilter}` : 'Отчёт по медосбору пасеки',
    });
  };

  if (loading) return <div className="text-center py-8">Загрузка...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Медосбор ({filtered.length})</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrintReport} className="gap-1">
            <Printer className="h-4 w-4" /> Отчёт
          </Button>
          <Button onClick={() => setShowForm(true)}>
            Добавить сбор
          </Button>
        </div>
      </div>

      {showForm && (
        <HarvestForm
          onSubmit={editingHarvest ? handleUpdate : handleAdd}
          onCancel={handleCancel}
          hives={hives}
          initialData={editingHarvest}
        />
      )}

      <HarvestFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        yearFilter={yearFilter}
        onYearFilterChange={setYearFilter}
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
      />

      <HarvestList
        harvests={filtered}
        hives={hives}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}