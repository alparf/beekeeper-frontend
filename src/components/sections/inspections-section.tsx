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
        fetch(`${getBaseUrl()}/inspections`, {
          cache: 'no-store',
          headers: {
            'Cache-Control': 'no-cache',
          },
        }),
        fetch(`${getBaseUrl()}/hives`),
      ]);
      const inspectionsData = await inspectionsRes.json();
      const hivesData = await hivesRes.json();
      setInspections(inspectionsData);
      setHives(hivesData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async (data: Omit<Inspection, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const response = await fetch(`${getBaseUrl()}/inspections`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error('Failed to add inspection');
      }
      setShowForm(false);
      await fetchData();
    } catch (error) {
      console.error('Error adding inspection:', error);
      alert('Ошибка при добавлении осмотра');
    }
  };

  const handleUpdate = async (data: Omit<Inspection, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingInspection) return;
    try {
      const response = await fetch(`${getBaseUrl()}/inspections/${editingInspection.id}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error('Failed to update inspection');
      }
      const updated = await response.json();
      setInspections(prev => prev.map(insp => 
        insp.id === editingInspection.id ? { ...insp, ...updated } : insp
      ));
      setEditingInspection(undefined);
      setShowForm(false);
      await fetchData();
    } catch (error) {
      console.error('Error updating inspection:', error);
      alert('Ошибка при обновлении осмотра');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`${getBaseUrl()}/inspections/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete inspection');
      }
      await fetchData();
    } catch (error) {
      console.error('Error deleting inspection:', error);
      alert('Ошибка при удалении осмотра');
    }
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
      const matchHiveType = hiveTypeFilter
        ? hives.find(h => h.id === inspection.hiveId)?.type === hiveTypeFilter
        : true;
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