import { ALL_QUESTIONS, ALL_VOCAB, LESSONS } from '@/data/lessons';
import type { Lesson } from '@/data/lessons/types';
import { seededShuffle } from '@/features/assess/sets';
import type { ExamQuestion, VocabularyEntry } from '@/types/content';

// Practice pools made only from the lessons already written: nothing new is invented here, questions are grouped by topic.

export const SET_SIZE = 10;
export type TopicId = 'reading';

export interface Pool {
  id: TopicId;
  lessons: Lesson[];
  questions: ExamQuestion[];
  words: VocabularyEntry[];
}

function make(id: TopicId, lessons: Lesson[], keep: (q: ExamQuestion) => boolean): Pool {
  const ids = new Set(lessons.map((l) => l.id));
  const questions = seededShuffle(ALL_QUESTIONS.filter((q) => ids.has(q.unitId ?? '') && keep(q)), `topic-${id}`);
  return { id, lessons, questions, words: ALL_VOCAB.filter((v) => ids.has(v.unitId ?? '')) };
}

export const POOLS: Record<TopicId, Pool> = {
  // Reading: the short dialogue and notice comprehension questions from every written lesson.
  reading: make('reading', LESSONS, (q) => q.skill === 'reading'),
};

export const setCount = (p: Pool) => Math.max(1, Math.ceil(p.questions.length / SET_SIZE));
/** Set n (1-based) is a fixed slice of the pool, so a refresh shows the same questions. The last set may be shorter. */
export const setQuestions = (p: Pool, n: number) => p.questions.slice((n - 1) * SET_SIZE, n * SET_SIZE);
