'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { useBeeData } from '@/hooks/useBeeData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import {
  MapPin, LayoutDashboard, AlertTriangle, Users,
  CheckCircle, XCircle, PieChart as PieChartIcon
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';

// Компонент выбора года (для медосбора)
function YearSelect({ value, onChange }: { value: string; onChange: (val: string) => void }) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 11 }, (_, i) => currentYear - i);

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <option value="">Все сезоны</option>
      {years.map((year) => (
        <option key={year} value={year}>
          {year}
        </option>
      ))}
    </select>
  );
}

// Цвета для диаграмм
const COLORS = {
  'сильная': '#22c55e',
  'средняя': '#eab308',
  'слабая': '#f97316',
  'без матки': '#ef4444',
};

const BREED_COLORS = {
  'карпатка': '#8b5cf6',
  'среднерусская': '#3b82f6',
  'итальянская': '#f59e0b',
  'бакфаст': '#06b6d4',
  'другая': '#6b7280',
};

export function DashboardSection() {
  const { apiaries, hives, colonies, inspections, harvests, loading } = useBeeData();
  const [selectedYear, setSelectedYear] = useState<string>('');

  const stats = useMemo(() => {
    // Фильтруем медосбор по году
    const filteredHarvests = selectedYear
      ? harvests.filter(h => new Date(h.date).getFullYear() === parseInt(selectedYear))
      : harvests;

    const totalApiaries = apiaries.length;
    const totalHives = hives.length;
    const totalColonies = colonies.length;
    const activeColonies = colonies.filter(c => c.isActive).length;
    const inactiveColonies = totalColonies - activeColonies;
    const coloniesWithoutQueen = colonies.filter(c => c.strength === 'без матки').length;
    const weakColonies = colonies.filter(c => c.strength === 'слабая').length;

    // Статистика по семьям: сила
    const strengthCount = colonies.reduce((acc, c) => {
      acc[c.strength] = (acc[c.strength] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    const strengthData = Object.entries(strengthCount).map(([name, value]) => ({
      name,
      value,
    }));

    // Статистика по породам
    const breedCount = colonies.reduce((acc, c) => {
      acc[c.breed] = (acc[c.breed] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    const breedData = Object.entries(breedCount).map(([name, value]) => ({
      name,
      value,
    }));

    const totalInspections = inspections.length;
    const inspectionsLast30Days = inspections.filter(i => {
      const diff = (new Date().getTime() - new Date(i.date).getTime()) / (1000 * 60 * 60 * 24);
      return diff <= 30;
    }).length;

    // Статистика медосбора
    const totalHarvest = filteredHarvests.reduce((sum, h) => sum + h.amount, 0);
    const harvestByType = filteredHarvests.reduce((acc, h) => {
      acc[h.type] = (acc[h.type] || 0) + h.amount;
      return acc;
    }, {} as Record<string, number>);
    const harvestData = Object.entries(harvestByType).map(([type, amount]) => ({ type, amount }));

    // Предупреждения
    const warnings = [];
    if (coloniesWithoutQueen > 0) {
      warnings.push(`${coloniesWithoutQueen} семей без матки`);
    }
    const hivesWithoutInspection = hives.filter(hive => {
      if (hive.status !== 'активный') return false;
      const lastInspection = inspections
        .filter(i => i.hiveId === hive.id)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
      if (!lastInspection) return true;
      const diff = (new Date().getTime() - new Date(lastInspection.date).getTime()) / (1000 * 60 * 60 * 24);
      return diff > 30;
    });
    if (hivesWithoutInspection.length > 0) {
      warnings.push(`${hivesWithoutInspection.length} ульев не осмотрены более 30 дней`);
    }
    if (weakColonies > 0) {
      warnings.push(`${weakColonies} слабых семей`);
    }

    return {
      totalApiaries,
      totalHives,
      totalColonies,
      activeColonies,
      inactiveColonies,
      coloniesWithoutQueen,
      weakColonies,
      strengthData,
      breedData,
      totalInspections,
      inspectionsLast30Days,
      totalHarvest,
      harvestData,
      warnings,
      selectedYearLabel: selectedYear || 'все сезоны',
    };
  }, [apiaries, hives, colonies, inspections, harvests, selectedYear]);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-24" />)}
        </div>
        <Skeleton className="h-64" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Заголовок с выбором года */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Статистика</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Сезон:</span>
          <YearSelect value={selectedYear} onChange={setSelectedYear} />
        </div>
      </div>

      {/* Карточки */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Пасеки</div>
                <div className="text-2xl font-bold">{stats.totalApiaries}</div>
              </div>
              <MapPin className="h-8 w-8 text-gray-400" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Ульи</div>
                <div className="text-2xl font-bold">{stats.totalHives}</div>
              </div>
              <Image
                src="/hive.svg"
                alt="Ульи"
                width={32}
                height={32}
                className="h-8 w-8 opacity-60"
                style={{
                  filter: 'invert(40%) sepia(0%) saturate(0%) brightness(90%) contrast(90%)'
                }}
              />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Семьи</div>
                <div className="text-2xl font-bold">{stats.totalColonies}</div>
                <div className="text-xs text-gray-400">активных: {stats.activeColonies}</div>
              </div>
              <Users className="h-8 w-8 text-gray-400" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Осмотры</div>
                <div className="text-2xl font-bold">{stats.totalInspections}</div>
                <div className="text-xs text-gray-400">за 30 дней: {stats.inspectionsLast30Days}</div>
              </div>
              <Image
                src="/inspection.svg"
                alt="Осмотры"
                width={32}
                height={32}
                className="h-8 w-8 opacity-60"
                style={{
                  filter: 'invert(40%) sepia(0%) saturate(0%) brightness(90%) contrast(90%)'
                }}
              />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Мёд (всего)</div>
                <div className="text-2xl font-bold">{stats.totalHarvest.toFixed(1)} кг</div>
                <div className="text-xs text-gray-400">{stats.selectedYearLabel}</div>
              </div>
              <Image
                src="/honey.svg"
                alt="Медосбор"
                width={32}
                height={32}
                className="h-8 w-8 opacity-60"
                style={{
                  filter: 'invert(40%) sepia(0%) saturate(0%) brightness(90%) contrast(90%)'
                }}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Активные семьи</div>
                <div className="text-2xl font-bold">{stats.activeColonies}</div>
                <div className="text-xs text-gray-400">
                  {stats.inactiveColonies > 0 ? `${stats.inactiveColonies} неактивных` : 'все активны'}
                </div>
              </div>
              <CheckCircle className="h-8 w-8 text-gray-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Предупреждения */}
      {stats.warnings.length > 0 && (
        <Card className="border-yellow-300 bg-yellow-50">
          <CardContent className="p-4">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <div className="font-medium text-yellow-800">Внимание</div>
                <ul className="list-disc list-inside text-sm text-yellow-700">
                  {stats.warnings.map((w, i) => <li key={i}>{w}</li>)}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Графики */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Медосбор по типам */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Медосбор по типам</CardTitle>
            <p className="text-sm text-gray-500">{stats.selectedYearLabel}</p>
          </CardHeader>
          <CardContent>
            {stats.harvestData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={stats.harvestData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="type" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="amount" fill="#f59e0b" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center text-gray-400 py-8">Нет данных о медосборе за выбранный сезон</div>
            )}
          </CardContent>
        </Card>

        {/* Распределение семей по силе */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Распределение семей по силе</CardTitle>
            <p className="text-sm text-gray-500">Всего: {stats.totalColonies} семей</p>
          </CardHeader>
          <CardContent>
            {stats.strengthData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={stats.strengthData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label={({ name, percent }) => {
                      if (percent === undefined) return name;
                      return `${name} ${(percent * 100).toFixed(0)}%`;
                    }}
                  >
                    {stats.strengthData.map((entry) => (
                      <Cell 
                        key={`cell-${entry.name}`} 
                        fill={COLORS[entry.name as keyof typeof COLORS] || '#6b7280'} 
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center text-gray-400 py-8">Нет данных о семьях</div>
            )}
          </CardContent>
        </Card>

        {/* Породы семей */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Породы семей</CardTitle>
            <p className="text-sm text-gray-500">Всего: {stats.totalColonies} семей</p>
          </CardHeader>
          <CardContent>
            {stats.breedData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={stats.breedData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#8b5cf6">
                    {stats.breedData.map((entry) => (
                      <Cell 
                        key={`cell-${entry.name}`} 
                        fill={BREED_COLORS[entry.name as keyof typeof BREED_COLORS] || '#6b7280'} 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center text-gray-400 py-8">Нет данных о породах</div>
            )}
          </CardContent>
        </Card>

        {/* Сводка по семьям */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Сводка по семьям</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Всего семей:</span>
                <span className="font-semibold">{stats.totalColonies}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Активных:</span>
                <span className="font-semibold text-green-600">{stats.activeColonies}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Неактивных:</span>
                <span className="font-semibold text-red-600">{stats.inactiveColonies}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Без матки:</span>
                <span className="font-semibold text-red-600">{stats.coloniesWithoutQueen}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Слабых:</span>
                <span className="font-semibold text-orange-600">{stats.weakColonies}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}