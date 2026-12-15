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
  year?: number | null;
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
  formedAt?: Date | null;
  strength: 'сильная' | 'средняя' | 'слабая' | 'без матки';
  isActive: boolean;
  queenBirthDate?: Date | string | null;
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
  queenPresent?: boolean | null;
  broodPresent?: boolean | null;
  honey?: boolean | null;
  pollen?: boolean | null;
  behavior?: string | null;
  pests?: string | null;
  diseases?: string | null;
  notes?: string | null;
  photoUrl?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Harvest {
  id: number;
  date: Date;
  hiveId: number;
  hive?: Hive;
  amount: number;
  type: 'майский' | 'летний' | 'поздний';
  quality?: string | null;
  notes?: string | null;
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
  dosage?: string | null;
  effective: boolean;
  notes?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Sale {
  id: number;
  date: Date | string;
  honeyType: 'майский' | 'летний' | 'поздний';
  amountKg: number;
  pricePerKg: number;
  buyer?: string | null;
  notes?: string | null;
  createdAt: Date;
  updatedAt: Date;
}