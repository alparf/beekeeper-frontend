'use client';

import { useState, useEffect } from 'react';
import { Inspection, Hive } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { X, Save, Image } from 'lucide-react';

interface InspectionFormProps {
  onSubmit: (data: Omit<Inspection, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
  hives: Hive[];
  initialData?: Inspection;
}

type BehaviorType = 'спокойное' | 'агрессивное' | 'тревожное';

export function InspectionForm({ onSubmit, onCancel, hives, initialData }: InspectionFormProps) {
  const [date, setDate] = useState(
    initialData?.date ? new Date(initialData.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
  );
  const [hiveId, setHiveId] = useState(initialData?.hiveId || (hives.length > 0 ? hives[0].id : 0));
  const [queenPresent, setQueenPresent] = useState(initialData?.queenPresent ?? false);
  const [broodPresent, setBroodPresent] = useState(initialData?.broodPresent ?? false);
  const [honey, setHoney] = useState(initialData?.honey ?? false);
  const [pollen, setPollen] = useState(initialData?.pollen ?? false);
  const [behavior, setBehavior] = useState<string>(initialData?.behavior || '');
  const [pests, setPests] = useState(initialData?.pests || '');
  const [diseases, setDiseases] = useState(initialData?.diseases || '');
  const [notes, setNotes] = useState(initialData?.notes || '');
  const [photoUrl, setPhotoUrl] = useState(initialData?.photoUrl || '');

  useEffect(() => {
    if (initialData) {
      setDate(new Date(initialData.date).toISOString().split('T')[0]);
      setHiveId(initialData.hiveId);
      setQueenPresent(initialData.queenPresent ?? false);
      setBroodPresent(initialData.broodPresent ?? false);
      setHoney(initialData.honey ?? false);
      setPollen(initialData.pollen ?? false);
      setBehavior(initialData.behavior || '');
      setPests(initialData.pests || '');
      setDiseases(initialData.diseases || '');
      setNotes(initialData.notes || '');
      setPhotoUrl(initialData.photoUrl || '');
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      date: new Date(date),
      hiveId,
      // Boolean-поля передаём как есть: false = «достоверно отсутствует»,
      // иначе InspectionStatusIcons не сможет показать «отсутствует».
      queenPresent,
      broodPresent,
      honey,
      pollen,
      behavior: (behavior as BehaviorType) || null,
      pests: pests || null,
      diseases: diseases || null,
      notes: notes || null,
      photoUrl: photoUrl || null,
    };
    onSubmit(data);
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>{initialData ? 'Редактировать осмотр' : 'Новый осмотр'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date">Дата осмотра *</Label>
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

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="queenPresent"
                checked={queenPresent}
                onChange={(e) => setQueenPresent(e.target.checked)}
                className="rounded border-gray-300"
              />
              <Label htmlFor="queenPresent" className="text-sm">Матка есть</Label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="broodPresent"
                checked={broodPresent}
                onChange={(e) => setBroodPresent(e.target.checked)}
                className="rounded border-gray-300"
              />
              <Label htmlFor="broodPresent" className="text-sm">Расплод есть</Label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="honey"
                checked={honey}
                onChange={(e) => setHoney(e.target.checked)}
                className="rounded border-gray-300"
              />
              <Label htmlFor="honey" className="text-sm">Мёд есть</Label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="pollen"
                checked={pollen}
                onChange={(e) => setPollen(e.target.checked)}
                className="rounded border-gray-300"
              />
              <Label htmlFor="pollen" className="text-sm">Перга есть</Label>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="behavior">Поведение</Label>
              <select
                id="behavior"
                value={behavior}
                onChange={(e) => setBehavior(e.target.value)}
                className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
              >
                <option value="">Не указано</option>
                <option value="спокойное">Спокойное</option>
                <option value="агрессивное">Агрессивное</option>
                <option value="тревожное">Тревожное</option>
              </select>
            </div>

            <div>
              <Label htmlFor="photoUrl">Фото (URL)</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="photoUrl"
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  placeholder="https://example.com/photo.jpg"
                  className="flex-1"
                />
                <Image className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="pests">Вредители</Label>
            <Input
              id="pests"
              value={pests}
              onChange={(e) => setPests(e.target.value)}
              placeholder="Клещ, восковая моль..."
            />
          </div>

          <div>
            <Label htmlFor="diseases">Болезни</Label>
            <Input
              id="diseases"
              value={diseases}
              onChange={(e) => setDiseases(e.target.value)}
              placeholder="Гнилец, нозематоз..."
            />
          </div>

          <div>
            <Label htmlFor="notes">Примечания</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Дополнительные наблюдения..."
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