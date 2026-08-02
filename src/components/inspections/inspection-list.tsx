'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Inspection, Hive } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { Edit2, Trash2, Home, Image as ImageIcon, AlertCircle, Crown, Egg, Droplet, Sprout } from 'lucide-react';

interface InspectionListProps {
  inspections: Inspection[];
  hives: Hive[];
  onEdit: (inspection: Inspection) => void;
  onDelete: (id: number) => void;
}

export function InspectionList({ inspections, hives, onEdit, onDelete }: InspectionListProps) {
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

  if (inspections.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-lg">
        <Image
          src="/inspection.svg"
          alt="Осмотры"
          width={48}
          height={48}
          className="mx-auto mb-3 opacity-50"
          style={{
            filter: 'invert(40%) sepia(0%) saturate(0%) brightness(90%) contrast(90%)'
          }}
        />
        <p>Нет осмотров</p>
        <p className="text-sm mt-1">Добавьте первый осмотр</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {inspections.map((inspection) => (
          <Card key={inspection.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <Image
                      src="/inspection.svg"
                      alt="Дата осмотра"
                      width={20}
                      height={20}
                      className="h-5 w-5"
                      style={{
                        filter: 'brightness(0) saturate(100%) invert(40%) sepia(90%) saturate(2500%) hue-rotate(10deg) brightness(85%) contrast(95%)'
                      }}
                    />
                    {formatDate(inspection.date)}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                    <Home className="h-3.5 w-3.5" />
                    Улей: {getHiveNumber(inspection.hiveId)}
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => onEdit(inspection)}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-red-600"
                    onClick={() => setDeleteConfirm({ open: true, id: inspection.id })}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Фото – только ссылка */}
              {inspection.photoUrl && (
                <div className="mt-2">
                  <a
                    href={inspection.photoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-blue-600 hover:underline"
                  >
                    <ImageIcon className="h-4 w-4" />
                    Фото
                  </a>
                </div>
              )}

              <div className="mt-3 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-sm text-gray-700">
                  {inspection.queenPresent && (
                    <span className="inline-flex items-center gap-1">
                      <Crown className="h-3.5 w-3.5 text-gray-500" />
                      Матка
                    </span>
                  )}
                  {inspection.broodPresent && (
                    <span className="inline-flex items-center gap-1">
                      <Egg className="h-3.5 w-3.5 text-gray-500" />
                      Расплод
                    </span>
                  )}
                  {inspection.honey && (
                    <span className="inline-flex items-center gap-1">
                      <Droplet className="h-3.5 w-3.5 text-gray-500" />
                      Мёд
                    </span>
                  )}
                  {inspection.pollen && (
                    <span className="inline-flex items-center gap-1">
                      <Sprout className="h-3.5 w-3.5 text-gray-500" />
                      Перга
                    </span>
                  )}
                  {inspection.behavior && (
                    <Badge variant="outline" className="text-xs">
                      {inspection.behavior}
                    </Badge>
                  )}
                </div>

                {inspection.pests && (
                  <div className="text-sm text-gray-600">
                    Вредители: {inspection.pests}
                  </div>
                )}
                {inspection.diseases && (
                  <div className="text-sm text-gray-600">
                    Болезни: {inspection.diseases}
                  </div>
                )}

                {inspection.notes && (
                  <div className="text-sm text-gray-600 bg-gray-50 p-2 rounded-lg">
                    {inspection.notes}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <ConfirmDialog
        isOpen={deleteConfirm.open}
        title="Удаление осмотра"
        message="Вы уверены, что хотите удалить этот осмотр?"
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