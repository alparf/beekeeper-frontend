'use client';

import { useState, useEffect } from 'react';
import { Treatment, Colony, Hive, Apiary } from '@/types';
import { useApi } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';
import { TreatmentList } from '@/components/treatments/treatment-list';
import { TreatmentForm } from '@/components/treatments/treatment-form';
import { TreatmentFilters } from '@/components/treatments/treatment-filters';
import { printTreatmentReport } from '@/components/treatments/treatment-report';

const TYPE_LABELS: Record<string, string> = {
  'клещ': 'От клеща',
  'нозематоз': 'От нозематоза',
  'гнилец': 'От гнильца',
  'профилактика': 'Профилактика',
  'другое': 'Другое',
};

const STATUS_LABELS: Record<string, string> = {
  'true': 'Выполнена',
  'false': 'Ожидается',
};

export function TreatmentsSection() {
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [colonies, setColonies] = useState<Colony[]>([]);
  const [hives, setHives] = useState<Hive[]>([]);
  const [apiaries, setApiaries] = useState<Apiary[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTreatment, setEditingTreatment] = useState<Treatment | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const [yearFilter, setYearFilter] = useState(String(new Date().getFullYear()));
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const { getBaseUrl } = useApi();

  const fetchData = async () => {
    try {
      setLoading(true);
      const [treatmentsRes, coloniesRes, hivesRes, apiariesRes] = await Promise.all([
        fetch(`${getBaseUrl()}/treatments`),
        fetch(`${getBaseUrl()}/colonies`),
        fetch(`${getBaseUrl()}/hives`),
        fetch(`${getBaseUrl()}/apiaries`),
      ]);
      const [treatmentsData, coloniesData, hivesData, apiariesData] = await Promise.all([
        treatmentsRes.json(),
        coloniesRes.json(),
        hivesRes.json(),
        apiariesRes.json(),
      ]);
      setTreatments(treatmentsData);
      setColonies(coloniesData);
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
      const matchYear = yearFilter
        ? new Date(treatment.date).getFullYear().toString() === yearFilter
        : true;
      const matchType = typeFilter ? treatment.type === typeFilter : true;
      const matchStatus = statusFilter ? String(treatment.effective) === statusFilter : true;
      return matchSearch && matchYear && matchType && matchStatus;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const handlePrintReport = () => {
    const filterDescription: string[] = [];
    if (searchQuery) filterDescription.push(`Поиск: «${searchQuery}»`);
    if (yearFilter) filterDescription.push(`Сезон: ${yearFilter}`);
    if (typeFilter) filterDescription.push(`Тип: ${TYPE_LABELS[typeFilter] || typeFilter}`);
    if (statusFilter) filterDescription.push(`Статус: ${STATUS_LABELS[statusFilter] || statusFilter}`);

    printTreatmentReport({
      treatments: filtered,
      colonies,
      hives,
      apiaries,
      filterDescription,
      title: yearFilter ? `Отчёт по обработкам — сезон ${yearFilter}` : 'Отчёт по обработкам пасеки',
    });
  };

  if (loading) return <div className="text-center py-8">Загрузка...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Обработки ({filtered.length})</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrintReport} className="gap-1">
            <Printer className="h-4 w-4" /> Отчёт
          </Button>
          <Button onClick={() => setShowForm(true)}>
            Новая обработка
          </Button>
        </div>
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
        yearFilter={yearFilter}
        onYearFilterChange={setYearFilter}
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