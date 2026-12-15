'use client';

import { useState, useEffect } from 'react';
import { Sale } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { X, Save } from 'lucide-react';

interface SaleFormProps {
  onSubmit: (data: Omit<Sale, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
  initialData?: Sale;
}

export function SaleForm({ onSubmit, onCancel, initialData }: SaleFormProps) {
  const [date, setDate] = useState(
    initialData?.date ? new Date(initialData.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
  );
  const [honeyType, setHoneyType] = useState<Sale['honeyType']>(initialData?.honeyType || 'майский');
  const [amountKg, setAmountKg] = useState(initialData?.amountKg?.toString() || '');
  const [pricePerKg, setPricePerKg] = useState(initialData?.pricePerKg?.toString() || '');
  const [buyer, setBuyer] = useState(initialData?.buyer || '');
  const [notes, setNotes] = useState(initialData?.notes || '');

  useEffect(() => {
    if (initialData) {
      setDate(new Date(initialData.date).toISOString().split('T')[0]);
      setHoneyType(initialData.honeyType);
      setAmountKg(initialData.amountKg?.toString() || '');
      setPricePerKg(initialData.pricePerKg?.toString() || '');
      setBuyer(initialData.buyer || '');
      setNotes(initialData.notes || '');
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      date: new Date(date),
      honeyType,
      amountKg: parseFloat(amountKg) || 0,
      pricePerKg: parseFloat(pricePerKg) || 0,
      buyer: buyer || null,
      notes: notes || null,
    };
    onSubmit(data);
  };

  const total = (parseFloat(amountKg) || 0) * (parseFloat(pricePerKg) || 0);

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>{initialData ? 'Редактировать продажу' : 'Новая продажа'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date">Дата продажи *</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="honeyType">Тип мёда *</Label>
              <select
                id="honeyType"
                value={honeyType}
                onChange={(e) => setHoneyType(e.target.value as Sale['honeyType'])}
                className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
                required
              >
                <option value="майский">Майский (весенний)</option>
                <option value="летний">Летний</option>
                <option value="поздний">Поздний (осенний)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="amountKg">Количество (кг) *</Label>
              <Input
                id="amountKg"
                type="number"
                step="0.1"
                value={amountKg}
                onChange={(e) => setAmountKg(e.target.value)}
                placeholder="0.0"
                required
              />
            </div>

            <div>
              <Label htmlFor="pricePerKg">Цена за кг (₽) *</Label>
              <Input
                id="pricePerKg"
                type="number"
                step="0.01"
                value={pricePerKg}
                onChange={(e) => setPricePerKg(e.target.value)}
                placeholder="0.00"
                required
              />
            </div>
          </div>

          {total > 0 && (
            <div className="text-sm bg-amber-50 border border-amber-200 rounded-md p-3">
              <span className="text-gray-600">Сумма продажи: </span>
              <span className="font-bold text-amber-800">{total.toFixed(2)} ₽</span>
            </div>
          )}

          <div>
            <Label htmlFor="buyer">Покупатель</Label>
            <Input
              id="buyer"
              value={buyer}
              onChange={(e) => setBuyer(e.target.value)}
              placeholder="ФИО / компания / «розница»"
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