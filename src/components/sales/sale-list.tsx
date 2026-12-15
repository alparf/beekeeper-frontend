'use client';

import { useState } from 'react';
import { Sale } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { Edit2, Trash2, Calendar, Droplet, DollarSign, User, AlertCircle } from 'lucide-react';

interface SaleListProps {
  sales: Sale[];
  onEdit: (sale: Sale) => void;
  onDelete: (id: number) => void;
}

const typeLabels: Record<string, string> = {
  'майский': 'Майский (весенний)',
  'летний': 'Летний',
  'поздний': 'Поздний (осенний)',
};

const typeColors: Record<string, string> = {
  'майский': 'text-yellow-600',
  'летний': 'text-amber-600',
  'поздний': 'text-amber-900',
};

const formatMoney = (n: number) =>
  n.toLocaleString('ru-RU', { maximumFractionDigits: 2 }) + ' ₽';

export function SaleList({ sales, onEdit, onDelete }: SaleListProps) {
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; id: number | null }>({ open: false, id: null });

  if (sales.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-lg">
        <DollarSign className="h-12 w-12 mx-auto mb-3 opacity-50" />
        <p>Нет продаж</p>
        <p className="text-sm mt-1">Добавьте первую продажу</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {sales.map((sale) => {
          const total = sale.amountKg * sale.pricePerKg;
          return (
            <Card key={sale.id}>
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      {new Date(sale.date).toLocaleDateString('ru-RU', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </h3>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => onEdit(sale)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 text-red-600"
                      onClick={() => setDeleteConfirm({ open: true, id: sale.id })}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="mt-3 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <span className={`font-semibold ${typeColors[sale.honeyType] || 'text-gray-500'}`}>
                      {typeLabels[sale.honeyType] || sale.honeyType}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Droplet className="h-3.5 w-3.5 text-gray-500" />
                      {sale.amountKg.toFixed(1)} кг
                    </span>
                    <span className="text-gray-500">
                      × {formatMoney(sale.pricePerKg)}/кг
                    </span>
                  </div>

                  <div className="text-base font-bold text-amber-800">
                    Итого: {formatMoney(total)}
                  </div>

                  {sale.buyer && (
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <User className="h-3.5 w-3.5" />
                      {sale.buyer}
                    </div>
                  )}

                  {sale.notes && (
                    <div className="flex items-start gap-1 text-sm text-gray-600 bg-gray-50 p-2 rounded-lg">
                      <AlertCircle className="h-3.5 w-3.5 text-gray-400 mt-0.5 flex-shrink-0" />
                      <span>{sale.notes}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <ConfirmDialog
        isOpen={deleteConfirm.open}
        title="Удаление продажи"
        message="Вы уверены, что хотите удалить эту запись о продаже?"
        onConfirm={() => {
          if (deleteConfirm.id) onDelete(deleteConfirm.id);
          setDeleteConfirm({ open: false, id: null });
        }}
        onCancel={() => setDeleteConfirm({ open: false, id: null })}
        confirmText="Удалить"
        cancelText="Отмена"
        variant="destructive"
      />
    </>
  );
}