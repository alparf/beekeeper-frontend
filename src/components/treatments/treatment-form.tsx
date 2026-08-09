'use client';

import { useState, useEffect } from 'react';
import { Treatment, Colony, Hive } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { X, Save } from 'lucide-react';

interface TreatmentFormProps {
  onSubmit: (data: Omit<Treatment, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
  colonies: Colony[];
  hives: Hive[];
  initialData?: Treatment;
}

export function TreatmentForm({ onSubmit, onCancel, colonies, hives, initialData }: TreatmentFormProps) {
  const [date, setDate] = useState(
    initialData?.date ? new Date(initialData.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
  );
  const [colonyId, setColonyId] = useState(initialData?.colonyId || (colonies.length > 0 ? colonies[0].id : 0));
  const [type, setType] = useState<Treatment['type']>(initialData?.type || 'клещ');
  const [product, setProduct] = useState(initialData?.product || '');
  const [dosage, setDosage] = useState(initialData?.dosage || '');
  const [completed, setCompleted] = useState(initialData?.effective ?? true); // true = выполнена
  const [notes, setNotes] = useState(initialData?.notes || '');

  useEffect(() => {
    if (initialData) {
      setDate(new Date(initialData.date).toISOString().split('T')[0]);
      setColonyId(initialData.colonyId);
      setType(initialData.type);
      setProduct(initialData.product);
      setDosage(initialData.dosage || '');
      setCompleted(initialData.effective ?? true);
      setNotes(initialData.notes || '');
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      date: new Date(date),
      colonyId,
      type,
      product,
      dosage: dosage || null,
      effective: completed, // сохраняем как effective
      notes: notes || null,
    };
    onSubmit(data);
  };

  const selectedColony = colonies.find(c => c.id === colonyId);
  const selectedHive = selectedColony ? hives.find(h => h.id === selectedColony.hiveId) : null;

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>{initialData ? 'Редактировать обработку' : 'Новая обработка'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date">Дата обработки *</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="colonyId">Семья *</Label>
              <select
                id="colonyId"
                value={colonyId}
                onChange={(e) => setColonyId(parseInt(e.target.value))}
                className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
                required
              >
                {colonies.map((colony) => {
                  const hive = hives.find(h => h.id === colony.hiveId);
                  return (
                    <option key={colony.id} value={colony.id}>
                      Улей {hive?.number || '—'} (порода: {colony.breed})
                    </option>
                  );
                })}
              </select>
              {selectedHive && (
                <p className="text-xs text-gray-500 mt-1">Улей: {selectedHive.number}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="type">Тип обработки</Label>
              <select
                id="type"
                value={type}
                onChange={(e) => setType(e.target.value as Treatment['type'])}
                className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
              >
                <option value="клещ">От клеща</option>
                <option value="нозематоз">От нозематоза</option>
                <option value="гнилец">От гнильца</option>
                <option value="профилактика">Профилактика</option>
                <option value="другое">Другое</option>
              </select>
            </div>

            <div>
              <Label htmlFor="product">Препарат *</Label>
              <Input
                id="product"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                placeholder="Название препарата"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="dosage">Дозировка</Label>
              <Input
                id="dosage"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                placeholder="Например: 2 мл на 10 л воды"
              />
            </div>

            <div className="flex items-center gap-2 pt-6">
              <input
                type="checkbox"
                id="completed"
                checked={completed}
                onChange={(e) => setCompleted(e.target.checked)}
                className="rounded border-gray-300"
              />
              <Label htmlFor="completed" className="text-sm">Обработка выполнена</Label>
            </div>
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