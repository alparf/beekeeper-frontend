'use client';

import { useState, useEffect } from 'react';
import { Apiary } from '@/types';
import { useApi } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { ApiaryList } from '@/components/apiaries/apiary-list';
import { ApiaryForm } from '@/components/apiaries/apiary-form';
import { ApiaryFilters } from '@/components/apiaries/apiary-filters';

export default function ApiariesPage() {
  const [apiaries, setApiaries] = useState<Apiary[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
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

  const handleDelete = async (id: number) => {
    await fetch(`${getBaseUrl()}/apiaries/${id}`, { method: 'DELETE' });
    fetchApiaries();
  };

  const filtered = apiaries.filter(a => 
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (a.location || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <div className="text-center py-8">Загрузка...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Пасеки</h1>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="mr-2 h-4 w-4" /> Новая пасека
        </Button>
      </div>

      {showForm && (
        <ApiaryForm
          onSubmit={handleAdd}
          onCancel={() => setShowForm(false)}
        />
      )}

      <ApiaryFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <ApiaryList apiaries={filtered} onDelete={handleDelete} />
    </div>
  );
}