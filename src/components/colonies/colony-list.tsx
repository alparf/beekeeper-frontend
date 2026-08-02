'use client';

import { useState } from 'react';
import { Colony, Hive } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { Edit2, Trash2, Users, Calendar, Home } from 'lucide-react';

interface ColonyListProps {
  colonies: Colony[];
  hives: Hive[];
  onEdit: (colony: Colony) => void;
  onDelete: (id: number) => void;
}

const strengthColors: Record<string, string> = {
  'сильная': 'bg-green-100 text-green-800',
  'средняя': 'bg-yellow-100 text-yellow-800',
  'слабая': 'bg-orange-100 text-orange-800',
  'без матки': 'bg-red-100 text-red-800',
};

const breedLabels: Record<string, string> = {
  'карпатка': 'Карпатка',
  'среднерусская': 'Среднерусская',
  'итальянская': 'Итальянская',
  'бакфаст': 'Бакфаст',
  'другая': 'Другая',
};

export function ColonyList({ colonies, hives, onEdit, onDelete }: ColonyListProps) {
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; id: number | null }>({ open: false, id: null });

  const getHiveNumber = (hiveId: number) => {
    const hive = hives.find(h => h.id === hiveId);
    return hive?.number || 'Неизвестный улей';
  };

  if (colonies.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-lg">
        <Users className="h-12 w-12 mx-auto mb-3 text-gray-300" />
        <p>Нет пчелосемей</p>
        <p className="text-sm mt-1">Добавьте первую семью</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {colonies.map((colony) => (
          <Card key={colony.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <Users className="h-5 w-5 text-purple-500" />
                    {getHiveNumber(colony.hiveId)}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                    <Home className="h-3.5 w-3.5" />
                    Улей: {getHiveNumber(colony.hiveId)}
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => onEdit(colony)}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-red-600"
                    onClick={() => setDeleteConfirm({ open: true, id: colony.id })}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge className={strengthColors[colony.strength] || 'bg-gray-100'}>
                    {colony.strength}
                  </Badge>
                  <Badge variant="outline">{breedLabels[colony.breed] || colony.breed}</Badge>
                  {colony.isActive ? (
                    <Badge className="bg-blue-100 text-blue-800">Активна</Badge>
                  ) : (
                    <Badge className="bg-gray-100 text-gray-800">Неактивна</Badge>
                  )}
                </div>

                {colony.formedAt && (
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Calendar className="h-3.5 w-3.5" />
                    Сформирована: {new Date(colony.formedAt).toLocaleDateString('ru-RU')}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <ConfirmDialog
        isOpen={deleteConfirm.open}
        title="Удаление семьи"
        message="Вы уверены, что хотите удалить эту пчелосемью? Все связанные данные (осмотры, обработки) также будут удалены."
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