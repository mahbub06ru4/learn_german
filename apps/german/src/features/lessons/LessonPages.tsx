import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Speak } from '@/components/Speak';
import { PLAN, planLesson, lessonDay } from '@/data/curriculum/plan';
import { LESSONS, lessonByUnit } from '@/data/lessons';
import { getAllLessonProgress, saveLessonProgress } from '@/lib/db';
import { QuizRunner, type QuizResult } from './QuizRunner';
import { De, Tr, useLangs } from './show';
import { WritingTaskCard } from '@/features/skills/WritingTask';
import { SpeakingTaskCard } from '@/features/skills/SpeakingTask';

const NEEDS_REVIEW = 'Draft: written for this course and not yet reviewed by a German teacher or a Bangla reviewer.';

export function LessonIndex() {
  const [done, setDone] = useState<Set<number>>(new Set());
  useEffect(() => { void getAllLessonProgress().then((ls) => setDone(new Set(ls.filter((l) => l.completedAt).map((l) => l.day)))); }, []);
  const groups = [1, 2, 3, 4, 5].map((m) => [`Month ${m}`, PLAN.filter((b) => b.month === m)] as const);
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Daily lessons</h1>
        <p className="text-muted-foreground">60 lessons. Lessons 1 and 2 (letters and sounds) are on the Alphabet page. {LESSONS.length} of the 58 full lessons (3 to 60) are written so far. All text is written for this course.</p>
        <Badge>Draft content, needs review</Badge>
      </header>
      {groups.map(([label, items]) => (
        <section key={label} aria-label={label} className="space-y-2">
          <h2 className="text-lg font-semibold">{label}</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {items.map((b) => {
              const has = !!lessonByUnit(b.n);
              const isDone = has && done.has(lessonDay(b.n));
              return (
                <li key={b.n}>
                  <Card className="flex h-full items-center justify-between gap-2 p-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Lesson {b.n} · {b.level} · {b.theme}</p>
                      <p className="font-semibold"><De>{b.titleDe}</De> <span className="font-normal text-muted-foreground">{b.titleEn}</span></p>
                    </div>
                    {has
                      ? <Link className="min-h-9 shrink-0 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground" to={`/lesson/${b.n}`} aria-label={`${isDone ? 'Review' : 'Open'} lesson ${b.n} ${b.titleEn}`}>{isDone ? 'Review' : 'Open'}</Link>
                      : b.n <= 2
                        ? <Link className="shrink-0 text-sm text-primary underline" to="/alphabet" aria-label={`Open the alphabet page for lesson ${b.n}`}>Alphabet page</Link>
                        : <span className="shrink-0 text-sm text-muted-foreground">Not written yet</span>}
                  </Card>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function LessonPage() {
  const { unit: p } = useParams();
  const unit = Number(p);
  const lesson = lessonByUnit(unit);
  const meta = planLesson(unit);
  const l = useLangs();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [quiz, setQuiz] = useState(false);

  if (!lesson || !meta) {
    return (
      <div className="mx-auto max-w-2xl space-y-3">
        <h1 className="text-2xl font-bold">Lesson not written yet</h1>
        <p>{meta ? <>Lesson {unit}, <De>{meta.titleDe}</De> ({meta.titleEn}), has no lesson yet.</> : 'There is no such unit.'} Nothing is shown here until it is written and checked.</p>
        <Link className="text-primary underline" to="/lesson">Back to the lesson list</Link>
      </div>
    );
  }

  const onDone = async (r: QuizResult) => {
    setResult(r);
    if (!r.passed) return;
    const now = Date.now();
    const all = await getAllLessonProgress();
    const old = all.find((x) => x.lessonId === `gm-${lesson.id}`);
    await saveLessonProgress({ lessonId: `gm-${lesson.id}`, day: lessonDay(unit), startedAt: old?.startedAt ?? now, updatedAt: now, viewedSections: old?.viewedSections ?? [], answers: old?.answers ?? {}, speakingConfirmed: true, completedAt: old?.completedAt ?? now, bestScore: Math.max(old?.bestScore ?? 0, r.pct) });
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <p className="text-sm text-muted-foreground">Lesson {unit} · {meta.theme} · {meta.level} · Can-do: {meta.canDo}</p>
        <h1 className="text-2xl font-bold"><De>{meta.titleDe}</De> <span className="text-lg font-normal text-muted-foreground">{meta.titleEn}</span></h1>
        <Badge>Draft, needs review</Badge>
        <p className="text-sm text-muted-foreground">{NEEDS_REVIEW} There are no native recordings yet: Listen buttons use your device's German voice (labelled synthetic). The pronunciation guide appears only if you choose it in Settings.</p>
      </header>

      <section aria-labelledby="h-obj" className="space-y-2">
        <h2 id="h-obj" className="text-lg font-semibold">What you will learn</h2>
        <ul className="list-disc space-y-1 pl-5">{lesson.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
      </section>

      <section aria-labelledby="h-voc" className="space-y-2">
        <h2 id="h-voc" className="text-lg font-semibold">Vocabulary ({lesson.vocabulary.length} words)</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {lesson.vocabulary.map((v) => (
            <li key={v.id}>
              <Card className="h-full space-y-1 p-3">
                <p><De className="text-2xl font-semibold">{v.de}</De> <Speak text={v.de} label={v.de} /></p>
                {v.forms && <p className="text-sm text-muted-foreground"><De>{v.forms}</De></p>}
                {l.pron && <p className="text-sm text-muted-foreground">{v.pron}</p>}
                <p className="text-sm"><Tr bn={v.bn} en={v.en} /></p>
                <p className="border-t border-border pt-1 text-sm"><De>{v.example.de}</De> <Speak text={v.example.de} /><Tr bn={v.example.bn} en={v.example.en} /></p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="h-gr" className="space-y-3">
        <h2 id="h-gr" className="text-lg font-semibold">Grammar</h2>
        {lesson.grammar.map((g) => (
          <Card key={g.id} className="space-y-2">
            <h3 className="font-semibold">{g.name}</h3>
            <p className="text-sm"><strong>Form:</strong> <De>{g.form}</De></p>
            <p className="text-sm"><Tr bn={g.bn} en={g.en} /></p>
            {!l.en && <p className="sr-only">{g.en}</p>}
            <ul className="space-y-1 text-sm">{g.examples.map((x) => <li key={x.de}><De className="text-lg">{x.de}</De> <Speak text={x.de} /><Tr bn={x.bn} en={x.en} /></li>)}</ul>
            <div className="text-sm"><strong>Common mistakes</strong><ul className="list-disc pl-5">{g.commonMistakes.map((m) => <li key={m}>{m}</li>)}</ul></div>
          </Card>
        ))}
      </section>

      <section aria-labelledby="h-dl" className="space-y-3">
        <h2 id="h-dl" className="text-lg font-semibold">Conversations</h2>
        {lesson.dialogues.map((d) => (
          <Card key={d.id} className="space-y-2">
            <h3 className="font-semibold">{d.title}</h3>
            <ul className="space-y-2">{d.lines.map((ln, n) => <li key={n}><span className="mr-2 text-sm font-semibold">{ln.speaker}</span><De className="text-lg">{ln.de}</De> <Speak text={ln.de} label={`${ln.speaker}: ${ln.de}`} /><Tr bn={ln.bn} en={ln.en} /></li>)}</ul>
          </Card>
        ))}
      </section>

      <section aria-labelledby="h-ws" className="space-y-3">
        <h2 id="h-ws" className="text-lg font-semibold">Write and speak</h2>
        <WritingTaskCard task={lesson.writing} />
        <SpeakingTaskCard task={lesson.speaking} />
      </section>

      <section aria-labelledby="h-pr" className="space-y-3">
        <h2 id="h-pr" className="text-lg font-semibold">Check yourself ({lesson.questions.length} questions)</h2>
        {!quiz && !result && <button type="button" className="min-h-11 rounded-lg bg-primary px-4 font-medium text-primary-foreground" onClick={() => setQuiz(true)}>Start the check</button>}
        {quiz && <QuizRunner questions={lesson.questions} scopeId={`unit-${lesson.id}`} title={`Lesson ${unit} check`} onDone={onDone} />}
        {result && <p role="status" className="text-sm">{result.passed ? 'Lesson marked complete in this browser (practice mark reached).' : 'Not complete yet: reach the practice mark and the lesson will be marked complete.'}</p>}
      </section>
    </div>
  );
}
