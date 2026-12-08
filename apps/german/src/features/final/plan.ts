import { TEACHING_DAYS } from '@/data/curriculum/plan';

// Draft plan for the last month (plan days 151 to 180). No new lessons: B1 consolidation, practice papers, error analysis,
// writing and speaking practice and weak-area revision. Weekly revision days are 157, 164, 171, 178 and day 180 is the monthly assessment.

export type DayKind = 'lesson' | 'mock' | 'errors' | 'weak' | 'practice' | 'weekly' | 'monthly' | 'readiness';
export interface FinalDay { day: number; kind: DayKind; title: string; detail: string; to: string; label: string; paper?: number; week?: number }

const d = (day: number, kind: DayKind, title: string, detail: string, to: string, label: string, extra: Partial<FinalDay> = {}): FinalDay => ({ day, kind, title, detail, to, label, ...extra });
const mock = (day: number, paper: number, note = '') => d(day, 'mock', `Timed practice paper ${paper}`, `20 questions in 30 minutes. Do it in one sitting without help.${note}`, '/exam', `Start paper ${paper}`, { paper });
const errors = (day: number, paper: number) => d(day, 'errors', 'Error analysis', `Go through the mistakes from paper ${paper} (and any earlier ones), read each explanation, then retry them.`, '/errors', 'Open error review');
const weak = (day: number) => d(day, 'weak', 'Weak-area revision', 'A quiz built from your open mistakes and your lowest-scoring lessons.', '/errors', 'Open weak-area quiz');
const weekly = (day: number, week: number) => d(day, 'weekly', `Weekly test, week ${week}`, 'Weekly revision day. Take the weekly test, then fix what you missed.', '/weekly', `Open weekly test`, { week });

export const FINAL_DAYS: FinalDay[] = [
  d(151, 'practice', 'Writing practice', 'Do two B1 writing tasks (lessons 55 to 60) and compare each with the model answer.', '/writing', 'Open writing practice'),
  d(152, 'practice', 'Grammar review: months 1 to 3', 'Read the A1 and A2 grammar points again and redo the lesson checks you scored lowest on.', '/grammar', 'Open grammar'),
  mock(153, 1),
  errors(154, 1),
  weak(155),
  d(156, 'practice', 'Flashcards', 'Clear the cards that are due, then add up to 10 new words.', '/flashcards', 'Open flashcards'),
  weekly(157, 21),
  mock(158, 2),
  errors(159, 2),
  d(160, 'practice', 'Speaking practice', 'Record yourself on three B1 speaking tasks: plan something together, give your opinion, present a topic.', '/speaking', 'Open speaking practice'),
  d(161, 'practice', 'Vocabulary review', 'Search the vocabulary list for words you keep missing and add them to your notebook.', '/vocabulary', 'Open vocabulary'),
  d(162, 'practice', 'Grammar review', 'Read the grammar points again, especially the ones in your weak lessons.', '/grammar', 'Open grammar'),
  d(163, 'practice', 'Reading practice', 'Short dialogues and notices with comprehension questions.', '/reading', 'Open reading practice'),
  weekly(164, 22),
  mock(165, 3),
  errors(166, 3),
  weak(167),
  d(168, 'practice', 'Flashcards', 'Review the cards that are due.', '/flashcards', 'Open flashcards'),
  d(169, 'practice', 'Grammar review: months 4 and 5', 'B1 grammar points (Passiv, Relativsätze, Konjunktiv II); redo your weakest lesson checks.', '/grammar', 'Open grammar'),
  d(170, 'practice', 'Reading practice', 'Another set, aiming for 70% or more.', '/reading', 'Open reading practice'),
  weekly(171, 23),
  mock(172, 4),
  errors(173, 4),
  weak(174),
  d(175, 'practice', 'Listening and flashcards', 'Listen to three dialogues before reading them, then clear your due flashcards.', '/listening', 'Open listening practice'),
  mock(176, 5, ' This is your last full paper: treat it like the real thing.'),
  errors(177, 5),
  weekly(178, 24),
  d(179, 'readiness', 'Final readiness report', 'Read your report on this page. Spend the day on the areas it lists, and on flashcards.', '/final', 'See the report'),
  d(180, 'monthly', 'Monthly assessment 6', 'The last check of the course: 20 questions.', '/monthly', 'Open monthly assessment'),
];

export const FINAL_FROM = 151;
export const FINAL_TO = 180;
/** Plan days in the final month that are teaching days. */
export const FINAL_TEACHING = TEACHING_DAYS.filter((x) => x >= FINAL_FROM && x <= FINAL_TO);
