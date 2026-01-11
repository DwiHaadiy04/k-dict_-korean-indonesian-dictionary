
export interface Word {
  id: string;
  hangul: string;
  romanization: string;
  meaning: string;
  category: Category;
  exampleHangul?: string;
  exampleMeaning?: string;
}

export enum Category {
  ALL = 'Semua',
  GREETINGS = 'Salam',
  FOOD = 'Makanan',
  DAILY = 'Harian',
  EMOTIONS = 'Emosi',
  PLACES = 'Tempat',
  NUMBERS = 'Angka',
  VERBS = 'Kata Kerja',
  ADJECTIVES = 'Kata Sifat',
  WEATHER = 'Cuaca',
  FAMILY = 'Keluarga',
}

export type Theme = 'light' | 'dark';
