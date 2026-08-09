'use client';

import Image from 'next/image';
import { Inspection } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Edit2, Trash2, AlertCircle } from 'lucide-react';
import { InspectionPhoto } from './inspection-photo';
import { InspectionStatusIcons } from './inspection-status-icons';

interface InspectionCardProps {
  inspection: Inspection;
  hiveNumber: string;
  onEdit: (inspection: Inspection) => void;
  onDelete: (id: number) => void;
}

export function InspectionCard({ inspection, hiveNumber, onEdit, onDelete }: InspectionCardProps) {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <Card>
      <CardContent className="p-4">
        {/* ===== ЗАГОЛОВОК ===== */}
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
            <div className="flex items-center gap-2 text-sm mt-1">
              Улей: <span className="font-bold text-gray-700">{hiveNumber}</span>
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
              onClick={() => onDelete(inspection.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* ===== ОСНОВНОЙ БЛОК ===== */}
        <div className="mt-3 space-y-1.5">
          {/* Вредители и болезни */}
          {inspection.pests && (
            <div className="text-sm text-red-600">Вредители: {inspection.pests}</div>
          )}
          {inspection.diseases && (
            <div className="text-sm text-red-600">Болезни: {inspection.diseases}</div>
          )}

          {/* Блок примечаний со ссылкой на фото справа */}
          <div className="flex items-start gap-1 text-sm text-gray-600 bg-gray-50 p-2 rounded-lg">
            <AlertCircle className="h-3.5 w-3.5 text-gray-400 mt-0.5 flex-shrink-0" />
            <span className="flex-1">
              {inspection.notes || 'Нет примечаний'}
            </span>
            <InspectionPhoto photoUrl={inspection.photoUrl} compact={true} />
          </div>

          {/* ===== СТАТУСЫ — ТЕПЕРЬ В САМОМ НИЗУ ===== */}
          <InspectionStatusIcons inspection={inspection} />
        </div>
      </CardContent>
    </Card>
  );
}