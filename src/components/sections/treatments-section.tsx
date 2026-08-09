'use client';

import { useState, useEffect } from 'react';
import { Treatment, Colony, Hive } from '@/types';
import { useApi } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { TreatmentList } from '@/components/treatments/treatment-list';
import { TreatmentForm } from '@/components/treatments/treatment-form';
import { TreatmentFilters } from '@/components/treatments/treatment-filters';

export function TreatmentsSection() {
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [colonies, setColonies] = useState<Colony[]>([]);
  const [hives, setHives] = useState<Hive[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTreatment, setEditingTreatment] = useState<Treatment | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const { getBaseUrl } = useApi();

  const fetchData = async () => {
    try {
      setLoading(true);
      const [treatmentsRes, coloniesRes, hivesRes] = await Promise.all([
        fetch(`${getBaseUrl()}/treatments`),
        fetch(`${getBaseUrl()}/colonies`),
        fetch(`${getBaseUrl()}/hives`),
      ]);
      const treatmentsData = await treatmentsRes.json();
      const coloniesData = await coloniesRes.json();
      const hivesData = await hivesRes.json();
      setTreatments(treatmentsData);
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

  const handleAdd = async (data: Omit<Treatment, 'id' | 'createdAt' | 'updatedAt'>) => {
    await fetch(`${getBaseUrl()}/treatments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setShowForm(false);
    fetchData();
  };

  const handleUpdate = async (data: Omit<Treatment, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingTreatment) return;
    await fetch(`${getBaseUrl()}/treatments/${editingTreatment.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setEditingTreatment(undefined);
    setShowForm(false);
    fetchData();
  };

  const handleDelete = async (id: number) => {
    await fetch(`${getBaseUrl()}/treatments/${id}`, { method: 'DELETE' });
    fetchData();
  };

  const handleEdit = (treatment: Treatment) => {
    setEditingTreatment(treatment);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingTreatment(undefined);
  };

  const filtered = treatments
    .filter(treatment => {
      const matchSearch = treatment.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (treatment.notes || '').toLowerCase().includes(searchQuery.toLowerCase());
      const matchType = typeFilter ? treatment.type === typeFilter : true;
      const matchStatus = statusFilter ? String(treatment.effective) === statusFilter : true;
      return matchSearch && matchType && matchStatus;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()); // сортировка по дате обработки

  if (loading) return <div className="text-center py-8">Загрузка...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Обработки ({filtered.length})</h2>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="mr-2 h-4 w-4" /> Новая обработка
        </Button>
      </div>

      {showForm && (
        <TreatmentForm
          onSubmit={editingTreatment ? handleUpdate : handleAdd}
          onCancel={handleCancel}
          colonies={colonies}
          hives={hives}
          initialData={editingTreatment}
        />
      )}

      <TreatmentFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />

      <TreatmentList
        treatments={filtered}
        colonies={colonies}
        hives={hives}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}