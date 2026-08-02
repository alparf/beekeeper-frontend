'use client';

import { useState } from 'react';
import { Apiary } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { MapPin, Edit2, Trash2 } from 'lucide-react';

interface ApiaryListProps {
  apiaries: Apiary[];
  onDelete: (id: number) => void;
}

export function ApiaryList({ apiaries, onDelete }: ApiaryListProps) {
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; id: number | null }>({ open: false, id: null });

  if (apiaries.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-lg">
        <MapPin className="h-12 w-12 mx-auto mb-3 text-gray-300" />
        <p>Нет пасек</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {apiaries.map((apiary) => (
          <Card key={apiary.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg">{apiary.name}</h3>
                  {apiary.location && (
                    <p className="text-sm text-gray-500">{apiary.location}</p>
                  )}
                  <div className="mt-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${apiary.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {apiary.isActive ? 'Активна' : 'Неактивна'}
                    </span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-red-600"
                    onClick={() => setDeleteConfirm({ open: true, id: apiary.id })}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <ConfirmDialog
        isOpen={deleteConfirm.open}
        title="Удаление пасеки"
        message="Вы уверены, что хотите удалить эту пасеку? Все ульи и связанные данные будут удалены."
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