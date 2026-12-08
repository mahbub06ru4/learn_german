// Content data models for German Mastery 180 (master prompt section 18).
// Every item has a stable id, a source reference and a verification status. Nothing is shown as authoritative
// unless its status is 'verified'.

export type VerificationStatus = 'draft' | 'reviewed-german' | 'reviewed-bangla' | 'verified';
export type Textbook = 'book1' | 'book2' | 'supplementary';
export type SourceKind = 'official' | 'original' | 'supplementary';

/** A unit of the official standard textbook (units 1 to 60). */
export interface OfficialUnit {
  id: string; // u01 .. u60
  unit: number;
  book: 1 | 2;
  theme: string;
  themeEn: string;
  titleDe: string;
  titleEn: string;
  /** true when the English title is printed in the textbook; false when it is ours. */
  titleEnOfficial: boolean;
  culture: string; // culture and information topic as printed
  plannedMonth: number; // draft allocation, see docs/CURRICULUM_180_DAYS.md
}

/** The four preliminary items that precede unit 1. */
export interface PrepItem { id: string; titleDe: string; titleEn: string }

export interface SourceRef { sourceId: string; kind: SourceKind; note?: string }

export interface CurriculumItem {
  id: string;
  title: string;
  month: number;
  day: number;
  textbook: Textbook;
  /** Official unit ids (u01..u60) or prep ids this lesson covers. Drives the coverage report. */
  officialUnitIds: string[];
  category: string;
  learningObjectives: string[];
  vocabularyIds: string[];
  grammarIds: string[];
  questionIds: string[];
  sourceReferences: SourceRef[];
  verification: VerificationStatus;
}

export type PartOfSpeech = 'noun' | 'verb' | 'adjective' | 'phrase' | 'other';
export interface VocabularyEntry {
  id: string;
  /** The word as written; nouns include the article (der Bahnhof). */
  de: string;
  /** Grammar forms: plural for nouns (Pl. die Bahnhöfe), Perfekt for verbs (hat gearbeitet), comparison for adjectives. "—" if none. */
  forms: string;
  /** Approximate pronunciation in Bangla script (a learning aid, not a replacement for German spelling). */
  pron: string;
  pos: PartOfSpeech;
  bn: string;
  en: string;
  category: string;
  example: { de: string; bn: string; en: string };
  audioId: string | null;
  related: string[];
  unitId: string | null;
  source: SourceRef;
  verification: VerificationStatus;
}

export interface GrammarPoint {
  id: string;
  name: string;
  form: string;
  bn: string;
  en: string;
  whenToUse: string;
  examples: { de: string; bn: string; en: string; kind: 'positive' | 'negative' | 'question' }[];
  commonMistakes: string[];
  unitId: string | null;
  source: SourceRef;
  verification: VerificationStatus;
}

export type QuestionSkill = 'reading' | 'listening' | 'vocabulary' | 'grammar' | 'alphabet' | 'writing' | 'culture';
export type QuestionOrigin = 'official-sample' | 'practice';

export interface ExamQuestion {
  id: string;
  skill: QuestionSkill;
  /** Official grouping used by the exam engine, e.g. 'vocabulary-grammar', 'practical-data', 'sound-notation'. */
  category: string;
  prompt: string;
  imageId: string | null;
  audioId: string | null;
  options: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
  explanationBn: string;
  explanationEn: string;
  difficulty: 1 | 2 | 3;
  unitId: string | null;
  /** Only verified official sample questions may be 'official-sample'. Everything we write is 'practice'. */
  origin: QuestionOrigin;
  source: SourceRef;
  verification: VerificationStatus;
}

export type AudioVerification = 'missing' | 'recorded-unverified' | 'verified';
export interface AudioItem {
  id: string;
  de: string;
  file: string | null; // null = no recording exists
  source: string;
  licence: string;
  relatedLesson: string | null;
  transcript: string;
  verification: AudioVerification;
}

export interface ImageItem { id: string; file: string | null; altDe: string; altBn: string; source: string; licence: string; verification: VerificationStatus }

export interface ExamSection { id: 'hoeren' | 'lesen' | 'schreiben' | 'sprechen'; name: string; parts: number | null; minutes: number | null; points: number | null; whatItTests: string }
export interface ExamProfile {
  id: 'goethe-a1' | 'goethe-a2' | 'goethe-b1';
  name: string;
  level: 'A1' | 'A2' | 'B1';
  lastVerified: string; // ISO date
  /** true only when the timings and points were read in the official Durchführungsbestimmungen. */
  verified: boolean;
  sourceUrls: string[];
  sections: ExamSection[];
  /** Total written time in minutes (null when not verified). */
  writtenMinutes: number | null;
  passRule: string | null;
  modular: boolean;
  recognition: string | null;
  notes: string[];
}
