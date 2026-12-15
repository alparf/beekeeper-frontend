'use client';

import { useState, useEffect } from 'react';
import { Inspection, Hive, Apiary } from '@/types';
import { useApi } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Plus, Printer } from 'lucide-react';
import { InspectionList } from '@/components/inspections/inspection-list';
import { InspectionForm } from '@/components/inspections/inspection-form';
import { InspectionFilters } from '@/components/inspections/inspection-filters';
import { printInspectionReport } from '@/components/inspections/inspection-report';

const HIVE_TYPE_LABELS: Record<string, string> = {
  'дадан': 'Дадан',
  'рута': 'Рута',
  'горизонтальный': 'Горизонтальный',
  'другое': 'Другое',
};

const BEHAVIOR_LABELS: Record<string, string> = {
  'спокойное': 'Спокойное',
  'агрессивное': 'Агрессивное',
  'тревожное': 'Тревожное',
};

export function InspectionsSection() {
  const [inspections, setInspections] = useState<Inspection[]>([]);
  const [hives, setHives] = useState<Hive[]>([]);
  const [apiaries, setApiaries] = useState<Apiary[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingInspection, setEditingInspection] = useState<Inspection | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const [yearFilter, setYearFilter] = useState(String(new Date().getFullYear()));
  const [hiveTypeFilter, setHiveTypeFilter] = useState('');
  const [behaviorFilter, setBehaviorFilter] = useState('');
  const { getBaseUrl } = useApi();

  const fetchData = async () => {
    try {
      setLoading(true);
      const [inspectionsRes, hivesRes, apiariesRes] = await Promise.all([
        fetch(`${getBaseUrl()}/inspections`, {
          cache: 'no-store',
          headers: { 'Cache-Control': 'no-cache' },
        }),
        fetch(`${getBaseUrl()}/hives`),
        fetch(`${getBaseUrl()}/apiaries`),
      ]);
      const [inspectionsData, hivesData, apiariesData] = await Promise.all([
        inspectionsRes.json(),
        hivesRes.json(),
        apiariesRes.json(),
      ]);
      setInspections(inspectionsData);
      setHives(hivesData);
      setApiaries(apiariesData);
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
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-cache' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to add inspection');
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
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-cache' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to update inspection');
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
      const response = await fetch(`${getBaseUrl()}/inspections/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete inspection');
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
      const matchYear = yearFilter
        ? new Date(inspection.date).getFullYear().toString() === yearFilter
        : true;
      const matchHiveType = hiveTypeFilter
        ? hives.find(h => h.id === inspection.hiveId)?.type === hiveTypeFilter
        : true;
      const matchBehavior = behaviorFilter ? inspection.behavior === behaviorFilter : true;
      return matchSearch && matchYear && matchHiveType && matchBehavior;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const handlePrintReport = () => {
    const filterDescription: string[] = [];
    if (searchQuery) filterDescription.push(`Поиск: «${searchQuery}»`);
    if (yearFilter) filterDescription.push(`Сезон: ${yearFilter}`);
    if (hiveTypeFilter) filterDescription.push(`Тип улья: ${HIVE_TYPE_LABELS[hiveTypeFilter] || hiveTypeFilter}`);
    if (behaviorFilter) filterDescription.push(`Поведение: ${BEHAVIOR_LABELS[behaviorFilter] || behaviorFilter}`);

    printInspectionReport({
      inspections: filtered,
      hives,
      apiaries,
      filterDescription,
      title: yearFilter ? `Отчёт по осмотрам — сезон ${yearFilter}` : 'Отчёт по осмотрам пасеки',
    });
  };

  if (loading) return <div className="text-center py-8">Загрузка...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Осмотры ({filtered.length})</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrintReport} className="gap-1">
            <Printer className="h-4 w-4" /> Отчёт
          </Button>
          <Button onClick={() => setShowForm(true)}>
            Новый осмотр
          </Button>
        </div>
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
        yearFilter={yearFilter}
        onYearFilterChange={setYearFilter}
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