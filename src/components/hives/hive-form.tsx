'use client';

import { useState, useEffect } from 'react';
import { Hive, Apiary } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { X, Save } from 'lucide-react';

interface HiveFormProps {
  onSubmit: (data: Omit<Hive, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
  apiaries: Apiary[];
  initialData?: Hive;
}

export function HiveForm({ onSubmit, onCancel, apiaries, initialData }: HiveFormProps) {
  const [number, setNumber] = useState(initialData?.number || '');
  const [type, setType] = useState<Hive['type']>(initialData?.type || 'дадан');
  const [year, setYear] = useState(initialData?.year?.toString() || '');
  const [material, setMaterial] = useState<Hive['material']>(initialData?.material || 'дерево');
  const [status, setStatus] = useState<Hive['status']>(initialData?.status || 'активный');
  const [frames, setFrames] = useState(initialData?.frames?.toString() || '12');
  const [apiaryId, setApiaryId] = useState(initialData?.apiaryId || (apiaries.length > 0 ? apiaries[0].id : 0));

  useEffect(() => {
    if (initialData) {
      setNumber(initialData.number);
      setType(initialData.type);
      setYear(initialData.year?.toString() || '');
      setMaterial(initialData.material);
      setStatus(initialData.status);
      setFrames(initialData.frames?.toString() || '12');
      setApiaryId(initialData.apiaryId);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      number,
      type,
      year: year ? parseInt(year) : null,
      material,
      status,
      frames: parseInt(frames) || 12,
      apiaryId,
    };
    onSubmit(data);
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>{initialData ? 'Редактировать улей' : 'Новый улей'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="number">Номер улья *</Label>
              <Input
                id="number"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                placeholder="У-1"
                required
              />
            </div>

            <div>
              <Label htmlFor="apiaryId">Пасека *</Label>
              <select
                id="apiaryId"
                value={apiaryId}
                onChange={(e) => setApiaryId(parseInt(e.target.value))}
                className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
                required
              >
                {apiaries.map((apiary) => (
                  <option key={apiary.id} value={apiary.id}>
                    {apiary.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="type">Тип улья</Label>
              <select
                id="type"
                value={type}
                onChange={(e) => setType(e.target.value as Hive['type'])}
                className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
              >
                <option value="дадан">Дадан</option>
                <option value="рута">Рута</option>
                <option value="горизонтальный">Горизонтальный</option>
                <option value="другое">Другое</option>
              </select>
            </div>

            <div>
              <Label htmlFor="material">Материал</Label>
              <select
                id="material"
                value={material}
                onChange={(e) => setMaterial(e.target.value as Hive['material'])}
                className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
              >
                <option value="дерево">Дерево</option>
                <option value="пластик">Пластик</option>
                <option value="пенополистирол">Пенополистирол</option>
                <option value="другое">Другое</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="status">Статус</Label>
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value as Hive['status'])}
                className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
              >
                <option value="активный">Активный</option>
                <option value="резервный">Резервный</option>
                <option value="списанный">Списанный</option>
              </select>
            </div>

            <div>
              <Label htmlFor="frames">Количество рамок</Label>
              <Input
                id="frames"
                type="number"
                value={frames}
                onChange={(e) => setFrames(e.target.value)}
                placeholder="12"
                min={1}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="year">Год установки</Label>
            <Input
              id="year"
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="2023"
              min={1900}
              max={new Date().getFullYear()}
            />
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