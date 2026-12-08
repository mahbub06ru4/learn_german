import { useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { planLesson } from '@/data/curriculum/plan';
import { QuizRunner } from '@/features/lessons/QuizRunner';
import { De, Tr } from '@/features/lessons/show';
import { POOLS, setCount, setQuestions, type TopicId } from './pools';

const startBtn = 'min-h-11 rounded-lg bg-primary px-4 font-medium text-primary-foreground';
const lessonName = (n: number) => { const b = planLesson(n); return b ? `Lesson ${b.n}: ${b.titleEn}` : `Lesson ${n}`; };

const COPY: Record<TopicId, { title: string; intro: string; note?: string }> = {
  reading: {
    title: 'Reading practice',
    intro: 'Short dialogues, messages and notices from the lessons, each followed by a comprehension question, like the Lesen part of the Goethe exams.',
  },
};

function TopicPage({ topic }: { topic: TopicId }) {
  const pool = POOLS[topic];
  const copy = COPY[topic];
  const sets = setCount(pool);
  const [n, setN] = useState(1);
  const [go, setGo] = useState(false);
  const qs = useMemo(() => setQuestions(pool, n), [pool, n]);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">{copy.title}</h1>
        <p className="text-muted-foreground">{copy.intro} Practice questions only: not official Goethe-Institut questions.</p>
        {copy.note && <p className="text-sm" role="note">{copy.note}</p>}
        <Badge>Draft, needs review</Badge>
      </header>
      {go
        ? <QuizRunner questions={qs} scopeId={`topic-${topic}-set${n}`} title={`${copy.title}, set ${n}`} onExit={() => setGo(false)} />
        : (
          <Card className="space-y-3">
            <p className="text-sm" data-testid="pool">{pool.questions.length} questions from {pool.lessons.length} lessons, in {sets} {sets === 1 ? 'set' : 'sets'} of up to 10. The sets never change.</p>
            {pool.questions.length === 0
              ? <p>No questions for this section yet.</p>
              : (
                <>
                  <label className="block text-sm font-medium" htmlFor="topic-set">Set
                    <select id="topic-set" className="ml-2 min-h-11 rounded-lg border border-border bg-background px-2" value={n} onChange={(e) => setN(Number(e.target.value))}>
                      {Array.from({ length: sets }, (_, k) => k + 1).map((k) => <option key={k} value={k}>Set {k} ({setQuestions(pool, k).length} questions)</option>)}
                    </select>
                  </label>
                  <button type="button" className={startBtn} onClick={() => setGo(true)}>Start set {n}</button>
                </>
              )}
          </Card>
        )}
      {!go && topic !== 'reading' && (
        <section aria-labelledby="topic-words" className="space-y-2">
          <h2 id="topic-words" className="text-lg font-semibold">Words in this section ({pool.words.length})</h2>
          <p className="text-sm text-muted-foreground">From {pool.lessons.map((l) => lessonName(l.unit)).join('; ')}. No audio exists yet.</p>
          <div className="overflow-x-auto" role="region" aria-label={`${copy.title} vocabulary table`} tabIndex={0}>
            <table className="w-full text-left text-sm">
              <caption className="sr-only">{copy.title} vocabulary</caption>
              <thead><tr className="border-b border-border"><th scope="col" className="py-1 pr-3">German</th><th scope="col" className="pr-3">Pronunciation</th><th scope="col">Meaning</th></tr></thead>
              <tbody>{pool.words.map((v) => (
                <tr key={v.id} className="border-b border-border/60 align-top">
                  <th scope="row" className="py-1 pr-3 text-lg"><De>{v.de}</De></th>
                  <td className="pr-3">{v.pron}</td>
                  <td><Tr bn={v.bn} en={v.en} /></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}

export const ReadingPage = () => <TopicPage topic="reading" />;
