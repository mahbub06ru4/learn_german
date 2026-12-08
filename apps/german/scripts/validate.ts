// Content validation for the German site. Exits 1 on any error. Warnings (needs-review) do not fail the run.
import { PLAN, lessonDay } from '../src/data/curriculum/plan';
import { LESSONS } from '../src/data/lessons';
import { validateLessons } from '../src/data/lessons/validate';
import { EXAM_LIST, validateProfile } from '../src/data/exam-config';
import { LETTERS, SOUNDS } from '../src/features/alphabet/alphabet';

const errors: string[] = [];
const warnings: string[] = [];

if (PLAN.length !== 60) errors.push(`expected 60 plan lessons, found ${PLAN.length}`);
PLAN.forEach((b, i) => {
  if (b.n !== i + 1 || !b.titleDe || !b.titleEn || !b.canDo) errors.push(`plan lesson ${i + 1}: out of sequence or missing text`);
  if (b.month !== Math.ceil(b.n / 12)) errors.push(`plan lesson ${b.n}: wrong month`);
  if ([7, 14, 21, 28, 0].includes(lessonDay(b.n) % 30)) errors.push(`plan lesson ${b.n}: starts on a revision or assessment day`);
});
for (const p of EXAM_LIST) {
  errors.push(...validateProfile(p));
  if (!p.verified) warnings.push(`${p.name}: timings and points not verified yet`);
}
if (new Set(LETTERS.map((k) => k.l)).size !== LETTERS.length || LETTERS.length !== 30) errors.push('alphabet must have 30 unique letters (A-Z, Ä, Ö, Ü, ß)');
if (new Set(SOUNDS.map((s) => s.bn)).size !== SOUNDS.length) errors.push('sound guides must be unique (they are used as quiz options)');
errors.push(...validateLessons());
warnings.push(`${LESSONS.length} of 58 full lessons are written; all content is a draft awaiting German and Bangla review; no native audio exists`);

for (const w of warnings) console.log('WARNING ', w);
for (const e of errors) console.log('ERROR   ', e);
console.log(`Content validation: ${PLAN.length} plan lessons, ${LETTERS.length} letters, ${EXAM_LIST.length} exam profiles: ${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
