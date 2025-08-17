export type UserRole = 'admin' | 'user' | 'collector';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  locality: string;
  role: UserRole;
  subscribed: boolean;
  points: number;
  createdAt: string;
}

export interface CollectorCompany {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceAreas: string[];
  wasteTypes: WasteType[];
}

export type WasteType = 'organicos' | 'inorganicos' | 'peligrosos';
export type OrganicSubtype = 'fraccion_organica' | 'fraccion_vegetal' | 'residuos_poda';

export interface WasteCollection {
  id: string;
  userId: string;
  collectorId?: string;
  wasteType: WasteType;
  organicSubtype?: OrganicSubtype;
  weight?: number;
  scheduledDate: string;
  collectedDate?: string;
  status: 'programada' | 'en_ruta' | 'completada' | 'cancelada';
  routeNumber?: number;
  points?: number;
  properSeparation: boolean;
  notes?: string;
}

export interface PointsFormula {
  organicos: number;
  inorganicos: number;
  peligrosos: number;
  bonusProperSeparation: number;
}

export interface Reward {
  id: string;
  title: string;
  description: string;
  pointsCost: number;
  store: string;
  discountPercentage: number;
  category: string;
}

export interface Report {
  id: string;
  type: 'user' | 'general' | 'collector';
  generatedBy: string;
  filters: any;
  data: any;
  createdAt: string;
}