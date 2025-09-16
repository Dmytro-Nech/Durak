import { Difficulty, LanguageCode, PlayersCount } from '@/types/settings';

export const languageOptions: LanguageCode[] = ['ru', 'uk', 'en'];

export const backDesignOptions = [
  { id: 'classic', colors: ['#d72638', '#1d3557'] },
  { id: 'midnight', colors: ['#0b3954', '#bfd7ea'] },
  { id: 'sunset', colors: ['#f08a5d', '#b83b5e'] },
];

export const difficultyOptions: Difficulty[] = ['easy', 'medium', 'hard'];

export const playerCountOptions: PlayersCount[] = [2, 3, 4];

export const tableThemes = [
  { id: 'felt', color: '#0f5132' },
  { id: 'wood', color: '#8b5e3b' },
  { id: 'midnight', color: '#1b263b' },
];
