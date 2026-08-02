'use client';

import * as React from 'react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './button';

export interface DatePickerProps {
  value?: Date;
  onChange: (date: Date | undefined) => void;
  className?: string;
}

export function DatePicker({ value, onChange, className }: DatePickerProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [inputValue, setInputValue] = React.useState(
    value ? format(value, 'yyyy-MM-dd') : ''
  );

  React.useEffect(() => {
    if (value) {
      setInputValue(format(value, 'yyyy-MM-dd'));
    }
  }, [value]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val);
    if (val && /^\d{4}-\d{2}-\d{2}$/.test(val)) {
      const date = new Date(val);
      if (!isNaN(date.getTime())) onChange(date);
    } else if (val === '') {
      onChange(undefined);
    }
  };

  return (
    <div className={cn('relative', className)}>
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full justify-start text-left font-normal h-10"
      >
        <CalendarIcon className="mr-2 h-4 w-4" />
        {value ? format(value, 'PPP', { locale: ru }) : <span>Выберите дату</span>}
      </Button>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 z-20 mt-1 p-3 bg-white border border-gray-200 rounded-md shadow-lg">
            <input
              type="date"
              value={inputValue}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 rounded-md"
              autoFocus
            />
          </div>
        </>
      )}
    </div>
  );
}