'use client';

import { useState } from 'react';
import { Treatment, Colony, Hive } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { Edit2, Trash2, Calendar, Home, Pill, CheckCircle, XCircle } from 'lucide-react';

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
  'клещ': 'bg-red-100 text-red-800',
  'нозематоз': 'bg-orange-100 text-orange-800',
  'гнилец': 'bg-purple-100 text-purple-800',
  'профилактика': 'bg-green-100 text-green-800',
  'другое': 'bg-gray-100 text-gray-800',
};

export function TreatmentList({ treatments, colonies, hives, onEdit, onDelete }: TreatmentListProps) {
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; id: number | null }>({ open: false, id: null });

  const getHiveNumber = (colonyId: number) => {
    const colony = colonies.find(c => c.id === colonyId);
    if (!colony) return 'Неизвестная семья';
    const hive = hives.find(h => h.id === colony.hiveId);
    return hive?.number || `Семья #${colony.id}`;
  };

  const getColonyInfo = (colonyId: number) => {
    const colony = colonies.find(c => c.id === colonyId);
    return colony;
  };

  if (treatments.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-lg">
        <Pill className="h-12 w-12 mx-auto mb-3 text-gray-300" />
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
                    <Calendar className="h-5 w-5 text-blue-500" />
                    {new Date(treatment.date).toLocaleDateString('ru-RU', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                    <Home className="h-3.5 w-3.5" />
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

              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge className={typeColors[treatment.type] || 'bg-gray-100'}>
                    {typeLabels[treatment.type] || treatment.type}
                  </Badge>
                  {treatment.effective ? (
                    <Badge className="bg-green-100 text-green-800"> Эффективно</Badge>
                  ) : (
                    <Badge className="bg-red-100 text-red-800"> Неэффективно</Badge>
                  )}
                </div>

                <div className="text-sm">
                  <span className="font-medium">Препарат:</span> {treatment.product}
                  {treatment.dosage && ` (${treatment.dosage})`}
                </div>

                {treatment.notes && (
                  <div className="text-sm text-gray-600 bg-gray-50 p-2 rounded-lg">
                    {treatment.notes}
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