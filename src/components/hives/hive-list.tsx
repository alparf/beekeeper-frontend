'use client';

import { useState } from 'react';
import { Hive } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { Edit2, Trash2, Box, Calendar, Hash, Home } from 'lucide-react';

interface HiveListProps {
  hives: Hive[];
  apiaries: { id: number; name: string }[];
  onEdit: (hive: Hive) => void;
  onDelete: (id: number) => void;
}

const statusColors: Record<string, string> = {
  'активный': 'bg-green-100 text-green-800',
  'резервный': 'bg-yellow-100 text-yellow-800',
  'списанный': 'bg-gray-100 text-gray-800',
};

const typeLabels: Record<string, string> = {
  'дадан': 'Дадан',
  'рута': 'Рута',
  'горизонтальный': 'Горизонтальный',
  'другое': 'Другое',
};

export function HiveList({ hives, apiaries, onEdit, onDelete }: HiveListProps) {
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; id: number | null }>({ open: false, id: null });

  const getApiaryName = (apiaryId: number) => {
    const apiary = apiaries.find(a => a.id === apiaryId);
    return apiary?.name || 'Неизвестная пасека';
  };

  if (hives.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-lg">
        <Box className="h-12 w-12 mx-auto mb-3 text-gray-300" />
        <p>Нет ульев</p>
        <p className="text-sm mt-1">Добавьте первый улей</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {hives.map((hive) => (
          <Card key={hive.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <Box className="h-5 w-5 text-blue-500" />
                    {hive.number}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                    <Home className="h-3.5 w-3.5" />
                    {getApiaryName(hive.apiaryId)}
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => onEdit(hive)}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-red-600"
                    onClick={() => setDeleteConfirm({ open: true, id: hive.id })}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Badge className={statusColors[hive.status] || 'bg-gray-100'}>
                    {hive.status}
                  </Badge>
                  <Badge variant="outline">{typeLabels[hive.type] || hive.type}</Badge>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <Hash className="h-3.5 w-3.5" />
                    Рамок: {hive.frames}
                  </span>
                  {hive.year && (
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {hive.year}
                    </span>
                  )}
                </div>

                {hive.material && (
                  <div className="text-xs text-gray-400">
                    Материал: {hive.material}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <ConfirmDialog
        isOpen={deleteConfirm.open}
        title="Удаление улья"
        message="Вы уверены, что хотите удалить этот улей? Все связанные данные (семья, осмотры, медосбор) также будут удалены."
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