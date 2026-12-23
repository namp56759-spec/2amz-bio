export interface BiText {
  vi: string;
  en: string;
}

export interface ExamPart1Item {
  id: string;
  chapter: 'ch1' | 'ch2' | 'ch3' | 'ch4';
  q: BiText;
  options: {
    vi: string[];
    en: string[];
  };
  answer: number; // 0..3
  explain: BiText;
}

export interface ExamPart2Statement {
  key: 'a' | 'b' | 'c' | 'd';
  text: BiText;
  isTrue: boolean;
  explain: BiText;
}

export interface ExamPart2Item {
  id: string;
  chapter: 'ch1' | 'ch2' | 'ch3' | 'ch4';
  stem: BiText;
  statements: [ExamPart2Statement, ExamPart2Statement, ExamPart2Statement, ExamPart2Statement];
}

export interface ExamPart3Item {
  id: string;
  chapter: 'ch1' | 'ch2' | 'ch3' | 'ch4';
  q: BiText;
  accept: string[];
  tolerance?: number;
  unitHint?: BiText;
  explain: BiText;
}

export interface MockExamPaper {
  id: string; // 'exam_1' .. 'exam_6'
  number: number;
  title: BiText;
  subtitle: BiText;
  durationMinutes: number; // 50
  part1: ExamPart1Item[]; // 12 items * 0.25 = 3.00 pts
  part2: ExamPart2Item[]; // 4 items * 1.00 = 4.00 pts
  part3: ExamPart3Item[]; // 6 items * 0.50 = 3.00 pts
}

export interface ExamUserAnswers {
  part1: Record<string, number | undefined>;
  part2: Record<string, Partial<Record<'a' | 'b' | 'c' | 'd', boolean>>>;
  part3: Record<string, string | undefined>;
}

export interface ExamPart2GradeDetail {
  id: string;
  correctStatements: number; // 0..4
  score: number; // 0 | 0.1 | 0.25 | 0.5 | 1.0
  statementResults: Record<'a' | 'b' | 'c' | 'd', boolean>;
}

export interface ExamGradeResult {
  totalScore: number; // 0..10
  part1Score: number;
  part1Correct: number;
  part2Score: number;
  part2CorrectStatements: number;
  part3Score: number;
  part3Correct: number;
  part1Details: Record<string, boolean>;
  part2Details: Record<string, ExamPart2GradeDetail>;
  part3Details: Record<string, boolean>;
}

export interface ExamAttemptStat {
  attempts: number;
  bestScore: number;
  lastScore: number;
  lastDurationSec: number;
  updatedAt: number;
}

export type ExamStatsMap = Record<string, ExamAttemptStat>;
