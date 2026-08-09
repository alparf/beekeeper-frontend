'use client';

import { Inspection } from '@/types';
import { Crown, Egg, Droplet, Sprout, Smile, Frown, AlertTriangle } from 'lucide-react';

interface InspectionStatusIconsProps {
  inspection: Inspection;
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
    icon: <Crown className="h-4 w-4" />,
    presentColor: 'text-amber-600',   // золотой — символ матки
    absentColor: 'text-gray-300',
    presentLabel: 'Матка есть',
    absentLabel: 'Матка отсутствует'
  },
  'brood': {
    icon: <Egg className="h-4 w-4" />,
    presentColor: 'text-orange-500',  // оранжевый — цвет расплода
    absentColor: 'text-gray-300',
    presentLabel: 'Расплод есть',
    absentLabel: 'Расплод отсутствует'
  },
  'honey': {
    icon: <Droplet className="h-4 w-4" />,
    presentColor: 'text-yellow-600',  // янтарный — цвет мёда
    absentColor: 'text-gray-300',
    presentLabel: 'Мёд есть',
    absentLabel: 'Мёд отсутствует'
  },
  'pollen': {
    icon: <Sprout className="h-4 w-4" />,
    presentColor: 'text-green-600',   // зелёный — цвет перги/растений
    absentColor: 'text-gray-300',
    presentLabel: 'Перга есть',
    absentLabel: 'Перга отсутствует'
  },
};

export function InspectionStatusIcons({ inspection }: InspectionStatusIconsProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      {/* Матка */}
      {inspection.queenPresent !== null && inspection.queenPresent !== undefined && (
        <span
          className={`inline-flex items-center gap-1 ${inspection.queenPresent ? statusConfig.queen.presentColor : statusConfig.queen.absentColor}`}
          title={inspection.queenPresent ? statusConfig.queen.presentLabel : statusConfig.queen.absentLabel}
        >
          {statusConfig.queen.icon}
        </span>
      )}
      {/* Расплод */}
      {inspection.broodPresent !== null && inspection.broodPresent !== undefined && (
        <span
          className={`inline-flex items-center gap-1 ${inspection.broodPresent ? statusConfig.brood.presentColor : statusConfig.brood.absentColor}`}
          title={inspection.broodPresent ? statusConfig.brood.presentLabel : statusConfig.brood.absentLabel}
        >
          {statusConfig.brood.icon}
        </span>
      )}
      {/* Мёд */}
      {inspection.honey !== null && inspection.honey !== undefined && (
        <span
          className={`inline-flex items-center gap-1 ${inspection.honey ? statusConfig.honey.presentColor : statusConfig.honey.absentColor}`}
          title={inspection.honey ? statusConfig.honey.presentLabel : statusConfig.honey.absentLabel}
        >
          {statusConfig.honey.icon}
        </span>
      )}
      {/* Перга */}
      {inspection.pollen !== null && inspection.pollen !== undefined && (
        <span
          className={`inline-flex items-center gap-1 ${inspection.pollen ? statusConfig.pollen.presentColor : statusConfig.pollen.absentColor}`}
          title={inspection.pollen ? statusConfig.pollen.presentLabel : statusConfig.pollen.absentLabel}
        >
          {statusConfig.pollen.icon}
        </span>
      )}
      {/* Поведение — остаётся с текстом */}
      {inspection.behavior && behaviorConfig[inspection.behavior] && (
        <span className={`inline-flex items-center gap-1 ${behaviorConfig[inspection.behavior].color}`}>
          {behaviorConfig[inspection.behavior].icon}
          {behaviorConfig[inspection.behavior].label}
        </span>
      )}
    </div>
  );
}