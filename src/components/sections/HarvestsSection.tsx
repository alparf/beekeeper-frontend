'use client';

import { useState, useEffect } from 'react';
import { Harvest, Hive } from '@/types';
import { useApi } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { HarvestList } from '@/components/harvests/harvest-list';
import { HarvestForm } from '@/components/harvests/harvest-form';
import { HarvestFilters } from '@/components/harvests/harvest-filters';

export function HarvestsSection() {
  const [harvests, setHarvests] = useState<Harvest[]>([]);
  const [hives, setHives] = useState<Hive[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingHarvest, setEditingHarvest] = useState<Harvest | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const [hiveFilter, setHiveFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const { getBaseUrl } = useApi();

  const fetchData = async () => {
    try {
      setLoading(true);
      const [harvestsRes, hivesRes] = await Promise.all([
        fetch(`${getBaseUrl()}/harvests`),
        fetch(`${getBaseUrl()}/hives`),
      ]);
      const harvestsData = await harvestsRes.json();
      const hivesData = await hivesRes.json();
      console.log('Harvests data:', harvestsData); // Добавьте для отладки
      setHarvests(harvestsData);
      setHives(hivesData);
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

  const filtered = harvests.filter(harvest => {
    const hive = hives.find(h => h.id === harvest.hiveId);
    const matchSearch = (hive?.number || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (harvest.notes || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchHive = hiveFilter ? harvest.hiveId === parseInt(hiveFilter) : true;
    const matchType = typeFilter ? harvest.type === typeFilter : true;
    return matchSearch && matchHive && matchType;
  });

  console.log('Filtered harvests:', filtered); // Для отладки

  if (loading) return <div className="text-center py-8">Загрузка...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Медосбор ({filtered.length})</h2>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="mr-2 h-4 w-4" /> Новая запись
        </Button>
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
        hives={hives}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        hiveFilter={hiveFilter}
        onHiveFilterChange={setHiveFilter}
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