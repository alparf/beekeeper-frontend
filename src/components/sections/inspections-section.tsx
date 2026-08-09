'use client';

import { useState, useEffect } from 'react';
import { Inspection, Hive } from '@/types';
import { useApi } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { InspectionList } from '@/components/inspections/inspection-list';
import { InspectionForm } from '@/components/inspections/inspection-form';
import { InspectionFilters } from '@/components/inspections/inspection-filters';

export function InspectionsSection() {
  const [inspections, setInspections] = useState<Inspection[]>([]);
  const [hives, setHives] = useState<Hive[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingInspection, setEditingInspection] = useState<Inspection | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const [hiveTypeFilter, setHiveTypeFilter] = useState('');
  const [behaviorFilter, setBehaviorFilter] = useState('');
  const { getBaseUrl } = useApi();

  const fetchData = async () => {
    try {
      setLoading(true);
      const [inspectionsRes, hivesRes] = await Promise.all([
        fetch(`${getBaseUrl()}/inspections`),
        fetch(`${getBaseUrl()}/hives`),
      ]);
      const inspectionsData = await inspectionsRes.json();
      const hivesData = await hivesRes.json();
      setInspections(inspectionsData);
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

  const handleAdd = async (data: Omit<Inspection, 'id' | 'createdAt' | 'updatedAt'>) => {
    await fetch(`${getBaseUrl()}/inspections`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setShowForm(false);
    fetchData();
  };

  const handleUpdate = async (data: Omit<Inspection, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingInspection) return;
    await fetch(`${getBaseUrl()}/inspections/${editingInspection.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setEditingInspection(undefined);
    setShowForm(false);
    fetchData();
  };

  const handleDelete = async (id: number) => {
    await fetch(`${getBaseUrl()}/inspections/${id}`, { method: 'DELETE' });
    fetchData();
  };

  const handleEdit = (inspection: Inspection) => {
    setEditingInspection(inspection);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingInspection(undefined);
  };

  const filtered = inspections
    .filter(inspection => {
      const hive = hives.find(h => h.id === inspection.hiveId);
      const matchSearch = (hive?.number || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (inspection.notes || '').toLowerCase().includes(searchQuery.toLowerCase());
      const matchHiveType = hiveTypeFilter ? hive?.type === hiveTypeFilter : true;
      const matchBehavior = behaviorFilter ? inspection.behavior === behaviorFilter : true;
      return matchSearch && matchHiveType && matchBehavior;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  if (loading) return <div className="text-center py-8">Загрузка...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Осмотры ({filtered.length})</h2>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="mr-2 h-4 w-4" /> Новый осмотр
        </Button>
      </div>

      {showForm && (
        <InspectionForm
          onSubmit={editingInspection ? handleUpdate : handleAdd}
          onCancel={handleCancel}
          hives={hives}
          initialData={editingInspection}
        />
      )}

      <InspectionFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        hiveTypeFilter={hiveTypeFilter}
        onHiveTypeFilterChange={setHiveTypeFilter}
        behaviorFilter={behaviorFilter}
        onBehaviorFilterChange={setBehaviorFilter}
      />

      <InspectionList
        inspections={filtered}
        hives={hives}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}