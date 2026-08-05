export interface GolfSet {
  id: string;
  name: string;
  brand: string;
  price: number;
  formattedPrice: string;
  description: string;
  includes: string[];
  image: string;
  badge?: string;
}

export interface CoachingPackage {
  id: string;
  name: string;
  pax: number;
  sessions: number;
  bonusSessions: number;
  totalSessions: number;
  price: number;
  formattedPrice: string;
  badge?: string;
  recommendedFor: string;
}

export interface VoucherDeal {
  id: string;
  price: number;
  formattedPrice: string;
  hours: number;
  validity: string;
  tagline: string;
}

export interface PasabuyCategory {
  id: string;
  title: string;
  japaneseOrigin: string;
  description: string;
  brands: string[];
  image: string;
}

export interface SimulatorMode {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  serviceInterest: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}
