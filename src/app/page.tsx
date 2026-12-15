'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { MapPin, LayoutDashboard, DollarSign } from 'lucide-react';
import { ApiariesSection } from '@/components/sections/apiaries-section';
import { HivesSection } from '@/components/sections/hives-section';
import { ColoniesSection } from '@/components/sections/colonies-section';
import { InspectionsSection } from '@/components/sections/inspections-section';
import { HarvestsSection } from '@/components/sections/harvests-section';
import { TreatmentsSection } from '@/components/sections/treatments-section';
import { SalesSection } from '@/components/sections/sales-section';
import { DashboardSection } from '@/components/dashboard/dashboard-section';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="space-y-6">
      {/* Логотип и заголовок */}
      <div className="flex items-center gap-3">
        <Image
          src="/logo.avif"
          alt="BeeKeeper"
          width={48}
          height={48}
          className="h-12 w-auto"
          priority
        />
        <h1 className="text-3xl font-bold">BeeKeeper</h1>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="flex flex-wrap gap-2 bg-transparent">
          <TabsTrigger value="dashboard" className="gap-2">
            <LayoutDashboard className="h-4 w-4" /> Статистика
          </TabsTrigger>
          <TabsTrigger value="apiaries" className="gap-2">
            <MapPin className="h-4 w-4" /> Пасеки
          </TabsTrigger>
          <TabsTrigger value="hives" className="gap-2">
            <Image
              src="/hive.svg"
              alt="Ульи"
              width={16}
              height={16}
              className="h-4 w-4"
              style={{
                filter: 'brightness(0) saturate(100%) invert(40%) sepia(0%) saturate(0%) brightness(90%) contrast(90%)'
              }}
            />
            Ульи
          </TabsTrigger>
          <TabsTrigger value="colonies" className="gap-2">
            <Image
              src="/bee.svg"
              alt="Семьи"
              width={16}
              height={16}
              className="h-4 w-4"
              style={{
                filter: 'brightness(0) saturate(100%) invert(40%) sepia(0%) saturate(0%) brightness(90%) contrast(90%)'
              }}
            />
            Семьи
          </TabsTrigger>
          <TabsTrigger value="inspections" className="gap-2">
            <Image
              src="/inspection.svg"
              alt="Осмотры"
              width={16}
              height={16}
              className="h-4 w-4"
              style={{
                filter: 'brightness(0) saturate(100%) invert(40%) sepia(0%) saturate(0%) brightness(90%) contrast(90%)'
              }}
            />
            Осмотры
          </TabsTrigger>
          <TabsTrigger value="harvests" className="gap-2">
            <Image
              src="/honey.svg"
              alt="Медосбор"
              width={16}
              height={16}
              className="h-4 w-4"
              style={{
                filter: 'brightness(0) saturate(100%) invert(40%) sepia(0%) saturate(0%) brightness(90%) contrast(90%)'
              }}
            />
            Медосбор
          </TabsTrigger>
          <TabsTrigger value="treatments" className="gap-2">
            <Image
              src="/tablet.svg"
              alt="Обработки"
              width={16}
              height={16}
              className="h-4 w-4"
              style={{
                filter: 'brightness(0) saturate(100%) invert(40%) sepia(0%) saturate(0%) brightness(90%) contrast(90%)'
              }}
            />
            Обработки
          </TabsTrigger>
          <TabsTrigger value="sales" className="gap-2">
            <DollarSign className="h-4 w-4" /> Продажи
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="dashboard">
          <DashboardSection />
        </TabsContent>
        <TabsContent value="apiaries">
          <ApiariesSection />
        </TabsContent>
        <TabsContent value="hives">
          <HivesSection />
        </TabsContent>
        <TabsContent value="colonies">
          <ColoniesSection />
        </TabsContent>
        <TabsContent value="inspections">
          <InspectionsSection />
        </TabsContent>
        <TabsContent value="harvests">
          <HarvestsSection />
        </TabsContent>
        <TabsContent value="treatments">
          <TreatmentsSection />
        </TabsContent>
        <TabsContent value="sales">
          <SalesSection />
        </TabsContent>
      </Tabs>
    </div>
  );
}