import { PLAN, lessonDay } from '@/data/curriculum/plan';
import { LESSONS } from '@/data/lessons';
import type { Lesson } from '@/data/lessons/types';
import type { ExamQuestion } from '@/types/content';
import { alphabetCheck } from '@/features/alphabet/alphabet';

/** Deterministic shuffle seeded by a string, so a refresh shows the same set. */
export function seededShuffle<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export const WEEKS = 24;
export const MONTHS = 6;
export const WEEKLY_SIZE = 10;
export const MONTHLY_SIZE = 20;
/** Our own mixed practice paper (not an official Goethe format). */
export const EXAM_SIZE = 20;
export const EXAM_MINUTES = 30;
export const EXAM_MARKS = 100;

/** Plan days a weekly test covers: from the day after the previous revision day up to the day before this one (days 7, 14, 21, 28 of each month). */
export function weekWindow(week: number): { month: number; revisionDay: number; from: number; to: number } {
  const month = Math.ceil(week / 4);
  const k = ((week - 1) % 4) + 1;
  const base = 30 * (month - 1);
  const revisionDay = base + 7 * k;
  const from = k === 1 ? Math.max(1, base - 1) : base + 7 * (k - 1) + 1;
  return { month, revisionDay, from, to: revisionDay - 1 };
}

export interface AssessSet { questions: ExamQuestion[]; lessons: Lesson[]; padded: boolean }

const qs = (ls: Lesson[]) => ls.flatMap((l) => l.questions);

export function weeklySet(week: number): AssessSet {
  const w = weekWindow(week);
  const inWindow = LESSONS.filter((l) => { const d = lessonDay(l.unit); return d >= w.from && d <= w.to; });
  const earlier = LESSONS.filter((l) => lessonDay(l.unit) < w.from);
  let pool = seededShuffle(qs(inWindow), `w${week}`);
  let padded = false;
  if (pool.length < WEEKLY_SIZE) {
    padded = true;
    pool = [...pool, ...seededShuffle(qs(earlier), `w${week}-earlier`).slice(0, WEEKLY_SIZE - pool.length)];
  }
  // Month 1 opens with the alphabet lessons (1-2), which have no lesson questions: that week is topped up with the alphabet check.
  if (pool.length < WEEKLY_SIZE) {
    const abcUnits = PLAN.filter((p) => p.theme === 'Alphabet' && lessonDay(p.n) <= w.to).map((p) => p.n);
    if (abcUnits.length) {
      const last = Math.max(...abcUnits);
      const abc = alphabetCheck(`w${week}-abc`, WEEKLY_SIZE - pool.length).map((q) => ({ ...q, unitId: `l${String(last).padStart(2, '0')}` }));
      pool = [...pool, ...abc];
    }
  }
  // The shuffled pool mixes every lesson in the window.
  return { questions: seededShuffle(pool.slice(0, WEEKLY_SIZE), `w${week}-order`), lessons: inWindow, padded };
}

export function monthlySet(month: number): AssessSet {
  const mine = LESSONS.filter((l) => PLAN.find((b) => b.n === l.unit)?.month === month);
  const earlier = LESSONS.filter((l) => (PLAN.find((b) => b.n === l.unit)?.month ?? 0) < month);
  const own = seededShuffle(qs(mine), `m${month}`).slice(0, earlier.length ? 14 : MONTHLY_SIZE);
  const rest = seededShuffle(qs(earlier), `m${month}-earlier`).slice(0, MONTHLY_SIZE - own.length);
  const all = [...own, ...rest];
  return { questions: seededShuffle(all, `m${month}-order`), lessons: mine, padded: rest.length > 0 };
}

/** Mixed practice paper: 6 vocabulary, 8 grammar and 6 reading questions, different for each paper number. */
export function examPaper(n: number): ExamQuestion[] {
  const all = LESSONS.flatMap((l) => l.questions);
  const pick = (skill: string, count: number) => seededShuffle(all.filter((q) => q.skill === skill), `exam${n}-${skill}`).slice(0, count);
  const paper = [...pick('vocabulary', 6), ...pick('grammar', 8), ...pick('reading', EXAM_SIZE - 14)];
  return seededShuffle(paper, `exam${n}-order`);
}
export const EXAM_PAPERS = 5;
