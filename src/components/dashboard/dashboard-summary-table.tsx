'use client';

import { useMemo, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Apiary, Hive, Colony, Inspection, Harvest, Treatment,
} from '@/types';
import {
  AlertTriangle, CheckCircle, Clock, Crown, Egg, Droplet, Sprout,
  Syringe, XCircle, Search,
} from 'lucide-react';

interface DashboardSummaryTableProps {
  apiaries: Apiary[];
  hives: Hive[];
  colonies: Colony[];
  inspections: Inspection[];
  harvests: Harvest[];
  treatments: Treatment[];
  selectedYear: string;
}

interface RowData {
  hiveId: number;
  hiveNumber: string;
  apiaryName: string;
  colony?: Colony;
  lastInspection?: Inspection;
  lastTreatment?: Treatment;
  harvestAmount: number;
  problems: string[];
  hasCritical: boolean;
  daysSinceInspection?: number;
}

const strengthColors: Record<string, string> = {
  'сильная': 'text-green-600 bg-green-50',
  'средняя': 'text-yellow-700 bg-yellow-50',
  'слабая': 'text-orange-600 bg-orange-50',
  'без матки': 'text-red-600 bg-red-50',
};

const treatmentStatus = (t: Treatment) =>
  t.effective ? { icon: <CheckCircle className="h-3.5 w-3.5" />, color: 'text-green-600', label: 'Выполнена' }
              : { icon: <Clock className="h-3.5 w-3.5" />, color: 'text-yellow-600', label: 'Ожидается' };

const formatDate = (d: Date | string) =>
  new Date(d).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });

const monthsOld = (birthDate: Date | string) => {
  const b = new Date(birthDate);
  const n = new Date();
  return Math.max(0,
    (n.getFullYear() - b.getFullYear()) * 12
    + (n.getMonth() - b.getMonth())
    - (n.getDate() < b.getDate() ? 1 : 0)
  );
};

export function DashboardSummaryTable({
  apiaries,
  hives,
  colonies,
  inspections,
  harvests,
  treatments,
  selectedYear,
}: DashboardSummaryTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyProblems, setOnlyProblems] = useState(false);
  const [problemsFirst, setProblemsFirst] = useState(true);

  const rows = useMemo<RowData[]>(() => {
    const now = Date.now();
    const yearNum = selectedYear ? parseInt(selectedYear) : null;

    const apiaryMap = new Map(apiaries.map(a => [a.id, a]));

    const colonyByHive = new Map<number, Colony>();
    const hiveIdByColony = new Map<number, number>();
    colonies.forEach(c => {
      colonyByHive.set(c.hiveId, c);
      hiveIdByColony.set(c.id, c.hiveId);
    });

    const lastInspectionByHive = new Map<number, Inspection>();
    inspections.forEach(i => {
      const prev = lastInspectionByHive.get(i.hiveId);
      if (!prev || new Date(i.date).getTime() > new Date(prev.date).getTime()) {
        lastInspectionByHive.set(i.hiveId, i);
      }
    });

    const lastTreatmentByHive = new Map<number, Treatment>();
    treatments.forEach(t => {
      const hiveId = hiveIdByColony.get(t.colonyId);
      if (hiveId === undefined) return;
      const prev = lastTreatmentByHive.get(hiveId);
      if (!prev || new Date(t.date).getTime() > new Date(prev.date).getTime()) {
        lastTreatmentByHive.set(hiveId, t);
      }
    });

    const harvestByHive = new Map<number, number>();
    harvests.forEach(h => {
      if (yearNum !== null && new Date(h.date).getFullYear() !== yearNum) return;
      harvestByHive.set(h.hiveId, (harvestByHive.get(h.hiveId) || 0) + h.amount);
    });

    return hives
      .filter(h => h.status === 'активный')
      .map(hive => {
        const colony = colonyByHive.get(hive.id);
        const lastInspection = lastInspectionByHive.get(hive.id);
        const lastTreatment = lastTreatmentByHive.get(hive.id);
        const harvestAmount = harvestByHive.get(hive.id) || 0;

        const problems: string[] = [];
        let hasCritical = false;
        let daysSinceInspection: number | undefined;

        if (lastInspection) {
          daysSinceInspection = Math.floor(
            (now - new Date(lastInspection.date).getTime()) / 86_400_000
          );
          if (daysSinceInspection > 30) {
            problems.push(`${daysSinceInspection} дн. без осмотра`);
          }
          if (lastInspection.pests) {
            problems.push(`Вредители: ${lastInspection.pests}`);
            hasCritical = true;
          }
          if (lastInspection.diseases) {
            problems.push(`Болезни: ${lastInspection.diseases}`);
            hasCritical = true;
          }
          if (lastInspection.queenPresent === false) {
            problems.push('Нет матки');
            hasCritical = true;
          }
        } else {
          problems.push('Нет осмотров');
        }

        if (colony?.strength === 'слабая') problems.push('Слабая семья');
        if (colony?.strength === 'без матки') {
          problems.push('Семья без матки');
          hasCritical = true;
        }
        if (lastTreatment?.effective === false) problems.push('Обработка не выполнена');

        return {
          hiveId: hive.id,
          hiveNumber: hive.number,
          apiaryName: apiaryMap.get(hive.apiaryId)?.name || '—',
          colony,
          lastInspection,
          lastTreatment,
          harvestAmount,
          problems,
          hasCritical,
          daysSinceInspection,
        };
      });
  }, [apiaries, hives, colonies, inspections, harvests, treatments, selectedYear]);

  const filtered = useMemo(() => {
    const result = rows.filter(r => {
      const q = searchQuery.toLowerCase();
      const matchSearch =
        r.hiveNumber.toLowerCase().includes(q) ||
        r.apiaryName.toLowerCase().includes(q);
      const matchProblems = !onlyProblems || r.problems.length > 0;
      return matchSearch && matchProblems;
    });

    result.sort((a, b) => {
      if (problemsFirst) {
        const aRank = a.problems.length > 0 ? 0 : 1;
        const bRank = b.problems.length > 0 ? 0 : 1;
        if (aRank !== bRank) return aRank - bRank;
      }
      if (a.apiaryName !== b.apiaryName) return a.apiaryName.localeCompare(b.apiaryName);
      return a.hiveNumber.localeCompare(b.hiveNumber, undefined, { numeric: true });
    });

    return result;
  }, [rows, searchQuery, onlyProblems, problemsFirst]);

  const problemCount = rows.filter(r => r.problems.length > 0).length;

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle className="text-lg">Сводка по ульям</CardTitle>
            <p className="text-sm text-gray-500">
              Всего активных: {rows.length} · проблемных: {problemCount}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <input
                id="onlyProblems"
                type="checkbox"
                checked={onlyProblems}
                onChange={(e) => setOnlyProblems(e.target.checked)}
                className="rounded border-gray-300"
              />
              <Label htmlFor="onlyProblems">Только проблемные</Label>
            </div>
            <div className="flex items-center gap-2">
              <input
                id="problemsFirst"
                type="checkbox"
                checked={problemsFirst}
                onChange={(e) => setProblemsFirst(e.target.checked)}
                className="rounded border-gray-300"
              />
              <Label htmlFor="problemsFirst">Сначала проблемные</Label>
            </div>
          </div>
        </div>
        <div className="mt-3 relative max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Поиск по улью или пасеке..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8"
          />
        </div>
      </CardHeader>
      <CardContent>
        {filtered.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            Нет ульев под выбранные фильтры
          </div>
        ) : (
          <div className="overflow-x-auto -mx-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-gray-500">
                  <th className="px-2 py-2 font-medium">Пасека / Улей</th>
                  <th className="px-2 py-2 font-medium">Семья</th>
                  <th className="px-2 py-2 font-medium">Последний осмотр</th>
                  <th className="px-2 py-2 font-medium">Последняя обработка</th>
                  <th className="px-2 py-2 font-medium text-right">Мёд</th>
                  <th className="px-2 py-2 font-medium">Проблемы</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(row => {
                  const rowClass = row.hasCritical
                    ? 'bg-red-50'
                    : row.problems.length > 0
                      ? 'bg-yellow-50'
                      : '';
                  return (
                    <tr key={row.hiveId} className={`border-b last:border-0 ${rowClass}`}>
                      <td className="px-2 py-2 whitespace-nowrap">
                        <div className="font-semibold">{row.hiveNumber}</div>
                        <div className="text-xs text-gray-500">{row.apiaryName}</div>
                      </td>

                      <td className="px-2 py-2 whitespace-nowrap">
                        {row.colony ? (
                          <div className="flex flex-col gap-0.5">
                            <span className="text-xs text-gray-600">{row.colony.breed}</span>
                            <span className={`inline-flex w-fit items-center rounded px-1.5 py-0.5 text-xs ${strengthColors[row.colony.strength] || 'text-gray-500 bg-gray-50'}`}>
                              {row.colony.strength}
                            </span>
                            {row.colony.queenBirthDate && (
                              <span className="text-xs text-gray-400 inline-flex items-center gap-1">
                                <Crown className="h-3 w-3 text-amber-600" />
                                {monthsOld(row.colony.queenBirthDate)} мес.
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">—</span>
                        )}
                      </td>

                      <td className="px-2 py-2 whitespace-nowrap">
                        {row.lastInspection ? (
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5">
                              <span>{formatDate(row.lastInspection.date)}</span>
                              {row.daysSinceInspection !== undefined && (
                                <span className={`text-xs ${row.daysSinceInspection > 30 ? 'text-yellow-700' : 'text-gray-400'}`}>
                                  ({row.daysSinceInspection} дн.)
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs">
                              <Crown className={`h-3.5 w-3.5 ${row.lastInspection.queenPresent ? 'text-amber-600' : 'text-gray-300'}`} />
                              <Egg className={`h-3.5 w-3.5 ${row.lastInspection.broodPresent ? 'text-orange-500' : 'text-gray-300'}`} />
                              <Droplet className={`h-3.5 w-3.5 ${row.lastInspection.honey ? 'text-yellow-600' : 'text-gray-300'}`} />
                              <Sprout className={`h-3.5 w-3.5 ${row.lastInspection.pollen ? 'text-green-600' : 'text-gray-300'}`} />
                            </div>
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">нет</span>
                        )}
                      </td>

                      <td className="px-2 py-2 whitespace-nowrap">
                        {row.lastTreatment ? (() => {
                          const st = treatmentStatus(row.lastTreatment);
                          return (
                            <div className="space-y-1">
                              <div className="flex items-center gap-1.5">
                                <span>{formatDate(row.lastTreatment.date)}</span>
                                <span className={`inline-flex items-center gap-0.5 text-xs ${st.color}`}>
                                  {st.icon}{st.label}
                                </span>
                              </div>
                              <div className="text-xs text-gray-500 inline-flex items-center gap-1">
                                <Syringe className="h-3 w-3" />
                                {row.lastTreatment.product}
                              </div>
                            </div>
                          );
                        })() : (
                          <span className="text-xs text-gray-400">нет</span>
                        )}
                      </td>

                      <td className="px-2 py-2 whitespace-nowrap text-right font-medium">
                        {row.harvestAmount > 0 ? `${row.harvestAmount.toFixed(1)} кг` : <span className="text-gray-400">—</span>}
                      </td>

                      <td className="px-2 py-2">
                        {row.problems.length === 0 ? (
                          <span className="inline-flex items-center gap-1 text-xs text-green-600">
                            <CheckCircle className="h-3.5 w-3.5" /> ОК
                          </span>
                        ) : (
                          <div className="flex flex-wrap gap-1">
                            {row.problems.map((p, i) => {
                              const isCrit = /Вредители|Болезни|Нет матки|Без матки/.test(p);
                              return (
                                <span
                                  key={i}
                                  className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs ${isCrit ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-800'}`}
                                >
                                  {isCrit ? <AlertTriangle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                                  {p}
                                </span>
                              );
                            })}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}