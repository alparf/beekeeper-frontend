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
  Legend,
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

// === Единая палитра ===
const STRENGTH_COLORS: Record<string, string> = {
  'сильная': '#22c55e',
  'средняя': '#eab308',
  'слабая': '#f97316',
  'без матки': '#ef4444',
};

const BREED_COLORS: Record<string, string> = {
  'карпатка': '#8b5cf6',
  'среднерусская': '#3b82f6',
  'итальянская': '#f59e0b',
  'бакфаст': '#06b6d4',
  'другая': '#6b7280',
};

// === Единые стили осей/сетки ===
const axisTick = { fontSize: 12, fill: '#6b7280' };
const axisCommon = {
  tick: axisTick,
  axisLine: false,
  tickLine: false,
} as const;

const gridCommon = {
  strokeDasharray: '3 3',
  stroke: '#e5e7eb',
  vertical: false,
} as const;

// === Единый тултип ===
function ChartTooltip({ active, payload, label, unit }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-md text-sm">
      {label && <div className="mb-1 font-medium text-gray-700">{label}</div>}
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: p.color || p.fill || p.payload?.fill || '#6b7280' }}
          />
          <span className="text-gray-600">{p.name}:</span>
          <span className="font-semibold text-gray-800">
            {typeof p.value === 'number' ? p.value.toFixed(p.value % 1 === 0 ? 0 : 1) : p.value}
            {unit || ''}
          </span>
        </div>
      ))}
    </div>
  );
}

// === Заглушка для пустых графиков ===
function EmptyChart({ text }: { text: string }) {
  return (
    <div className="flex h-[250px] items-center justify-center text-sm text-gray-400">
      {text}
    </div>
  );
}

// === Строка сводки с прогресс-баром ===
function SummaryRow({
  label,
  value,
  total,
  color,
  textColor,
}: {
  label: string;
  value: number;
  total: number;
  color: string;
  textColor: string;
}) {
  const percent = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="text-gray-600">{label}</span>
        <span className={`font-semibold ${textColor}`}>
          {value}
          {total > 0 && (
            <span className="ml-1 text-xs font-normal text-gray-400">({percent}%)</span>
          )}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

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
  const hasHarvest = harvestData.some((d) => d.amount > 0);
  const hasStrength = strengthData.some((d) => d.value > 0);
  const hasBreed = breedData.some((d) => d.value > 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* === Медосбор по типам === */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Медосбор по типам</CardTitle>
          <p className="text-sm text-gray-500">{selectedYearLabel}</p>
        </CardHeader>
        <CardContent>
          {hasHarvest ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart
                data={harvestData}
                margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
              >
                <CartesianGrid {...gridCommon} />
                <XAxis dataKey="type" {...axisCommon} />
                <YAxis {...axisCommon} allowDecimals={false} />
                <Tooltip content={<ChartTooltip unit=" кг" />} cursor={{ fill: '#f9fafb' }} />
                <Bar dataKey="amount" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <EmptyChart text="Нет данных о медосборе за выбранный сезон" />
          )}
        </CardContent>
      </Card>

      {/* === Распределение семей по силе === */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Распределение семей по силе</CardTitle>
          <p className="text-sm text-gray-500">Всего: {totalColonies} семей</p>
        </CardHeader>
        <CardContent>
          {hasStrength ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={strengthData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                >
                  {strengthData.map((entry) => (
                    <Cell
                      key={`cell-${entry.name}`}
                      fill={STRENGTH_COLORS[entry.name] || '#6b7280'}
                    />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip unit=" семей" />} />
                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  iconSize={8}
                  formatter={(value) => (
                    <span className="text-sm text-gray-600">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <EmptyChart text="Нет данных о семьях" />
          )}
        </CardContent>
      </Card>

      {/* === Породы семей === */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Породы семей</CardTitle>
          <p className="text-sm text-gray-500">Всего: {totalColonies} семей</p>
        </CardHeader>
        <CardContent>
          {hasBreed ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart
                data={breedData}
                margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
              >
                <CartesianGrid {...gridCommon} />
                <XAxis dataKey="name" {...axisCommon} />
                <YAxis {...axisCommon} allowDecimals={false} />
                <Tooltip content={<ChartTooltip unit=" семей" />} cursor={{ fill: '#f9fafb' }} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {breedData.map((entry) => (
                    <Cell
                      key={`cell-${entry.name}`}
                      fill={BREED_COLORS[entry.name] || '#6b7280'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <EmptyChart text="Нет данных о породах" />
          )}
        </CardContent>
      </Card>

      {/* === Сводка по семьям === */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Сводка по семьям</CardTitle>
          <p className="text-sm text-gray-500">Всего: {totalColonies} семей</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <SummaryRow
              label="Всего семей"
              value={totalColonies}
              total={totalColonies}
              color="bg-gray-400"
              textColor="text-gray-800"
            />
            <SummaryRow
              label="Активных"
              value={activeColonies}
              total={totalColonies}
              color="bg-green-500"
              textColor="text-green-600"
            />
            <SummaryRow
              label="Неактивных"
              value={inactiveColonies}
              total={totalColonies}
              color="bg-gray-500"
              textColor="text-gray-500"
            />
            <SummaryRow
              label="Без матки"
              value={coloniesWithoutQueen}
              total={totalColonies}
              color="bg-red-500"
              textColor="text-red-600"
            />
            <SummaryRow
              label="Слабых"
              value={weakColonies}
              total={totalColonies}
              color="bg-orange-500"
              textColor="text-orange-600"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}