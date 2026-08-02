'use client';

import { useState, useEffect } from 'react';
import { Hive, Apiary } from '@/types';
import { useApi } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { HiveList } from '@/components/hives/hive-list';
import { HiveForm } from '@/components/hives/hive-form';
import { HiveFilters } from '@/components/hives/hive-filters';

export function HivesSection() {
  const [hives, setHives] = useState<Hive[]>([]);
  const [apiaries, setApiaries] = useState<Apiary[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingHive, setEditingHive] = useState<Hive | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const [apiaryFilter, setApiaryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const { getBaseUrl } = useApi();

  const fetchData = async () => {
    try {
      setLoading(true);
      const [hivesRes, apiariesRes] = await Promise.all([
        fetch(`${getBaseUrl()}/hives`),
        fetch(`${getBaseUrl()}/apiaries`),
      ]);
      const hivesData = await hivesRes.json();
      const apiariesData = await apiariesRes.json();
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

  const handleAdd = async (data: Omit<Hive, 'id' | 'createdAt' | 'updatedAt'>) => {
    await fetch(`${getBaseUrl()}/hives`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setShowForm(false);
    fetchData();
  };

  const handleUpdate = async (data: Omit<Hive, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingHive) return;
    await fetch(`${getBaseUrl()}/hives/${editingHive.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setEditingHive(undefined);
    setShowForm(false);
    fetchData();
  };

  const handleDelete = async (id: number) => {
    await fetch(`${getBaseUrl()}/hives/${id}`, { method: 'DELETE' });
    fetchData();
  };

  const handleEdit = (hive: Hive) => {
    setEditingHive(hive);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingHive(undefined);
  };

  const filtered = hives.filter(hive => {
    const matchSearch = hive.number.toLowerCase().includes(searchQuery.toLowerCase());
    const matchApiary = apiaryFilter ? hive.apiaryId === parseInt(apiaryFilter) : true;
    const matchStatus = statusFilter ? hive.status === statusFilter : true;
    return matchSearch && matchApiary && matchStatus;
  });

  if (loading) return <div className="text-center py-8">Загрузка...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Ульи ({filtered.length})</h2>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="mr-2 h-4 w-4" /> Новый улей
        </Button>
      </div>

      {showForm && (
        <HiveForm
          onSubmit={editingHive ? handleUpdate : handleAdd}
          onCancel={handleCancel}
          apiaries={apiaries}
          initialData={editingHive}
        />
      )}

      <HiveFilters
        apiaries={apiaries}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        apiaryFilter={apiaryFilter}
        onApiaryFilterChange={setApiaryFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />

      <HiveList
        hives={filtered}
        apiaries={apiaries}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}