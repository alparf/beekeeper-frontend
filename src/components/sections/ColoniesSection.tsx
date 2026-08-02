'use client';

import { useState, useEffect } from 'react';
import { Colony, Hive } from '@/types';
import { useApi } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { ColonyList } from '@/components/colonies/colony-list';
import { ColonyForm } from '@/components/colonies/colony-form';
import { ColonyFilters } from '@/components/colonies/colony-filters';

export function ColoniesSection() {
  const [colonies, setColonies] = useState<Colony[]>([]);
  const [hives, setHives] = useState<Hive[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingColony, setEditingColony] = useState<Colony | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const [strengthFilter, setStrengthFilter] = useState('');
  const [breedFilter, setBreedFilter] = useState('');
  const { getBaseUrl } = useApi();

  const fetchData = async () => {
    try {
      setLoading(true);
      const [coloniesRes, hivesRes] = await Promise.all([
        fetch(`${getBaseUrl()}/colonies`),
        fetch(`${getBaseUrl()}/hives`),
      ]);
      const coloniesData = await coloniesRes.json();
      const hivesData = await hivesRes.json();
      setColonies(coloniesData);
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

  const handleAdd = async (data: Omit<Colony, 'id' | 'createdAt' | 'updatedAt'>) => {
    await fetch(`${getBaseUrl()}/colonies`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setShowForm(false);
    fetchData();
  };

  const handleUpdate = async (data: Omit<Colony, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingColony) return;
    await fetch(`${getBaseUrl()}/colonies/${editingColony.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setEditingColony(undefined);
    setShowForm(false);
    fetchData();
  };

  const handleDelete = async (id: number) => {
    await fetch(`${getBaseUrl()}/colonies/${id}`, { method: 'DELETE' });
    fetchData();
  };

  const handleEdit = (colony: Colony) => {
    setEditingColony(colony);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingColony(undefined);
  };

  const filtered = colonies.filter(colony => {
    const hive = hives.find(h => h.id === colony.hiveId);
    const matchSearch = hive?.number.toLowerCase().includes(searchQuery.toLowerCase()) || false;
    const matchStrength = strengthFilter ? colony.strength === strengthFilter : true;
    const matchBreed = breedFilter ? colony.breed === breedFilter : true;
    return matchSearch && matchStrength && matchBreed;
  });

  if (loading) return <div className="text-center py-8">Загрузка...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Пчелосемьи ({filtered.length})</h2>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="mr-2 h-4 w-4" /> Новая семья
        </Button>
      </div>

      {showForm && (
        <ColonyForm
          onSubmit={editingColony ? handleUpdate : handleAdd}
          onCancel={handleCancel}
          hives={hives}
          initialData={editingColony}
        />
      )}

      <ColonyFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        strengthFilter={strengthFilter}
        onStrengthFilterChange={setStrengthFilter}
        breedFilter={breedFilter}
        onBreedFilterChange={setBreedFilter}
      />

      <ColonyList
        colonies={filtered}
        hives={hives}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}