'use client';

import { useMemo, useState } from 'react';
import { useBeeData } from '@/hooks/useBeeData';
import { Skeleton } from '@/components/ui/skeleton';
import { YearSelect } from './year-select';
import { DashboardStatsCards } from './dashboard-stats-cards';
import { DashboardWarnings } from './dashboard-warnings';
import { DashboardCharts } from './dashboard-charts';
import { DashboardSummaryTable } from './dashboard-summary-table';

export function DashboardSection() {
  const {
    apiaries,
    hives,
    colonies,
    inspections,
    harvests,
    treatments,
    sales,
    loading,
  } = useBeeData();
  const [selectedYear, setSelectedYear] = useState<string>(String(new Date().getFullYear()));

  const stats = useMemo(() => {
    const filteredHarvests = selectedYear
      ? harvests.filter(h => new Date(h.date).getFullYear() === parseInt(selectedYear))
      : harvests;

    const filteredSales = selectedYear
      ? sales.filter(s => new Date(s.date).getFullYear() === parseInt(selectedYear))
      : sales;

    const totalApiaries = apiaries.length;
    const totalHives = hives.length;
    const totalColonies = colonies.length;
    const activeColonies = colonies.filter(c => c.isActive).length;
    const inactiveColonies = totalColonies - activeColonies;
    const coloniesWithoutQueen = colonies.filter(c => c.strength === 'без матки').length;
    const weakColonies = colonies.filter(c => c.strength === 'слабая').length;

    const strengthCount = colonies.reduce((acc, c) => {
      acc[c.strength] = (acc[c.strength] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    const strengthData = Object.entries(strengthCount).map(([name, value]) => ({ name, value }));

    const breedCount = colonies.reduce((acc, c) => {
      acc[c.breed] = (acc[c.breed] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    const breedData = Object.entries(breedCount).map(([name, value]) => ({ name, value }));

    const totalInspections = inspections.length;
    const inspectionsLast30Days = inspections.filter(i => {
      const diff = (new Date().getTime() - new Date(i.date).getTime()) / (1000 * 60 * 60 * 24);
      return diff <= 30;
    }).length;

    const totalHarvest = filteredHarvests.reduce((sum, h) => sum + h.amount, 0);
    const harvestByType = filteredHarvests.reduce((acc, h) => {
      acc[h.type] = (acc[h.type] || 0) + h.amount;
      return acc;
    }, {} as Record<string, number>);
    const harvestData = Object.entries(harvestByType).map(([type, amount]) => ({ type, amount }));

    // === Продажи за сезон ===
    const totalSold = filteredSales.reduce((sum, s) => sum + s.amountKg, 0);
    const totalRevenue = filteredSales.reduce((sum, s) => sum + s.amountKg * s.pricePerKg, 0);
    const remainingHoney = totalHarvest - totalSold;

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
      totalSold,
      totalRevenue,
      remainingHoney,
      warnings,
      selectedYearLabel: selectedYear || 'все сезоны',
    };
  }, [apiaries, hives, colonies, inspections, harvests, sales, selectedYear]);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
        <Skeleton className="h-64" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Статистика</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Сезон:</span>
          <YearSelect value={selectedYear} onChange={setSelectedYear} />
        </div>
      </div>

      <DashboardStatsCards
        totalApiaries={stats.totalApiaries}
        totalHives={stats.totalHives}
        totalColonies={stats.totalColonies}
        activeColonies={stats.activeColonies}
        inactiveColonies={stats.inactiveColonies}
        totalInspections={stats.totalInspections}
        inspectionsLast30Days={stats.inspectionsLast30Days}
        totalHarvest={stats.totalHarvest}
        selectedYearLabel={stats.selectedYearLabel}
        totalSold={stats.totalSold}
        totalRevenue={stats.totalRevenue}
        remainingHoney={stats.remainingHoney}
      />

      <DashboardWarnings warnings={stats.warnings} />

      <DashboardCharts
        harvestData={stats.harvestData}
        strengthData={stats.strengthData}
        breedData={stats.breedData}
        totalColonies={stats.totalColonies}
        selectedYearLabel={stats.selectedYearLabel}
        activeColonies={stats.activeColonies}
        inactiveColonies={stats.inactiveColonies}
        coloniesWithoutQueen={stats.coloniesWithoutQueen}
        weakColonies={stats.weakColonies}
      />

      <DashboardSummaryTable
        apiaries={apiaries}
        hives={hives}
        colonies={colonies}
        inspections={inspections}
        harvests={harvests}
        treatments={treatments}
        selectedYear={selectedYear}
      />
    </div>
  );
}