export type PageId =
  | 'intro'
  | 'petunjuk'
  | 'tujuan'
  | 'dashboard'
  | 'apersepsi'
  | 'materi'
  | 'simulasi'
  | 'game'
  | 'evaluasi'
  | 'refleksi'
  | 'profil';

export type Gender = 'laki' | 'perempuan';
export type PrayerRole = 'imam' | 'makmum';
export type SimActivityId = 'pengenalan' | 'memandikan' | 'mengafani' | 'menyolatkan' | 'menguburkan';

export interface StemPillar {
  letter: 'S' | 'T' | 'E' | 'M';
  title: string;
  subtitle: string;
  description: string;
  exampleInTopic: string;
}

export interface MaterialTopic {
  id: string;
  number: string;
  title: string;
  law: string;
  summary: string;
  keyPoints: string[];
  dalilArabic?: string;
  dalilLatin?: string;
  dalilTranslation?: string;
  dalilSource?: string;
  scholarlyNote?: string;
  stemTieIn: {
    pillar: string;
    detail: string;
  };
}

export interface SimStepData {
  step: number;
  title: string;
  summaryLaki: string;
  summaryPerempuan: string;
  arabic?: string;
  latin?: string;
  translation?: string;
  stemNote: string;
  cameraPreset: 'overview' | 'closeup' | 'side' | 'top';
}

export interface SequenceGameLevel {
  id: string;
  title: string;
  stemEngineeringNote: string;
  items: { id: string; text: string; correctOrder: number }[];
}

export type EvalQuestion =
  | {
      id: string;
      type: 'mc';
      topic: 'Hukum & Adab' | 'Memandikan' | 'Mengafani' | 'Menyolatkan' | 'Menguburkan' | 'Integrasi STEM';
      question: string;
      options: string[];
      correctIndex: number;
      explanation: string;
      reviewModule: PageId;
    }
  | {
      id: string;
      type: 'tf';
      topic: 'Hukum & Adab' | 'Memandikan' | 'Mengafani' | 'Menyolatkan' | 'Menguburkan' | 'Integrasi STEM';
      question: string;
      correctBoolean: boolean;
      explanation: string;
      reviewModule: PageId;
    }
  | {
      id: string;
      type: 'order';
      topic: 'Hukum & Adab' | 'Memandikan' | 'Mengafani' | 'Menyolatkan' | 'Menguburkan' | 'Integrasi STEM';
      question: string;
      items: { id: string; text: string; correctOrder: number }[];
      explanation: string;
      reviewModule: PageId;
    };

export interface LearningProgress {
  visitedPages: Record<PageId, boolean>;
  completedSims: Record<SimActivityId, boolean>;
  gameBestScore: number;
  evalBestScore: number | null;
  evalCategory: string | null;
  reflectionNotes: {
    respect: string;
    socialCare: string;
    gotongRoyong: string;
  };
}
