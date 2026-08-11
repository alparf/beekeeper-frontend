'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Colony, Hive } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { Edit2, Trash2, Calendar, AlertCircle, CheckCircle, XCircle, Dna, Crown } from 'lucide-react';

interface ColonyListProps {
  colonies: Colony[];
  hives: Hive[];
  onEdit: (colony: Colony) => void;
  onDelete: (id: number) => void;
}

const strengthLabels: Record<string, string> = {
  'сильная': 'Сильная',
  'средняя': 'Средняя',
  'слабая': 'Слабая',
  'без матки': 'Без матки',
};

const strengthColors: Record<string, string> = {
  'сильная': 'text-green-600',
  'средняя': 'text-yellow-600',
  'слабая': 'text-orange-600',
  'без матки': 'text-red-600',
};

const breedLabels: Record<string, string> = {
  'карпатка': 'Карпатка',
  'среднерусская': 'Среднерусская',
  'итальянская': 'Итальянская',
  'бакфаст': 'Бакфаст',
  'другая': 'Другая',
};

const breedColors: Record<string, string> = {
  'карпатка': 'text-purple-600',
  'среднерусская': 'text-blue-600',
  'итальянская': 'text-amber-600',
  'бакфаст': 'text-cyan-600',
  'другая': 'text-gray-500',
};

export function ColonyList({ colonies, hives, onEdit, onDelete }: ColonyListProps) {
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; id: number | null }>({ open: false, id: null });

  const getHiveNumber = (hiveId: number) => {
    const hive = hives.find(h => h.id === hiveId);
    return hive?.number || 'Неизвестный улей';
  };

  // Функция для вычисления возраста матки
  const getQueenAge = (birthDate: Date | string | null | undefined) => {
    if (!birthDate) return null;
    const birth = new Date(birthDate);
    const now = new Date();
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    if (months < 0) {
      years--;
      months += 12;
    }
    return { years, months };
  };

  if (colonies.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-lg">
        <Image
          src="/bee.svg"
          alt="Пчела"
          width={48}
          height={48}
          className="mx-auto mb-3 opacity-50"
          style={{
            filter: 'invert(40%) sepia(0%) saturate(0%) brightness(90%) contrast(90%)'
          }}
        />
        <p>Нет пчелосемей</p>
        <p className="text-sm mt-1">Добавьте первую семью</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        {colonies.map((colony) => {
          const queenAge = getQueenAge(colony.queenBirthDate);
          return (
            <Card key={colony.id}>
              <CardContent className="p-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                      <Image
                        src="/bee.svg"
                        alt="Пчела"
                        width={20}
                        height={20}
                        className="h-5 w-5"
                        style={{
                          filter: 'brightness(0) saturate(100%) invert(80%) sepia(80%) saturate(1000%) hue-rotate(10deg) brightness(100%) contrast(100%)',
                        }}
                      />
                      {getHiveNumber(colony.hiveId)}
                    </h3>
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

                <div className="mt-3 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <span className={`inline-flex items-center gap-1 ${strengthColors[colony.strength] || 'text-gray-500'}`}>
                      <AlertCircle className="h-3.5 w-3.5" />
                      {strengthLabels[colony.strength] || colony.strength}
                    </span>
                    <span className={`inline-flex items-center gap-1 ${breedColors[colony.breed] || 'text-gray-500'}`}>
                      <Dna className="h-3.5 w-3.5" />
                      {breedLabels[colony.breed] || colony.breed}
                    </span>
                    {colony.isActive ? (
                      <span className="inline-flex items-center gap-1 text-green-600">
                        <CheckCircle className="h-3.5 w-3.5" />
                        Активна
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-gray-400">
                        <XCircle className="h-3.5 w-3.5" />
                        Неактивна
                      </span>
                    )}
                  </div>

                  {colony.formedAt && (
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Calendar className="h-3.5 w-3.5" />
                      Сформирована: {new Date(colony.formedAt).toLocaleDateString('ru-RU')}
                    </div>
                  )}

                  {/* Возраст матки */}
                  {queenAge && (
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Crown className="h-3.5 w-3.5 text-amber-600" />
                      Матка: {queenAge.years} г. {queenAge.months} мес.
                      {colony.queenBirthDate && (
                        <span className="text-xs text-gray-400 ml-1">
                          (с {new Date(colony.queenBirthDate).toLocaleDateString('ru-RU')})
                        </span>
                      )}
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