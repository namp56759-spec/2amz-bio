import type {
  ExamGradeResult,
  ExamPart2GradeDetail,
  ExamStatsMap,
  ExamUserAnswers,
  MockExamPaper,
} from './types';
import { MOCK_EXAMS_1_3 } from './exams_1_3';
import { MOCK_EXAMS_4_6 } from './exams_4_6';

export const MOCK_EXAMS: MockExamPaper[] = [...MOCK_EXAMS_1_3, ...MOCK_EXAMS_4_6];

const EXAM_STATS_KEY = '2amz_bio_mock_exams_v1';

function extractNumericTokens(raw: string | undefined) {
  const cleaned = String(raw || '')
    .trim()
    .replace(/\s+/g, '')
    .replace(/[^0-9.,+-]/g, '');
  if (!cleaned || !/\d/.test(cleaned)) return null;
  const dotNum = Number(cleaned.replace(/,/g, '.'));
  const isGroupedThousands = /^\d{1,3}([.,]\d{3})+$/.test(cleaned);
  const groupedNum = isGroupedThousands ? Number(cleaned.replace(/[.,]/g, '')) : NaN;
  return { cleaned, dotNum, groupedNum };
}

export function checkExamNumericAnswer(
  rawInput: string | undefined,
  acceptList: string[],
  tolerance = 0.01
): boolean {
  const parsed = extractNumericTokens(rawInput);
  if (!parsed) return false;
  for (let i = 0; i < acceptList.length; i++) {
    const expClean = String(acceptList[i])
      .trim()
      .replace(/\s+/g, '')
      .replace(/[^0-9.,+-]/g, '');
    if (!expClean) continue;
    const expDot = Number(expClean.replace(/,/g, '.'));
    if (parsed.cleaned.replace(/,/g, '.') === expClean.replace(/,/g, '.')) return true;
    if (
      Number.isFinite(parsed.dotNum) &&
      Number.isFinite(expDot) &&
      Math.abs(parsed.dotNum - expDot) <= tolerance
    ) {
      return true;
    }
    if (
      Number.isFinite(parsed.groupedNum) &&
      Number.isFinite(expDot) &&
      Math.abs(parsed.groupedNum - expDot) <= tolerance
    ) {
      return true;
    }
  }
  return false;
}

const PART2_SCORE_BY_COUNT: Record<number, number> = {
  0: 0,
  1: 0.1,
  2: 0.25,
  3: 0.5,
  4: 1.0,
};

export function gradeMockExam(exam: MockExamPaper, answers: ExamUserAnswers): ExamGradeResult {
  let part1Correct = 0;
  const part1Details: Record<string, boolean> = {};
  for (const item of exam.part1) {
    const picked = answers.part1[item.id];
    const ok = typeof picked === 'number' && picked === item.answer;
    part1Details[item.id] = ok;
    if (ok) part1Correct += 1;
  }
  const part1Score = Number((part1Correct * 0.25).toFixed(2));

  let part2Score = 0;
  let part2CorrectStatements = 0;
  const part2Details: Record<string, ExamPart2GradeDetail> = {};
  for (const item of exam.part2) {
    const userMap = answers.part2[item.id] || {};
    const statementResults: Record<'a' | 'b' | 'c' | 'd', boolean> = {
      a: false,
      b: false,
      c: false,
      d: false,
    };
    let correctCount = 0;
    for (const st of item.statements) {
      const picked = userMap[st.key];
      const ok = typeof picked === 'boolean' && picked === st.isTrue;
      statementResults[st.key] = ok;
      if (ok) {
        correctCount += 1;
        part2CorrectStatements += 1;
      }
    }
    const itemScore = PART2_SCORE_BY_COUNT[correctCount] ?? 0;
    part2Score += itemScore;
    part2Details[item.id] = {
      id: item.id,
      correctStatements: correctCount,
      score: itemScore,
      statementResults,
    };
  }
  part2Score = Number(part2Score.toFixed(2));

  let part3Correct = 0;
  const part3Details: Record<string, boolean> = {};
  for (const item of exam.part3) {
    const raw = answers.part3[item.id];
    const ok = checkExamNumericAnswer(raw, item.accept, item.tolerance ?? 0.01);
    part3Details[item.id] = ok;
    if (ok) part3Correct += 1;
  }
  const part3Score = Number((part3Correct * 0.5).toFixed(2));

  const totalScore = Number((part1Score + part2Score + part3Score).toFixed(2));
  return {
    totalScore,
    part1Score,
    part1Correct,
    part2Score,
    part2CorrectStatements,
    part3Score,
    part3Correct,
    part1Details,
    part2Details,
    part3Details,
  };
}

export function getExamStats(): ExamStatsMap {
  try {
    const raw = localStorage.getItem(EXAM_STATS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function recordExamAttempt(
  examId: string,
  score: number,
  durationSec: number
): ExamStatsMap {
  const stats = getExamStats();
  const prev = stats[examId];
  stats[examId] = {
    attempts: (prev?.attempts || 0) + 1,
    bestScore: Math.max(prev?.bestScore || 0, score),
    lastScore: score,
    lastDurationSec: durationSec,
    updatedAt: Date.now(),
  };
  try {
    localStorage.setItem(EXAM_STATS_KEY, JSON.stringify(stats));
  } catch {
    // ignore storage errors
  }
  return stats;
}

declare global {
  interface Window {
    BIO_EXAM_BANK?: {
      MOCK_EXAMS: MockExamPaper[];
      gradeMockExam: typeof gradeMockExam;
      checkExamNumericAnswer: typeof checkExamNumericAnswer;
      getExamStats: typeof getExamStats;
      recordExamAttempt: typeof recordExamAttempt;
    };
  }
}

window.BIO_EXAM_BANK = {
  MOCK_EXAMS,
  gradeMockExam,
  checkExamNumericAnswer,
  getExamStats,
  recordExamAttempt,
};
