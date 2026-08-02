'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Treatment, Colony, Hive } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { Edit2, Trash2, Home, CheckCircle, XCircle, Syringe, AlertCircle } from 'lucide-react';

interface TreatmentListProps {
  treatments: Treatment[];
  colonies: Colony[];
  hives: Hive[];
  onEdit: (treatment: Treatment) => void;
  onDelete: (id: number) => void;
}

const typeLabels: Record<string, string> = {
  'клещ': 'От клеща',
  'нозематоз': 'От нозематоза',
  'гнилец': 'От гнильца',
  'профилактика': 'Профилактика',
  'другое': 'Другое',
};

const typeColors: Record<string, string> = {
  'клещ': 'text-red-600',
  'нозематоз': 'text-orange-600',
  'гнилец': 'text-purple-600',
  'профилактика': 'text-green-600',
  'другое': 'text-gray-500',
};

export function TreatmentList({ treatments, colonies, hives, onEdit, onDelete }: TreatmentListProps) {
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; id: number | null }>({ open: false, id: null });

  const getHiveNumber = (colonyId: number) => {
    const colony = colonies.find(c => c.id === colonyId);
    if (!colony) return 'Неизвестная семья';
    const hive = hives.find(h => h.id === colony.hiveId);
    return hive?.number || `Семья #${colony.id}`;
  };

  if (treatments.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-lg">
        <Image
          src="/tablet.svg"
          alt="Обработки"
          width={48}
          height={48}
          className="mx-auto mb-3 opacity-50"
          style={{
            filter: 'invert(40%) sepia(0%) saturate(0%) brightness(90%) contrast(90%)'
          }}
        />
        <p>Нет обработок</p>
        <p className="text-sm mt-1">Добавьте первую обработку</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {treatments.map((treatment) => (
          <Card key={treatment.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <Image
                      src="/tablet.svg"
                      alt="Дата обработки"
                      width={20}
                      height={20}
                      className="h-5 w-5"
                      style={{
                        filter: 'brightness(0) saturate(100%) invert(35%) sepia(80%) saturate(1800%) hue-rotate(195deg) brightness(85%) contrast(95%)'
                      }}
                    />
                    {new Date(treatment.date).toLocaleDateString('ru-RU', {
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
                    Улей: {getHiveNumber(treatment.colonyId)}
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => onEdit(treatment)}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-red-600"
                    onClick={() => setDeleteConfirm({ open: true, id: treatment.id })}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="mt-3 space-y-1.5">
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className={`inline-flex items-center gap-1 ${typeColors[treatment.type] || 'text-gray-500'}`}>
                    <Syringe className="h-3.5 w-3.5" />
                    {typeLabels[treatment.type] || treatment.type}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    {treatment.effective ? (
                      <CheckCircle className="h-3.5 w-3.5 text-green-600" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5 text-red-600" />
                    )}
                    {treatment.product}
                  </span>
                </div>

                {treatment.dosage && (
                  <div className="text-sm text-gray-600">
                    Дозировка: {treatment.dosage}
                  </div>
                )}

                {treatment.notes && (
                  <div className="flex items-start gap-1 text-sm text-gray-600 bg-gray-50 p-2 rounded-lg">
                    <AlertCircle className="h-3.5 w-3.5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <span>{treatment.notes}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <ConfirmDialog
        isOpen={deleteConfirm.open}
        title="Удаление обработки"
        message="Вы уверены, что хотите удалить эту обработку?"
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