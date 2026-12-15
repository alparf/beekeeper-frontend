'use client';

import { useState, useEffect } from 'react';
import { Sale } from '@/types';
import { useApi } from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';
import { SaleList } from '@/components/sales/sale-list';
import { SaleForm } from '@/components/sales/sale-form';
import { SaleFilters } from '@/components/sales/sale-filters';
import { printSaleReport } from '@/components/sales/sale-report';

const TYPE_LABELS: Record<string, string> = {
  'майский': 'Майский (весенний)',
  'летний': 'Летний',
  'поздний': 'Поздний (осенний)',
};

export function SalesSection() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingSale, setEditingSale] = useState<Sale | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const [yearFilter, setYearFilter] = useState(String(new Date().getFullYear()));
  const [typeFilter, setTypeFilter] = useState('');
  const { getBaseUrl } = useApi();

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${getBaseUrl()}/sales`);
      const data = await res.json();
      setSales(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async (data: Omit<Sale, 'id' | 'createdAt' | 'updatedAt'>) => {
    await fetch(`${getBaseUrl()}/sales`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setShowForm(false);
    fetchData();
  };

  const handleUpdate = async (data: Omit<Sale, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!editingSale) return;
    await fetch(`${getBaseUrl()}/sales/${editingSale.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    setEditingSale(undefined);
    setShowForm(false);
    fetchData();
  };

  const handleDelete = async (id: number) => {
    await fetch(`${getBaseUrl()}/sales/${id}`, { method: 'DELETE' });
    fetchData();
  };

  const handleEdit = (sale: Sale) => {
    setEditingSale(sale);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingSale(undefined);
  };

  const filtered = sales
    .filter(sale => {
      const matchSearch = (sale.buyer || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (sale.notes || '').toLowerCase().includes(searchQuery.toLowerCase());
      const matchYear = yearFilter
        ? new Date(sale.date).getFullYear().toString() === yearFilter
        : true;
      const matchType = typeFilter ? sale.honeyType === typeFilter : true;
      return matchSearch && matchYear && matchType;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const handlePrintReport = () => {
    const filterDescription: string[] = [];
    if (searchQuery) filterDescription.push(`Поиск: «${searchQuery}»`);
    if (yearFilter) filterDescription.push(`Сезон: ${yearFilter}`);
    if (typeFilter) filterDescription.push(`Тип мёда: ${TYPE_LABELS[typeFilter] || typeFilter}`);

    printSaleReport({
      sales: filtered,
      filterDescription,
      title: yearFilter ? `Отчёт по продажам мёда — сезон ${yearFilter}` : 'Отчёт по продажам мёда',
    });
  };

  if (loading) return <div className="text-center py-8">Загрузка...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Продажи мёда ({filtered.length})</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrintReport} className="gap-1">
            <Printer className="h-4 w-4" /> Отчёт
          </Button>
          <Button onClick={() => setShowForm(true)}>
            Новая продажа
          </Button>
        </div>
      </div>

      {showForm && (
        <SaleForm
          onSubmit={editingSale ? handleUpdate : handleAdd}
          onCancel={handleCancel}
          initialData={editingSale}
        />
      )}

      <SaleFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        yearFilter={yearFilter}
        onYearFilterChange={setYearFilter}
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
      />

      <SaleList
        sales={filtered}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}