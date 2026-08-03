'use client';

import { useState, useEffect } from 'react';
import { Apiary } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { X, Save } from 'lucide-react';

interface ApiaryFormProps {
  onSubmit: (data: Omit<Apiary, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
  initialData?: Apiary; // добавляем опциональное свойство
}

export function ApiaryForm({ onSubmit, onCancel, initialData }: ApiaryFormProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [location, setLocation] = useState(initialData?.location || '');
  const [isActive, setIsActive] = useState(initialData?.isActive ?? true);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setLocation(initialData.location || '');
      setIsActive(initialData.isActive);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, location: location || undefined, isActive });
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>{initialData ? 'Редактировать пасеку' : 'Новая пасека'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Название *</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Название пасеки"
              required
            />
          </div>
          <div>
            <Label htmlFor="location">Местоположение</Label>
            <Input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Область, район, населённый пункт"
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