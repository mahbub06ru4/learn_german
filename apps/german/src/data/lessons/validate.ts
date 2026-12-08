import { planLesson } from '../curriculum/plan';
import { LESSONS } from './index';

/** German text: Latin letters, umlauts, ß, digits and normal punctuation. No Bangla characters (such as ।). */
const DE = /^[A-Za-zÄÖÜäöüßéÉ0-9 \n.,;:!?'"„“‚‘()\-–…/%€&+§]+$/;
const BN = /[ঀ-৿]/;
/** Lower case, umlauts folded (ä → a), so that fängt matches fangen. */
const norm = (s: string) => s.toLowerCase().replace(/[äöü]/g, (c) => ({ ä: 'a', ö: 'o', ü: 'u' })[c] ?? c);
const SEP = ['zusammen', 'zurück', 'fern', 'auf', 'ein', 'aus', 'mit', 'vor', 'weg', 'los', 'nach', 'teil', 'an', 'ab', 'zu'];
const PRON = new Set(['ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'Sie', 'hat', 'ist', 'sind', 'hat']);
const POS = new Set(['noun', 'verb', 'adjective', 'phrase', 'other']);

/** Lower-case stem used to check that an example uses the word (verbs change their endings, nouns may add -n/-e/-s). */
function stemOf(word: string, pos: string): string {
  const w = word.replace(/^(der|die|das|sich) /i, '').split(/[ ,/(]/)[0].toLowerCase();
  if (pos === 'verb') return w.replace(/(en|n)$/, '').slice(0, Math.max(3, w.length - 3));
  return w.length > 4 ? w.slice(0, w.length - 2) : w;
}

/** Returns a list of problems; empty means the lesson data is consistent. */
export function validateLessons(lessons = LESSONS): string[] {
  const e: string[] = [];
  const ids = new Set<string>();
  const uniq = (id: string) => { if (ids.has(id)) e.push(`duplicate id ${id}`); ids.add(id); };
  const de = (id: string, s: string) => { if (!DE.test(s)) e.push(`${id}: German text has unexpected characters: ${s}`); };
  for (const l of lessons) {
    const meta = planLesson(l.unit);
    if (!meta || meta.n < 3 || l.id !== `l${String(l.unit).padStart(2, '0')}`) e.push(`${l.id}: not a plan lesson (3 to 60)`);
    if (l.objectives.length < 2) e.push(`${l.id}: needs objectives`);
    if (l.vocabulary.length < 10) e.push(`${l.id}: fewer than 10 vocabulary items`);
    if (l.grammar.length !== 2) e.push(`${l.id}: expected 2 grammar points`);
    if (l.dialogues.length !== 2) e.push(`${l.id}: expected 2 dialogues`);
    if (l.questions.length < 8) e.push(`${l.id}: fewer than 8 questions`);
    for (const v of l.vocabulary) {
      uniq(v.id); de(v.id, v.de); de(v.id, v.example.de);
      if (!POS.has(v.pos)) e.push(`${v.id}: bad part of speech`);
      if (v.pos === 'noun' && !/^(der|die|das) /.test(v.de)) e.push(`${v.id}: nouns need an article: ${v.de}`);
      const stem = stemOf(v.de, v.pos);
      // Separable verbs (aufstehen → Ich stehe ... auf): the prefix and the root may be apart in the example.
      const sep = v.pos === 'verb' ? SEP.find((p) => v.de.startsWith(p) && v.de.length > p.length + 3) : undefined;
      if (sep) {
        const plain = norm(v.example.de);
        if (!plain.includes(norm(sep)) || !plain.includes(norm(stemOf(v.de.slice(sep.length), 'verb')))) e.push(`${v.id}: example does not use the separable verb`);
      } else {
        // Irregular verbs may appear in a form listed in v.forms (kann, gegangen, ist geflogen).
        const formWords = v.pos === 'verb' ? v.forms.split(/[ ,;]+/).filter((w) => w.length > 2 && !PRON.has(w)).map(norm) : [];
        if (!norm(v.example.de).includes(norm(stem)) && !formWords.some((w) => norm(v.example.de).includes(w)))
          e.push(`${v.id}: example does not use the word (${stem})`);
      }
      if (!BN.test(v.bn) || !BN.test(v.example.bn)) e.push(`${v.id}: missing Bangla`);
      if (!v.en || !v.pron || v.unitId !== l.id) e.push(`${v.id}: incomplete`);
      if (v.verification !== 'draft') e.push(`${v.id}: original content must stay draft until reviewed`);
    }
    for (const g of l.grammar) {
      uniq(g.id);
      if (g.examples.length < 3 || !g.commonMistakes.length || !BN.test(g.bn) || !g.en) e.push(`${g.id}: incomplete grammar point`);
      g.examples.forEach((x) => de(g.id, x.de));
    }
    for (const d of l.dialogues) for (const line of d.lines) { de(`${l.id}/${d.id}`, line.de); if (!BN.test(line.bn)) e.push(`${l.id}/${d.id}: missing Bangla`); }
    for (const q of l.questions) {
      uniq(q.id);
      if (new Set(q.options).size !== 4) e.push(`${q.id}: options not unique`);
      if (![0, 1, 2, 3].includes(q.answerIndex)) e.push(`${q.id}: bad answer index`);
      if (!q.explanationBn || !q.explanationEn || !BN.test(q.explanationBn)) e.push(`${q.id}: missing explanation`);
      if (q.unitId !== l.id || q.origin !== 'practice') e.push(`${q.id}: wrong unit or origin`);
    }
    const w = l.writing, s = l.speaking;
    if (!w || !BN.test(w.taskBn) || !w.taskEn || w.checklist.length < 2 || w.usefulPhrases.length < 2) e.push(`${l.id}: incomplete writing task`);
    else {
      de(`${l.id}/writing`, w.model);
      const words = w.model.split(/\s+/).filter(Boolean).length;
      if (words < w.minWords || words > w.maxWords * 1.3) e.push(`${l.id}: model answer has ${words} words (task ${w.minWords}-${w.maxWords})`);
    }
    if (!s || !BN.test(s.promptBn) || s.checklist.length < 2) e.push(`${l.id}: incomplete speaking task`);
    else { de(`${l.id}/speaking`, s.promptDe); de(`${l.id}/speaking`, s.sample); }
  }
  return e;
}
