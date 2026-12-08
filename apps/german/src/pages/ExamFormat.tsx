import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { EXAM_LIST, EXAM_NOTICE } from '@/data/exam-config';
import type { ExamProfile } from '@/types/content';

function Profile({ p }: { p: ExamProfile }) {
  return (
    <Card className="space-y-3">
      <h2 className="text-lg font-semibold">{p.name} {p.verified ? <Badge>Checked in the official exam rules</Badge> : <Badge>Timings not verified yet</Badge>}</h2>
      <p className="text-sm">{p.writtenMinutes === null ? 'Written exam time: pending verification' : `Written exam: ${p.writtenMinutes} minutes`} · {p.modular ? 'Modular: parts can be taken separately' : 'All four parts are taken together'}</p>
      <div role="region" aria-label={`${p.name} parts`} tabIndex={0} className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">{p.name} parts</caption>
          <thead><tr className="border-b border-border"><th scope="col" className="py-1 pr-3">Part</th><th scope="col" className="pr-3">Teile</th><th scope="col" className="pr-3">Minutes</th><th scope="col" className="pr-3">Points</th><th scope="col">What it tests</th></tr></thead>
          <tbody>
            {p.sections.map((s) => (
              <tr key={s.id} className="border-b border-border/60 align-top"><th scope="row" lang="de" className="py-1 pr-3 font-medium">{s.name}</th><td className="pr-3">{s.parts ?? '—'}</td><td className="pr-3">{s.minutes === null ? '—' : `${s.id === 'hoeren' ? 'about ' : ''}${s.minutes}`}</td><td className="pr-3">{s.points ?? '—'}</td><td lang="bn" className="font-bangla">{s.whatItTests}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      {p.passRule && <p lang="bn" className="font-bangla text-sm"><strong>পাসের নিয়ম:</strong> {p.passRule}</p>}
      {p.recognition && <p lang="bn" className="font-bangla text-sm"><strong>স্বীকৃতি:</strong> {p.recognition}</p>}
      <ul lang="bn" className="font-bangla list-disc space-y-1 pl-5 text-sm text-muted-foreground">{p.notes.map((n) => <li key={n}>{n}</li>)}</ul>
      <p className="text-xs text-muted-foreground">
        Last checked {p.lastVerified}. Sources:{' '}
        {p.sourceUrls.map((u, i) => (<span key={u}>{i > 0 && ', '}<a className="inline-flex min-h-6 items-center underline" href={u} target="_blank" rel="noreferrer">{i === 0 ? 'Goethe-Institut exams' : 'free official practice material'}</a></span>))}
      </p>
    </Card>
  );
}

export function ExamFormat() {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">Goethe-Zertifikat A1, A2 and B1</h1>
      <p role="note" className="rounded-lg border border-border bg-accent-soft p-3 text-sm text-foreground">{EXAM_NOTICE}</p>
      <p className="text-sm">The Goethe-Institut exams test all four skills: Lesen (reading), Hören (listening), Schreiben (writing) and Sprechen (speaking). This course is not run by or linked to the Goethe-Institut. Our practice questions and mock papers are our own and only show the kind of task to expect.</p>
      <p lang="bn" className="font-bangla text-sm">জার্মান ভিসা বা বসবাসের অনুমতির জন্য কোন লেভেল লাগবে তা ভিসার ধরন ও আপনার পরিস্থিতির উপর নির্ভর করে। সব ভিসায় একই লেভেল লাগে না। সর্বশেষ তথ্য জার্মান দূতাবাস বা সংশ্লিষ্ট কর্তৃপক্ষের কাছ থেকে নিন।</p>
      {EXAM_LIST.map((p) => <Profile key={p.id} p={p} />)}
      <p className="text-sm text-muted-foreground">The A1 timings and points come from the official exam rules (Durchführungsbestimmungen, version of 1 September 2025). The A2 and B1 timings will be added once checked in their official rules.</p>
    </div>
  );
}
