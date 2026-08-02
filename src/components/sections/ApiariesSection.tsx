'use client';

import { useState, useEffect } from 'react';
import { Apiary } from '@/types';
import { useApi } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { ApiaryList } from '@/components/apiaries/apiary-list';
import { ApiaryForm } from '@/components/apiaries/apiary-form';
import { ApiaryFilters } from '@/components/apiaries/apiary-filters';

export function ApiariesSection() {
  const [apiaries, setApiaries] = useState<Apiary[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingApiary, setEditingApiary] = useState<Apiary | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const { getBaseUrl } = useApi();

  const fetchApiaries = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${getBaseUrl()}/apiaries`);
      const data = await res.json();
      setApiaries(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApiaries();
  }, []);

  const handleAdd = async (data: Omit<Apiary, 'id' | 'createdAt' | 'updatedAt'>) => {
    await fetch(`${getBaseUrl()}/apiaries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setShowForm(false);
    fetchApiaries();
  };

  const handleUpdate = async (data: Omit<Apiary, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingApiary) return;
    await fetch(`${getBaseUrl()}/apiaries/${editingApiary.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setEditingApiary(undefined);
    setShowForm(false);
    fetchApiaries();
  };

  const handleDelete = async (id: number) => {
    await fetch(`${getBaseUrl()}/apiaries/${id}`, { method: 'DELETE' });
    fetchApiaries();
  };

  const handleEdit = (apiary: Apiary) => {
    setEditingApiary(apiary);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingApiary(undefined);
  };

  const filtered = apiaries.filter(a =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (a.location || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <div className="text-center py-8">Загрузка...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Пасеки ({filtered.length})</h2>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="mr-2 h-4 w-4" /> Новая пасека
        </Button>
      </div>

      {showForm && (
        <ApiaryForm
          onSubmit={editingApiary ? handleUpdate : handleAdd}
          onCancel={handleCancel}
          initialData={editingApiary}
        />
      )}

      <ApiaryFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <ApiaryList
        apiaries={filtered}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}