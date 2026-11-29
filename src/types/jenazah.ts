export type Gender = 'laki' | 'perempuan';
export type PrayerRole = 'imam' | 'makmum';
export type ModuleId = 'pengantar' | 'memandikan' | 'mengafani' | 'menyolatkan' | 'evaluasi';

export interface ChecklistItem {
  id: string;
  category: 'memandikan' | 'mengafani' | 'umum';
  name: string;
  arabicTerm?: string;
  purpose: string;
  quantityNote: string;
}

export type BathingZoneId = 'aurat' | 'niat' | 'perut' | 'wudhu' | 'kepala' | 'tubuh' | 'kapur';

export interface BathingStep {
  stepNumber: number;
  zoneId: BathingZoneId;
  title: string;
  summary: string;
  detailLaki: string;
  detailPerempuan: string;
  arabicText?: string;
  latinText?: string;
  translation?: string;
  waterEffect: 'none' | 'cleanse' | 'wash' | 'camphor';
  practicalTips: string[];
}

export interface ShroudLayer {
  id: string;
  order: number;
  title: string;
  applicableTo: 'both' | 'laki' | 'perempuan';
  material: string;
  description: string;
  measurementNote: string;
  colorHex: string;
}

export interface ShroudingStep {
  stepNumber: number;
  title: string;
  descriptionLaki: string;
  descriptionPerempuan: string;
  activeLayerIdsLaki: string[];
  activeLayerIdsPerempuan: string[];
  isFolded?: boolean;
  isTied?: boolean;
  cottonPlaced?: boolean;
  fragranceSprinkled?: boolean;
}

export interface PrayerTakbirStep {
  takbirNumber: number;
  label: string;
  title: string;
  postureNote: string;
  arabicLaki: string;
  arabicPerempuan: string;
  latinLaki: string;
  latinPerempuan: string;
  translationLaki: string;
  translationPerempuan: string;
  dalilNote: string;
}

export interface QuizQuestion {
  id: string;
  topic: 'Hukum & Adab' | 'Memandikan' | 'Mengafani' | 'Menyolatkan';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
