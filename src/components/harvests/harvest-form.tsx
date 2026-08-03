'use client';

import { useState, useEffect } from 'react';
import { Harvest, Hive } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { X, Save } from 'lucide-react';

interface HarvestFormProps {
  onSubmit: (data: Omit<Harvest, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
  hives: Hive[];
  initialData?: Harvest;
}

export function HarvestForm({ onSubmit, onCancel, hives, initialData }: HarvestFormProps) {
  const [date, setDate] = useState(
    initialData?.date ? new Date(initialData.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
  );
  const [hiveId, setHiveId] = useState(initialData?.hiveId || (hives.length > 0 ? hives[0].id : 0));
  const [amount, setAmount] = useState(initialData?.amount?.toString() || '');
  const [type, setType] = useState<Harvest['type']>(initialData?.type || 'цветочный');
  const [quality, setQuality] = useState(initialData?.quality || '');
  const [notes, setNotes] = useState(initialData?.notes || '');

  useEffect(() => {
    if (initialData) {
      setDate(new Date(initialData.date).toISOString().split('T')[0]);
      setHiveId(initialData.hiveId);
      setAmount(initialData.amount?.toString() || '');
      setType(initialData.type);
      setQuality(initialData.quality || '');
      setNotes(initialData.notes || '');
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      date: new Date(date),
      hiveId,
      amount: parseFloat(amount) || 0,
      type,
      quality: quality || null,
      notes: notes || null,
    };
    onSubmit(data);
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>{initialData ? 'Редактировать запись медосбора' : 'Новая запись медосбора'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date">Дата откачки *</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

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
                    {hive.number}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="amount">Количество (кг) *</Label>
              <Input
                id="amount"
                type="number"
                step="0.1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.0"
                required
              />
            </div>

            <div>
              <Label htmlFor="type">Тип мёда *</Label>
              <select
                id="type"
                value={type}
                onChange={(e) => setType(e.target.value as Harvest['type'])}
                className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
                required
              >
                <option value="цветочный">Цветочный</option>
                <option value="липовый">Липовый</option>
                <option value="гречишный">Гречишный</option>
                <option value="подсолнечниковый">Подсолнечниковый</option>
                <option value="разнотравье">Разнотравье</option>
                <option value="другой">Другой</option>
              </select>
            </div>
          </div>

          <div>
            <Label htmlFor="quality">Качество</Label>
            <Input
              id="quality"
              value={quality}
              onChange={(e) => setQuality(e.target.value)}
              placeholder="Например: влажность 18%, диастаза 15"
            />
          </div>

          <div>
            <Label htmlFor="notes">Примечания</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Дополнительная информация..."
              rows={3}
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