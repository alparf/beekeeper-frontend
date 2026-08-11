'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, CheckCircle } from 'lucide-react';

interface DashboardStatsCardsProps {
  totalApiaries: number;
  totalHives: number;
  totalColonies: number;
  activeColonies: number;
  inactiveColonies: number;
  totalInspections: number;
  inspectionsLast30Days: number;
  totalHarvest: number;
  selectedYearLabel: string;
}

export function DashboardStatsCards({
  totalApiaries,
  totalHives,
  totalColonies,
  activeColonies,
  inactiveColonies,
  totalInspections,
  inspectionsLast30Days,
  totalHarvest,
  selectedYearLabel,
}: DashboardStatsCardsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {/* Пасеки — красный */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-500">Пасеки</div>
              <div className="text-2xl font-bold">{totalApiaries}</div>
            </div>
            <MapPin className="h-8 w-8 text-red-500" />
          </div>
        </CardContent>
      </Card>

      {/* Ульи — синие */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-500">Ульи</div>
              <div className="text-2xl font-bold">{totalHives}</div>
            </div>
            <Image
              src="/hive.svg"
              alt="Ульи"
              width={32}
              height={32}
              className="h-8 w-8 opacity-70"
              style={{
                filter: 'brightness(0) saturate(100%) invert(40%) sepia(100%) saturate(2000%) hue-rotate(200deg) brightness(90%) contrast(90%)',
              }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Семьи (пчелка) */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-500">Семьи</div>
              <div className="text-2xl font-bold">{totalColonies}</div>
              <div className="text-xs text-gray-400">активных: {activeColonies}</div>
            </div>
              <Image
                src="/bee.svg"
                alt="Семьи"
                width={32}
                height={32}
                className="h-8 w-8 opacity-70"
                style={{
                  filter: 'brightness(0) saturate(100%) invert(80%) sepia(80%) saturate(1000%) hue-rotate(10deg) brightness(100%) contrast(100%)',
                }}
              />
          </div>
        </CardContent>
      </Card>

      {/* Осмотры */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-500">Осмотры</div>
              <div className="text-2xl font-bold">{totalInspections}</div>
              <div className="text-xs text-gray-400">за 30 дней: {inspectionsLast30Days}</div>
            </div>
              <Image
                src="/inspection.svg"
                alt="Осмотры"
                width={32}
                height={32}
                className="h-8 w-8 opacity-70"
                style={{
                  filter: 'brightness(0) saturate(100%) invert(20%) sepia(100%) saturate(2000%) hue-rotate(270deg) brightness(70%) contrast(100%)',
                }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Мёд */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-500">Мёд (всего)</div>
              <div className="text-2xl font-bold">{totalHarvest.toFixed(1)} кг</div>
              <div className="text-xs text-gray-400">{selectedYearLabel}</div>
            </div>
            <Image
              src="/honey.svg"
              alt="Медосбор"
              width={32}
              height={32}
              className="h-8 w-8 opacity-70"
              style={{
                filter: 'brightness(0) saturate(100%) invert(50%) sepia(80%) saturate(1800%) hue-rotate(5deg) brightness(90%) contrast(95%)',
              }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Активные семьи */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-500">Активные семьи</div>
              <div className="text-2xl font-bold">{activeColonies}</div>
              <div className="text-xs text-gray-400">
                {inactiveColonies > 0 ? `${inactiveColonies} неактивных` : 'все активны'}
              </div>
            </div>
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}