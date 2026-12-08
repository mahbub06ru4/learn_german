import type { ExamQuestion, GrammarPoint, VocabularyEntry } from '@/types/content';

export interface Dialogue { id: string; title: string; lines: { speaker: string; de: string; bn: string; en: string }[] }
/** A guided writing task (Schreiben) with a model answer and a self-check list. */
export interface WritingTask { id: string; taskBn: string; taskEn: string; minWords: number; maxWords: number; usefulPhrases: string[]; model: string; checklist: string[] }
/** A speaking task (Sprechen): record yourself, play it back and self-assess. No automatic scoring. */
export interface SpeakingTask { id: string; promptDe: string; promptBn: string; sample: string; checklist: string[] }
export interface Lesson {
  id: string; // l03 .. l60
  unit: number;
  objectives: string[];
  vocabulary: VocabularyEntry[];
  grammar: GrammarPoint[];
  dialogues: Dialogue[];
  questions: ExamQuestion[];
  writing: WritingTask;
  speaking: SpeakingTask;
}
