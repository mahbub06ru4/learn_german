import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { PLAN_SOURCE, PLAN, lessonDay } from '@/data/curriculum/plan';
import { LESSONS } from '@/data/lessons';
import { Link } from 'react-router-dom';

const WRITTEN = new Set(LESSONS.map((l) => l.unit));
const MONTHS: [number, string, string][] = [
  [1, 'Foundations and A1 start', 'Alphabet and sounds, greetings, numbers, family, jobs, town, food (A0 to A1)'],
  [2, 'A1 completion', 'Time, appointments, hobbies, the Perfekt, health, home, clothes, weather, holidays; Goethe A1 practice'],
  [3, 'A2 part 1', 'Offices, directions, transport, house rules, moving, job search, CV, work, doctor, shopping complaints'],
  [4, 'A2 completion and B1 start', 'Banks, contracts, media, school and training, sport, recycling, travel; Passiv, official letters, interviews'],
  [5, 'B1', 'Opinions, pros and cons, the health system, life stories, news, planning together, presentations, formal emails'],
];

export function Curriculum() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">180-day curriculum</h1>
        <p className="text-muted-foreground">
          {PLAN.length} lessons over 180 days. Lessons 1 and 2 teach the letters and sounds on the <Link className="text-primary underline" to="/alphabet">Alphabet page</Link>; lessons 3 to 60 are full lessons. Lessons 3 to 6 are A0, 7 to 24 A1, 25 to 44 A2 and 45 to 60 B1.
          This is our own <strong>draft</strong> plan, not an official Goethe-Institut syllabus. The themes follow the usual order of an A1 to B1 course such as Netzwerk neu (Klett); we give rough chapter pointers that are still being checked, and nothing from the book is copied.
        </p>
        <Badge>Needs review</Badge>
      </header>

      <Card className="space-y-1 text-sm">
        <h2 className="font-semibold">How the 180 days are laid out</h2>
        <p>Each month has 30 days: days 7, 14, 21 and 28 are weekly tests, day 30 is the monthly assessment, and the other 25 are teaching days. Each lesson takes two teaching days, 12 lessons a month; the 25th teaching day is a practice day. Month 6 has no new lessons: it is B1 consolidation, writing and speaking practice, timed papers and your readiness report (<Link className="text-primary underline" to="/final">final month</Link>).</p>
        <p className="text-muted-foreground">Reaching B1 in 180 days needs daily work. If a lesson check is not passed, revise before moving on.</p>
      </Card>

      {MONTHS.map(([m, title, blurb]) => (
        <section key={m} aria-label={`Month ${m}`} className="space-y-2">
          <h2 className="text-lg font-semibold">Month {m}: {title}</h2>
          <p className="text-sm text-muted-foreground">{blurb}</p>
          <ol className="grid gap-2 sm:grid-cols-2">
            {PLAN.filter((b) => b.month === m).map((b) => (
              <li key={b.n}>
                <Card className="flex h-full gap-3 p-3">
                  <span className="w-8 shrink-0 text-lg font-bold text-primary" aria-label={`Lesson ${b.n}`}>{b.n}</span>
                  <div className="min-w-0 text-sm">
                    <p lang="de" className="font-de font-semibold">{b.titleDe}</p>
                    <p>{b.titleEn}</p>
                    {b.grammar.length > 0 && <p className="text-muted-foreground">{b.grammar.join(' · ')}</p>}
                    <p className="text-xs text-muted-foreground">
                      {b.level} · plan day {lessonDay(b.n)} · {b.n <= 2 ? 'Alphabet page' : WRITTEN.has(b.n) ? 'written (draft)' : 'not written yet'}{b.netzwerk ? ` · Netzwerk neu ${b.netzwerk}` : ''}
                    </p>
                  </div>
                </Card>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <p className="text-xs text-muted-foreground">Source: {PLAN_SOURCE}. German titles, English titles and Can-do goals are ours.</p>
    </div>
  );
}
