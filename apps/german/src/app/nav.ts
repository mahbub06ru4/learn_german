import {
  AlertCircle, Flag, BarChart3, BookA, BookOpen, CalendarCheck, CalendarDays, FileText, GraduationCap, HardHat, Headphones,
  Home, Info, Languages, Layers, ListChecks, Mic, NotebookPen, PenLine, SpellCheck, Settings,
  Timer, Trophy, type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  path: string;
  label: string;
  icon: LucideIcon;
  group: 'Learn' | 'Practice' | 'Assess' | 'You';
  /** Phase in which the real page is built; undefined = implemented. */
  phase?: number;
  blurb: string;
}

export const NAV: NavItem[] = [
  { path: '/', label: 'Home', icon: Home, group: 'Learn', blurb: 'Welcome' },
  { path: '/dashboard', label: 'Dashboard', icon: BarChart3, group: 'Learn', blurb: 'Your progress, streak and revision due.' },
  { path: '/curriculum', label: '180-Day Curriculum', icon: CalendarDays, group: 'Learn', blurb: 'The 60-lesson, 180-day plan.' },
  { path: '/lesson', label: 'Daily Lesson', icon: BookOpen, group: 'Learn', blurb: 'The daily lesson player.' },
  { path: '/alphabet', label: 'Alphabet & Sounds', icon: Languages, group: 'Learn', blurb: 'Letters, umlauts, ß and key sounds with Bangla guides and a check.' },
  { path: '/vocabulary', label: 'Vocabulary', icon: BookA, group: 'Learn', blurb: 'German words with article, forms, Bangla and English, with audio.' },
  { path: '/grammar', label: 'Grammar', icon: SpellCheck, group: 'Learn', blurb: 'Grammar explained in Bangla and English.' },
  { path: '/listening', label: 'Hören (Listening)', icon: Headphones, group: 'Practice', blurb: 'Listen to the lesson dialogues first, then read along.' },
  { path: '/reading', label: 'Lesen (Reading)', icon: FileText, group: 'Practice', blurb: 'Short dialogues and notices with comprehension questions.' },
  { path: '/writing', label: 'Schreiben (Writing)', icon: PenLine, group: 'Practice', blurb: 'Guided writing tasks with word count, checklist and a model answer.' },
  { path: '/speaking', label: 'Sprechen (Speaking)', icon: Mic, group: 'Practice', blurb: 'Record yourself, play it back and check your answer.' },
  { path: '/life', label: 'Life in Germany', icon: HardHat, group: 'Practice', blurb: 'Practical German for offices, work, housing and health.' },
  { path: '/flashcards', label: 'Flashcards', icon: Layers, group: 'Practice', blurb: 'Spaced-repetition review of the lesson words.' },
  { path: '/quiz', label: 'Daily Quiz', icon: ListChecks, group: 'Assess', blurb: 'Short daily check.' },
  { path: '/weekly', label: 'Weekly Test', icon: CalendarCheck, group: 'Assess', blurb: 'Weekly revision test.' },
  { path: '/monthly', label: 'Monthly Assessment', icon: GraduationCap, group: 'Assess', blurb: 'End-of-month assessment.' },
  { path: '/exam', label: 'Practice Exam', icon: Timer, group: 'Assess', blurb: 'Timed mixed practice paper (our own format).' },
  { path: '/errors', label: 'Error Review', icon: AlertCircle, group: 'Assess', blurb: 'Your open mistakes, retry them, and a weak-area quiz.' },
  { path: '/final', label: 'Final Month', icon: Flag, group: 'Assess', blurb: 'Days 151 to 180: practice papers, error analysis and your readiness report.' },
  { path: '/progress', label: 'Progress & Badges', icon: Trophy, group: 'You', blurb: 'Skill progress and milestone badges.' },
  { path: '/notebook', label: 'Notebook', icon: NotebookPen, group: 'You', blurb: 'Your personal notes, saved in this browser.' },
  { path: '/exam-format', label: 'Goethe Exams', icon: Info, group: 'You', blurb: 'Goethe-Zertifikat A1, A2 and B1: parts, timing and how to prepare.' },
  { path: '/settings', label: 'Settings', icon: Settings, group: 'You', blurb: 'Theme and display preferences.' },
];

export const GROUPS = ['Learn', 'Practice', 'Assess', 'You'] as const;
/** Items shown in the mobile bottom bar (the rest live in the drawer). */
export const BOTTOM_NAV = ['/', '/dashboard', '/curriculum', '/exam-format'];

export const APP_NAME = 'German Mastery 180';
/** Page title for a path, so screen-reader and history users know where they are after navigation. */
export function titleFor(pathname: string): string {
  const lesson = /^\/lesson\/(\d+)/.exec(pathname);
  if (lesson) return `Lesson ${lesson[1]} | ${APP_NAME}`;
  if (pathname === '/') return `${APP_NAME} | SkillDev Academy`;
  const hit = NAV.find((n) => n.path === pathname);
  return hit ? `${hit.label} | ${APP_NAME}` : `Page not found | ${APP_NAME}`;
}
