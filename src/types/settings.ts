export type LanguageCode = 'ru' | 'uk' | 'en';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type PlayersCount = 2 | 3 | 4;

export interface Settings {
  language: LanguageCode;
  backDesign: string;
  difficulty: Difficulty;
  playersCount: PlayersCount;
  tableTheme: string;
}

export interface Stats {
  gamesPlayed: number;
  wins: number;
  losses: number;
}
