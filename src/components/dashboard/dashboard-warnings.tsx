'use client';

import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';

interface DashboardWarningsProps {
  warnings: string[];
}

export function DashboardWarnings({ warnings }: DashboardWarningsProps) {
  if (warnings.length === 0) return null;

  return (
    <Card className="border-yellow-300 bg-yellow-50">
      <CardContent className="p-4">
        <div className="flex items-start gap-2">
          <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
          <div>
            <div className="font-medium text-yellow-800">Внимание</div>
            <ul className="list-disc list-inside text-sm text-yellow-700">
              {warnings.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}