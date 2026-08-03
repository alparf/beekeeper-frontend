'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Harvest, Hive } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { Edit2, Trash2, Calendar, Droplet, AlertCircle } from 'lucide-react';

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

const typeColors: Record<string, string> = {
  'цветочный': 'text-pink-600',
  'липовый': 'text-amber-600',
  'гречишный': 'text-amber-800',
  'подсолнечниковый': 'text-yellow-600',
  'разнотравье': 'text-green-600',
  'другой': 'text-gray-500',
};

export function HarvestList({ harvests, hives, onEdit, onDelete }: HarvestListProps) {
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; id: number | null }>({ open: false, id: null });

  const getHiveNumber = (hiveId: number) => {
    const hive = hives.find(h => h.id === hiveId);
    return hive?.number || 'Неизвестный улей';
  };

  if (harvests.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-lg">
        <Image
          src="/honey.svg"
          alt="Мёд"
          width={48}
          height={48}
          className="mx-auto mb-3 opacity-50"
          style={{
            filter: 'invert(40%) sepia(0%) saturate(0%) brightness(90%) contrast(90%)'
          }}
        />
        <p>Нет записей о медосборе</p>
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
                    <Image
                      src="/honey.svg"
                      alt="Мёд"
                      width={20}
                      height={20}
                      className="h-5 w-5"
                      style={{
                        filter: 'brightness(0) saturate(100%) invert(60%) sepia(95%) saturate(2500%) hue-rotate(20deg) brightness(95%) contrast(95%)'
                      }}
                    />
                    {new Date(harvest.date).toLocaleDateString('ru-RU', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                    <Image
                      src="/hive.svg"
                      alt="Улей"
                      width={14}
                      height={14}
                      className="h-3.5 w-3.5"
                      style={{
                        filter: 'invert(40%) sepia(0%) saturate(0%) brightness(90%) contrast(90%)'
                      }}
                    />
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

              <div className="mt-3 space-y-1.5">
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="inline-flex items-center gap-1">
                    <Droplet className="h-3.5 w-3.5 text-gray-500" />
                    {harvest.amount} кг
                  </span>
                  <span className={typeColors[harvest.type] || 'text-gray-500'}>
                    {typeLabels[harvest.type] || harvest.type}
                  </span>
                  {harvest.quality && (
                    <span className="text-sm text-gray-500">
                      Качество: {harvest.quality}
                    </span>
                  )}
                </div>

                {harvest.notes && (
                  <div className="flex items-start gap-1 text-sm text-gray-600 bg-gray-50 p-2 rounded-lg">
                    <AlertCircle className="h-3.5 w-3.5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <span>{harvest.notes}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <ConfirmDialog
        isOpen={deleteConfirm.open}
        title="Удаление записи о медосборе"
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