// types/index.ts
export interface Apiary {
  id: number;
  name: string;
  location?: string;
  isActive: boolean;
  hives?: Hive[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Hive {
  id: number;
  number: string;
  type: 'дадан' | 'рута' | 'горизонтальный' | 'другое';
  year?: number;
  material: 'дерево' | 'пластик' | 'пенополистирол' | 'другое';
  status: 'активный' | 'резервный' | 'списанный';
  frames: number;
  apiaryId: number;
  apiary?: Apiary;
  colony?: Colony | null;
  inspections?: Inspection[];
  harvests?: Harvest[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Colony {
  id: number;
  breed: 'карпатка' | 'среднерусская' | 'итальянская' | 'бакфаст' | 'другая';
  formedAt?: Date;
  strength: 'сильная' | 'средняя' | 'слабая' | 'без матки';
  isActive: boolean;
  hiveId: number;
  hive?: Hive;
  treatments?: Treatment[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Inspection {
  id: number;
  date: Date;
  hiveId: number;
  hive?: Hive;
  queenPresent?: boolean;
  broodPresent?: boolean;
  honey?: boolean;
  pollen?: boolean;
  behavior?: 'спокойное' | 'агрессивное' | 'тревожное';
  pests?: string;
  diseases?: string;
  notes?: string;
  photoUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Harvest {
  id: number;
  date: Date;
  hiveId: number;
  hive?: Hive;
  amount: number;
  type: 'цветочный' | 'липовый' | 'гречишный' | 'подсолнечниковый' | 'разнотравье' | 'другой';
  quality?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Treatment {
  id: number;
  date: Date;
  colonyId: number;
  colony?: Colony;
  type: 'клещ' | 'нозематоз' | 'гнилец' | 'профилактика' | 'другое';
  product: string;
  dosage?: string;
  effective: boolean;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}