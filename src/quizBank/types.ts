export type QuizDifficulty = 'easy' | 'medium' | 'hard' | 'advanced';

export type QuizFormat = 'mcq' | 'numeric' | 'findError';

export interface BiQuizItem {
  difficulty: QuizDifficulty;
  format?: QuizFormat;
  ref?: string;
  type: {
    vi: string;
    en: string;
  };
  q: {
    vi: string;
    en: string;
  };
  options?: {
    vi: string[];
    en: string[];
  };
  steps?: {
    vi: string[];
    en: string[];
  };
  accept?: string[];
  tolerance?: number;
  unitHint?: {
    vi: string;
    en: string;
  };
  answer?: number;
  explain: {
    vi: string;
    en: string;
  };
}

export type LessonQuizBankMap = Record<string, BiQuizItem[]>;
