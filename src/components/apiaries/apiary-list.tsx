'use client';

import { Apiary } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Edit2, Trash2, MapPin } from 'lucide-react';

interface ApiaryListProps {
  apiaries: Apiary[];
  onDelete: (id: number) => void;
  onEdit?: (apiary: Apiary) => void; // необязательный
}

export function ApiaryList({ apiaries, onDelete, onEdit }: ApiaryListProps) {
  if (apiaries.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-lg">
        <MapPin className="h-12 w-12 mx-auto mb-3 text-red-500 opacity-50" />
        <p>Нет пасек</p>
        <p className="text-sm mt-1">Добавьте первую пасеку</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {apiaries.map((apiary) => (
        <Card key={apiary.id}>
          <CardContent className="p-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg">{apiary.name}</h3>
                {apiary.location && (
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-red-500" />
                    {apiary.location}
                  </p>
                )}
                <span className={`inline-block mt-2 text-xs px-2 py-1 rounded-full ${apiary.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                  {apiary.isActive ? 'Активна' : 'Неактивна'}
                </span>
              </div>
              <div className="flex gap-1">
                {onEdit && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => onEdit(apiary)}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-red-600"
                  onClick={() => onDelete(apiary.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}