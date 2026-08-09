'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Hive } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { Edit2, Trash2, Calendar, Hash, Ruler, MapPin, CheckCircle, XCircle, AlertCircle, TreePine, Box, Beaker, Wrench } from 'lucide-react';

interface HiveListProps {
  hives: Hive[];
  apiaries: { id: number; name: string }[];
  onEdit: (hive: Hive) => void;
  onDelete: (id: number) => void;
}

const typeLabels: Record<string, string> = {
  'дадан': 'Дадан',
  'рута': 'Рута',
  'горизонтальный': 'Горизонтальный',
  'другое': 'Другое',
};

const typeColors: Record<string, string> = {
  'дадан': 'text-purple-600',
  'рута': 'text-blue-600',
  'горизонтальный': 'text-amber-600',
  'другое': 'text-gray-500',
};

const materialLabels: Record<string, string> = {
  'дерево': 'Дерево',
  'пластик': 'Пластик',
  'пенополистирол': 'Пенополистирол',
  'другое': 'Другое',
};

const materialColors: Record<string, string> = {
  'дерево': 'text-amber-700',
  'пластик': 'text-blue-500',
  'пенополистирол': 'text-cyan-500',
  'другое': 'text-gray-500',
};

const materialIcons: Record<string, React.ReactNode> = {
  'дерево': <TreePine className="h-3.5 w-3.5" />,
  'пластик': <Box className="h-3.5 w-3.5" />,
  'пенополистирол': <Beaker className="h-3.5 w-3.5" />,
  'другое': <Wrench className="h-3.5 w-3.5" />,
};

const statusLabels: Record<string, string> = {
  'активный': 'Активный',
  'резервный': 'Резервный',
  'списанный': 'Списанный',
};

const statusIcons: Record<string, React.ReactNode> = {
  'активный': <CheckCircle className="h-3.5 w-3.5 text-green-600" />,
  'резервный': <AlertCircle className="h-3.5 w-3.5 text-yellow-600" />,
  'списанный': <XCircle className="h-3.5 w-3.5 text-gray-400" />,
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
        <Image
          src="/hive.svg"
          alt="Улей"
          width={48}
          height={48}
          className="mx-auto mb-3 opacity-50"
          style={{
            filter: 'invert(40%) sepia(0%) saturate(0%) brightness(90%) contrast(90%)'
          }}
        />
        <p>Нет ульев</p>
        <p className="text-sm mt-1">Добавьте первый улей</p>
      </div>
    );
  }

  return (
    <>
      {/* Изменена сетка: 4 колонки на больших экранах */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        {hives.map((hive) => (
          <Card key={hive.id}>
            {/* Уменьшен отступ внутри карточки с p-4 на p-3 */}
            <CardContent className="p-3">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <Image
                      src="/hive.svg"
                      alt="Улей"
                      width={20}
                      height={20}
                      className="h-5 w-5"
                      style={{
                        filter: 'brightness(0) saturate(100%) invert(45%) sepia(80%) saturate(2000%) hue-rotate(130deg) brightness(95%) contrast(95%)'
                      }}
                    />
                    {hive.number}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                    <MapPin className="h-3.5 w-3.5" />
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

              <div className="mt-3 space-y-1.5">
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className={`inline-flex items-center gap-1 ${typeColors[hive.type] || 'text-gray-500'}`}>
                    <Ruler className="h-3.5 w-3.5" />
                    {typeLabels[hive.type] || hive.type}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    {statusIcons[hive.status]}
                    <span className={hive.status === 'активный' ? 'text-green-600' : hive.status === 'резервный' ? 'text-yellow-600' : 'text-gray-400'}>
                      {statusLabels[hive.status]}
                    </span>
                  </span>
                  {hive.material && (
                    <span className={`inline-flex items-center gap-1 ${materialColors[hive.material] || 'text-gray-500'}`}>
                      {materialIcons[hive.material] || <Wrench className="h-3.5 w-3.5" />}
                      {materialLabels[hive.material] || hive.material}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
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