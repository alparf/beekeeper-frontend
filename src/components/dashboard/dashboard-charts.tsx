'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

interface DashboardChartsProps {
  harvestData: { type: string; amount: number }[];
  strengthData: { name: string; value: number }[];
  breedData: { name: string; value: number }[];
  totalColonies: number;
  selectedYearLabel: string;
  activeColonies: number;
  inactiveColonies: number;
  coloniesWithoutQueen: number;
  weakColonies: number;
}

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

export function DashboardCharts({
  harvestData,
  strengthData,
  breedData,
  totalColonies,
  selectedYearLabel,
  activeColonies,
  inactiveColonies,
  coloniesWithoutQueen,
  weakColonies,
}: DashboardChartsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Медосбор по типам */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Медосбор по типам</CardTitle>
          <p className="text-sm text-gray-500">{selectedYearLabel}</p>
        </CardHeader>
        <CardContent>
          {harvestData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={harvestData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="type" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center text-gray-400 py-8">
              Нет данных о медосборе за выбранный сезон
            </div>
          )}
        </CardContent>
      </Card>

      {/* Распределение семей по силе */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Распределение семей по силе</CardTitle>
          <p className="text-sm text-gray-500">Всего: {totalColonies} семей</p>
        </CardHeader>
        <CardContent>
          {strengthData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={strengthData}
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
                  {strengthData.map((entry) => (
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
          <p className="text-sm text-gray-500">Всего: {totalColonies} семей</p>
        </CardHeader>
        <CardContent>
          {breedData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={breedData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#8b5cf6">
                  {breedData.map((entry) => (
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
              <span className="font-semibold">{totalColonies}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Активных:</span>
              <span className="font-semibold text-green-600">{activeColonies}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Неактивных:</span>
              <span className="font-semibold text-red-600">{inactiveColonies}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Без матки:</span>
              <span className="font-semibold text-red-600">{coloniesWithoutQueen}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Слабых:</span>
              <span className="font-semibold text-orange-600">{weakColonies}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}