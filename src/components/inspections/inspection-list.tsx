'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Inspection, Hive } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { Edit2, Trash2, Image as ImageIcon, AlertCircle, Crown, Egg, Droplet, Sprout, Smile, Frown, AlertTriangle } from 'lucide-react';

interface InspectionListProps {
  inspections: Inspection[];
  hives: Hive[];
  onEdit: (inspection: Inspection) => void;
  onDelete: (id: number) => void;
}

const behaviorConfig: Record<string, { icon: React.ReactNode; color: string; label: string }> = {
  'спокойное': {
    icon: <Smile className="h-3.5 w-3.5" />,
    color: 'text-green-600',
    label: 'Спокойное'
  },
  'агрессивное': {
    icon: <Frown className="h-3.5 w-3.5" />,
    color: 'text-red-600',
    label: 'Агрессивное'
  },
  'тревожное': {
    icon: <AlertTriangle className="h-3.5 w-3.5" />,
    color: 'text-yellow-600',
    label: 'Тревожное'
  },
};

const statusConfig: Record<string, { icon: React.ReactNode; presentColor: string; absentColor: string; presentLabel: string; absentLabel: string }> = {
  'queen': {
    icon: <Crown className="h-3.5 w-3.5" />,
    presentColor: 'text-purple-600',
    absentColor: 'text-gray-400',
    presentLabel: 'Матка',
    absentLabel: 'Нет матки'
  },
  'brood': {
    icon: <Egg className="h-3.5 w-3.5" />,
    presentColor: 'text-orange-500',
    absentColor: 'text-gray-400',
    presentLabel: 'Расплод',
    absentLabel: 'Нет расплода'
  },
  'honey': {
    icon: <Droplet className="h-3.5 w-3.5" />,
    presentColor: 'text-amber-500',
    absentColor: 'text-gray-400',
    presentLabel: 'Мёд',
    absentLabel: 'Нет мёда'
  },
  'pollen': {
    icon: <Sprout className="h-3.5 w-3.5" />,
    presentColor: 'text-yellow-600',
    absentColor: 'text-gray-400',
    presentLabel: 'Перга',
    absentLabel: 'Нет перги'
  },
};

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
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  {inspection.queenPresent !== null && inspection.queenPresent !== undefined && (
                    <span className={`inline-flex items-center gap-1 ${inspection.queenPresent ? statusConfig.queen.presentColor : statusConfig.queen.absentColor}`}>
                      {statusConfig.queen.icon}
                      {inspection.queenPresent ? statusConfig.queen.presentLabel : statusConfig.queen.absentLabel}
                    </span>
                  )}
                  {inspection.broodPresent !== null && inspection.broodPresent !== undefined && (
                    <span className={`inline-flex items-center gap-1 ${inspection.broodPresent ? statusConfig.brood.presentColor : statusConfig.brood.absentColor}`}>
                      {statusConfig.brood.icon}
                      {inspection.broodPresent ? statusConfig.brood.presentLabel : statusConfig.brood.absentLabel}
                    </span>
                  )}
                  {inspection.honey !== null && inspection.honey !== undefined && (
                    <span className={`inline-flex items-center gap-1 ${inspection.honey ? statusConfig.honey.presentColor : statusConfig.honey.absentColor}`}>
                      {statusConfig.honey.icon}
                      {inspection.honey ? statusConfig.honey.presentLabel : statusConfig.honey.absentLabel}
                    </span>
                  )}
                  {inspection.pollen !== null && inspection.pollen !== undefined && (
                    <span className={`inline-flex items-center gap-1 ${inspection.pollen ? statusConfig.pollen.presentColor : statusConfig.pollen.absentColor}`}>
                      {statusConfig.pollen.icon}
                      {inspection.pollen ? statusConfig.pollen.presentLabel : statusConfig.pollen.absentLabel}
                    </span>
                  )}
                  {inspection.behavior && behaviorConfig[inspection.behavior] && (
                    <span className={`inline-flex items-center gap-1 ${behaviorConfig[inspection.behavior].color}`}>
                      {behaviorConfig[inspection.behavior].icon}
                      {behaviorConfig[inspection.behavior].label}
                    </span>
                  )}
                </div>

                {inspection.pests && (
                  <div className="text-sm text-red-600">
                    Вредители: {inspection.pests}
                  </div>
                )}
                {inspection.diseases && (
                  <div className="text-sm text-red-600">
                    Болезни: {inspection.diseases}
                  </div>
                )}

                {inspection.notes && (
                  <div className="flex items-start gap-1 text-sm text-gray-600 bg-gray-50 p-2 rounded-lg">
                    <AlertCircle className="h-3.5 w-3.5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <span>{inspection.notes}</span>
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