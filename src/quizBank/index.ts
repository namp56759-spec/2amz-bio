import type { BiQuizItem, LessonQuizBankMap, QuizDifficulty } from './types';
import { CH1_PART1_QUIZZES } from './ch1_part1';
import { CH1_PART2_QUIZZES } from './ch1_part2';
import { CH2_PART1_QUIZ_BANK } from './ch2_part1';
import { CH2_PART2_QUIZ_BANK } from './ch2_part2';
import { CH3_QUIZ_BANK } from './ch3';
import { CH4_PART1_QUIZ_BANK } from './ch4_part1';
import { CH4_PART2_QUIZ_BANK } from './ch4_part2';

export type DifficultyFilter = QuizDifficulty | 'all';

export interface DifficultyMetaItem {
  key: DifficultyFilter;
  icon: string;
  label: { vi: string; en: string };
  subtitle: { vi: string; en: string };
  badgeClass: string;
  cardClass: string;
  pillActiveClass: string;
  accentColor: string;
}

export const DIFFICULTY_ORDER: QuizDifficulty[] = ['easy', 'medium', 'hard', 'advanced'];

export const DIFFICULTY_META: Record<DifficultyFilter, DifficultyMetaItem> = {
  easy: {
    key: 'easy',
    icon: '🌱',
    label: { vi: 'Dễ', en: 'Easy' },
    subtitle: { vi: 'Nhận biết • Nền tảng SGK', en: 'Recall • Core Fundamentals' },
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40',
    cardClass: 'bg-emerald-950/55 border-emerald-400/45 hover:border-emerald-300 hover:bg-emerald-900/55',
    pillActiveClass: 'bg-emerald-500 text-white border-emerald-300 shadow-emerald-500/25',
    accentColor: '#10b981',
  },
  medium: {
    key: 'medium',
    icon: '📘',
    label: { vi: 'Khá', en: 'Fair' },
    subtitle: { vi: 'Thông hiểu • Tình huống thực tế', en: 'Understand • Applied Scenarios' },
    badgeClass: 'bg-sky-500/20 text-sky-300 border border-sky-400/40',
    cardClass: 'bg-sky-950/55 border-sky-400/45 hover:border-sky-300 hover:bg-sky-900/55',
    pillActiveClass: 'bg-sky-500 text-white border-sky-300 shadow-sky-500/25',
    accentColor: '#0ea5e9',
  },
  hard: {
    key: 'hard',
    icon: '🔥',
    label: { vi: 'Khó', en: 'Hard' },
    subtitle: { vi: 'Vận dụng • Tính toán & Tìm lỗi sai', en: 'Apply • Math & Error Analysis' },
    badgeClass: 'bg-amber-500/20 text-amber-300 border border-amber-400/40',
    cardClass: 'bg-amber-950/55 border-amber-400/45 hover:border-amber-300 hover:bg-amber-900/55',
    pillActiveClass: 'bg-amber-500 text-slate-950 border-amber-300 shadow-amber-500/25',
    accentColor: '#f59e0b',
  },
  advanced: {
    key: 'advanced',
    icon: '🚀',
    label: { vi: 'Nâng cao', en: 'Advanced' },
    subtitle: { vi: 'Vận dụng cao • Luyện thi chuyên sâu', en: 'Mastery • Exam-Level Synthesis' },
    badgeClass: 'bg-purple-500/20 text-purple-300 border border-purple-400/40',
    cardClass: 'bg-purple-950/55 border-purple-400/45 hover:border-purple-300 hover:bg-purple-900/55',
    pillActiveClass: 'bg-purple-500 text-white border-purple-300 shadow-purple-500/25',
    accentColor: '#a855f7',
  },
  all: {
    key: 'all',
    icon: '🎯',
    label: { vi: 'Tổng hợp 4 mức', en: 'All 4 Levels' },
    subtitle: { vi: 'Trộn cân bằng Dễ → Khá → Khó → Nâng cao', en: 'Balanced mix from Easy to Advanced' },
    badgeClass: 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40',
    cardClass: 'bg-slate-900/80 border-cyan-400/45 hover:border-cyan-300 hover:bg-slate-800/80',
    pillActiveClass: 'bg-cyan-500 text-slate-950 border-cyan-300 shadow-cyan-500/25',
    accentColor: '#06b6d4',
  },
};

export const QUIZ_BANK_EXT: LessonQuizBankMap = {
  ...CH1_PART1_QUIZZES,
  ...CH1_PART2_QUIZZES,
  ...CH2_PART1_QUIZ_BANK,
  ...CH2_PART2_QUIZ_BANK,
  ...CH3_QUIZ_BANK,
  ...CH4_PART1_QUIZ_BANK,
  ...CH4_PART2_QUIZ_BANK,
};

export interface RuntimeQuizItem {
  type: string;
  format?: 'mcq' | 'numeric' | 'findError';
  difficulty: QuizDifficulty;
  ref?: string;
  q: string;
  options?: string[];
  steps?: string[];
  accept?: string[];
  tolerance?: number;
  unitHint?: string;
  answer?: number;
  explain: string;
  _lessonId: string;
  _qIdx?: number;
  _extIdx?: number;
  _biQuiz?: BiQuizItem;
}

function inferBaseDifficulty(q: Record<string, unknown>, idx: number, total: number): QuizDifficulty {
  const explicit = q.difficulty;
  if (explicit === 'easy' || explicit === 'medium' || explicit === 'hard' || explicit === 'advanced') {
    return explicit;
  }
  const fmt = q.format;
  const typeStr = String(q.type || '').toLowerCase();
  if (typeStr.includes('nâng cao') || typeStr.includes('advanced')) return 'advanced';
  if (fmt === 'findError') return 'hard';
  if (fmt === 'numeric' || typeStr.includes('tự tính')) return 'hard';
  if (typeStr.includes('định hướng')) return 'medium';
  if (typeStr.includes('lý thuyết')) return 'easy';
  if (typeStr.includes('thực tiễn')) return idx <= 1 ? 'easy' : 'medium';
  if (idx === 0) return 'easy';
  if (idx < Math.ceil(total * 0.5)) return 'medium';
  return 'hard';
}

function convertBiQuizToRuntime(item: BiQuizItem, lessonId: string, extIdx: number): RuntimeQuizItem {
  return {
    type: item.type.vi,
    format: item.format || 'mcq',
    difficulty: item.difficulty,
    ref: item.ref,
    q: item.q.vi,
    options: item.options ? item.options.vi : undefined,
    steps: item.steps ? item.steps.vi : undefined,
    accept: item.accept,
    tolerance: item.tolerance,
    unitHint: item.unitHint ? item.unitHint.vi : undefined,
    answer: item.answer,
    explain: item.explain.vi,
    _lessonId: lessonId,
    _extIdx: extIdx,
    _biQuiz: item,
  };
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getMergedLessonQuizzes(lessonId: string, baseQuizzes: Record<string, unknown>[] = []): RuntimeQuizItem[] {
  const baseMapped: RuntimeQuizItem[] = (baseQuizzes || []).map((q, idx) => ({
    ...(q as unknown as RuntimeQuizItem),
    difficulty: inferBaseDifficulty(q, idx, baseQuizzes.length),
    _lessonId: lessonId,
    _qIdx: idx,
  }));
  const extList = QUIZ_BANK_EXT[lessonId] || [];
  const extMapped = extList.map((item, idx) => convertBiQuizToRuntime(item, lessonId, idx));
  return [...baseMapped, ...extMapped];
}

export function getDifficultyCounts(lessonId: string, baseQuizzes: Record<string, unknown>[] = []) {
  const merged = getMergedLessonQuizzes(lessonId, baseQuizzes);
  const counts: Record<DifficultyFilter, number> = {
    easy: 0,
    medium: 0,
    hard: 0,
    advanced: 0,
    all: merged.length,
  };
  for (const q of merged) {
    counts[q.difficulty] = (counts[q.difficulty] || 0) + 1;
  }
  return counts;
}

export function getQuizzesByDifficulty(
  lessonId: string,
  baseQuizzes: Record<string, unknown>[] = [],
  difficulty: DifficultyFilter = 'all',
  shuffle = true,
  mixedLimit = 20
): RuntimeQuizItem[] {
  const merged = getMergedLessonQuizzes(lessonId, baseQuizzes);
  if (difficulty === 'all') {
    if (mixedLimit > 0 && merged.length > mixedLimit) {
      const perTier = Math.max(1, Math.floor(mixedLimit / 4));
      const picked: RuntimeQuizItem[] = [];
      for (const tier of DIFFICULTY_ORDER) {
        const tierQs = shuffleArray(merged.filter((q) => q.difficulty === tier));
        picked.push(...tierQs.slice(0, perTier));
      }
      return picked;
    }
    return shuffle ? shuffleArray(merged) : merged;
  }
  const filtered = merged.filter((q) => q.difficulty === difficulty);
  return shuffle ? shuffleArray(filtered) : filtered;
}

const DIFF_STATS_KEY = '2amz_bio_diff_stats_v1';

export interface DiffStatEntry {
  completions: number;
  bestAcc: number;
  lastAcc: number;
  updatedAt: number;
}

export type DiffStatsMap = Record<string, Partial<Record<DifficultyFilter, DiffStatEntry>>>;

export function getDiffStats(): DiffStatsMap {
  try {
    const raw = localStorage.getItem(DIFF_STATS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function recordDiffCompletion(lessonId: string, difficulty: DifficultyFilter, acc: number): DiffStatsMap {
  const stats = getDiffStats();
  if (!stats[lessonId]) stats[lessonId] = {};
  const prev = stats[lessonId]![difficulty];
  stats[lessonId]![difficulty] = {
    completions: (prev?.completions || 0) + 1,
    bestAcc: Math.max(prev?.bestAcc || 0, acc),
    lastAcc: acc,
    updatedAt: Date.now(),
  };
  try {
    localStorage.setItem(DIFF_STATS_KEY, JSON.stringify(stats));
  } catch {
    // ignore quota error
  }
  return stats;
}

export function getTotalBankCount(): number {
  return Object.values(QUIZ_BANK_EXT).reduce((sum, list) => sum + list.length, 0);
}

declare global {
  interface Window {
    BIO_QUIZ_BANK?: {
      QUIZ_BANK_EXT: LessonQuizBankMap;
      DIFFICULTY_ORDER: QuizDifficulty[];
      DIFFICULTY_META: Record<DifficultyFilter, DifficultyMetaItem>;
      getMergedLessonQuizzes: typeof getMergedLessonQuizzes;
      getDifficultyCounts: typeof getDifficultyCounts;
      getQuizzesByDifficulty: typeof getQuizzesByDifficulty;
      getDiffStats: typeof getDiffStats;
      recordDiffCompletion: typeof recordDiffCompletion;
      getTotalBankCount: typeof getTotalBankCount;
    };
  }
}

window.BIO_QUIZ_BANK = {
  QUIZ_BANK_EXT,
  DIFFICULTY_ORDER,
  DIFFICULTY_META,
  getMergedLessonQuizzes,
  getDifficultyCounts,
  getQuizzesByDifficulty,
  getDiffStats,
  recordDiffCompletion,
  getTotalBankCount,
};
