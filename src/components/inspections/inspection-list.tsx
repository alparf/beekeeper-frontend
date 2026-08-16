'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Inspection, Hive } from '@/types';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { InspectionCard } from './inspection-card';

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

  // Сортируем осмотры: сначала новые, потом старые
  const sortedInspections = useMemo(() => {
    return [...inspections].sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return dateB - dateA; // по убыванию (новые → старые)
    });
  }, [inspections]);

  if (sortedInspections.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-lg">
        <Image
          src="/inspection.svg"
          alt="Осмотры"
          width={48}
          height={48}
          className="mx-auto mb-3 opacity-50"
          style={{
            filter: 'brightness(0) saturate(100%) invert(30%) sepia(100%) saturate(2000%) hue-rotate(270deg) brightness(80%) contrast(95%)', // 👈 темно-фиолетовый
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
        {sortedInspections.map((inspection) => (
          <InspectionCard
            key={inspection.id}
            inspection={inspection}
            hiveNumber={getHiveNumber(inspection.hiveId)}
            onEdit={onEdit}
            onDelete={(id) => setDeleteConfirm({ open: true, id })}
          />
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