'use client';

import { useState } from 'react';
import { Harvest, Hive } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { Edit2, Trash2, Calendar, Home, Droplets, Package } from 'lucide-react';

interface HarvestListProps {
  harvests: Harvest[];
  hives: Hive[];
  onEdit: (harvest: Harvest) => void;
  onDelete: (id: number) => void;
}

const typeLabels: Record<string, string> = {
  'цветочный': 'Цветочный',
  'липовый': 'Липовый',
  'гречишный': 'Гречишный',
  'подсолнечниковый': 'Подсолнечниковый',
  'разнотравье': 'Разнотравье',
  'другой': 'Другой',
};

export function HarvestList({ harvests, hives, onEdit, onDelete }: HarvestListProps) {
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; id: number | null }>({ open: false, id: null });

  const getHiveNumber = (hiveId: number) => {
    const hive = hives.find(h => h.id === hiveId);
    return hive?.number || 'Неизвестный улей';
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  if (harvests.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-lg">
        <Droplets className="h-12 w-12 mx-auto mb-3 text-gray-300" />
        <p>Нет записей медосбора</p>
        <p className="text-sm mt-1">Добавьте первую запись</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {harvests.map((harvest) => (
          <Card key={harvest.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-amber-500" />
                    {formatDate(harvest.date)}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                    <Home className="h-3.5 w-3.5" />
                    Улей: {getHiveNumber(harvest.hiveId)}
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => onEdit(harvest)}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-red-600"
                    onClick={() => setDeleteConfirm({ open: true, id: harvest.id })}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 text-xl font-bold text-amber-600">
                    <Package className="h-5 w-5" />
                    {harvest.amount} кг
                  </div>
                  <Badge variant="outline">{typeLabels[harvest.type] || harvest.type}</Badge>
                </div>

                {harvest.quality && (
                  <div className="text-sm text-gray-600">
                    Качество: {harvest.quality}
                  </div>
                )}

                {harvest.notes && (
                  <div className="text-sm text-gray-600 bg-gray-50 p-2 rounded-lg">
                    {harvest.notes}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <ConfirmDialog
        isOpen={deleteConfirm.open}
        title="Удаление записи медосбора"
        message="Вы уверены, что хотите удалить эту запись?"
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