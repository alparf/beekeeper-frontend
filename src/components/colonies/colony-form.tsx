'use client';

import { useState, useEffect } from 'react';
import { Colony, Hive } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { X, Save } from 'lucide-react';

interface ColonyFormProps {
  onSubmit: (data: Omit<Colony, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
  hives: Hive[];
  initialData?: Colony;
}

export function ColonyForm({ onSubmit, onCancel, hives, initialData }: ColonyFormProps) {
  const [breed, setBreed] = useState<Colony['breed']>(initialData?.breed || 'карпатка');
  const [formedAt, setFormedAt] = useState(
    initialData?.formedAt ? new Date(initialData.formedAt).toISOString().split('T')[0] : ''
  );
  const [strength, setStrength] = useState<Colony['strength']>(initialData?.strength || 'средняя');
  const [isActive, setIsActive] = useState(initialData?.isActive ?? true);
  const [hiveId, setHiveId] = useState(initialData?.hiveId || (hives.length > 0 ? hives[0].id : 0));
  const [queenBirthDate, setQueenBirthDate] = useState(
    initialData?.queenBirthDate ? new Date(initialData.queenBirthDate).toISOString().split('T')[0] : ''
  );

  useEffect(() => {
    if (initialData) {
      setBreed(initialData.breed);
      setFormedAt(initialData.formedAt ? new Date(initialData.formedAt).toISOString().split('T')[0] : '');
      setStrength(initialData.strength);
      setIsActive(initialData.isActive);
      setHiveId(initialData.hiveId);
      setQueenBirthDate(initialData.queenBirthDate ? new Date(initialData.queenBirthDate).toISOString().split('T')[0] : '');
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      breed,
      formedAt: formedAt ? new Date(formedAt) : null,
      strength,
      isActive,
      hiveId,
      queenBirthDate: queenBirthDate ? new Date(queenBirthDate) : null,
    };
    onSubmit(data);
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>{initialData ? 'Редактировать семью' : 'Новая пчелосемья'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="hiveId">Улей *</Label>
              <select
                id="hiveId"
                value={hiveId}
                onChange={(e) => setHiveId(parseInt(e.target.value))}
                className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
                required
              >
                {hives.map((hive) => (
                  <option key={hive.id} value={hive.id}>
                    {hive.number} (Пасека: {hive.apiary?.name || '—'})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="breed">Порода</Label>
              <select
                id="breed"
                value={breed}
                onChange={(e) => setBreed(e.target.value as Colony['breed'])}
                className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
              >
                <option value="карпатка">Карпатка</option>
                <option value="среднерусская">Среднерусская</option>
                <option value="итальянская">Итальянская</option>
                <option value="бакфаст">Бакфаст</option>
                <option value="другая">Другая</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="strength">Сила семьи</Label>
              <select
                id="strength"
                value={strength}
                onChange={(e) => setStrength(e.target.value as Colony['strength'])}
                className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
              >
                <option value="сильная">Сильная</option>
                <option value="средняя">Средняя</option>
                <option value="слабая">Слабая</option>
                <option value="без матки">Без матки</option>
              </select>
            </div>

            <div>
              <Label htmlFor="formedAt">Дата формирования</Label>
              <Input
                id="formedAt"
                type="date"
                value={formedAt}
                onChange={(e) => setFormedAt(e.target.value)}
              />
            </div>
          </div>

          {/* НОВОЕ ПОЛЕ */}
          <div>
            <Label htmlFor="queenBirthDate">Дата рождения матки</Label>
            <Input
              id="queenBirthDate"
              type="date"
              value={queenBirthDate}
              onChange={(e) => setQueenBirthDate(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="isActive"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="rounded border-gray-300"
            />
            <Label htmlFor="isActive" className="text-sm">Активна</Label>
          </div>

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={onCancel} className="gap-1">
              <X className="h-4 w-4" /> Отмена
            </Button>
            <Button type="submit" className="gap-1">
              <Save className="h-4 w-4" /> {initialData ? 'Сохранить' : 'Добавить'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}