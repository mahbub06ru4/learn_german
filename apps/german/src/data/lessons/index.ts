import type { Lesson } from './types';
import { l03 } from './l03';
import { l04 } from './l04';
import { l05 } from './l05';
import { l06 } from './l06';
import { l07 } from './l07';
import { l08 } from './l08';

export const LESSONS: Lesson[] = [l03, l04, l05, l06, l07, l08];
export const lessonByUnit = (n: number) => LESSONS.find((l) => l.unit === n);
export const ALL_VOCAB = LESSONS.flatMap((l) => l.vocabulary);
export const ALL_GRAMMAR = LESSONS.flatMap((l) => l.grammar);
export const ALL_QUESTIONS = LESSONS.flatMap((l) => l.questions);
