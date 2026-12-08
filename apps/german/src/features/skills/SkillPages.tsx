import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { planLesson } from '@/data/curriculum/plan';
import { LESSONS } from '@/data/lessons';
import { playSequence, stopAudio, useGermanVoice, type PlayResult } from '@/lib/audio';
import { usePrefs } from '@/lib/prefs-context';
import { De, Tr } from '@/features/lessons/show';
import { WritingTaskCard } from './WritingTask';
import { SpeakingTaskCard } from './SpeakingTask';

const name = (unit: number) => { const p = planLesson(unit); return p ? `Lesson ${unit}: ${p.titleDe} (${p.level})` : `Lesson ${unit}`; };

function LessonPicker({ unit, setUnit, id }: { unit: number; setUnit: (n: number) => void; id: string }) {
  return (
    <label htmlFor={id} className="block text-sm font-medium">Lesson
      <select id={id} className="mt-1 block min-h-11 w-full rounded-lg border border-border bg-card px-2" value={unit} onChange={(e) => setUnit(Number(e.target.value))}>
        {LESSONS.map((l) => <option key={l.id} value={l.unit}>{name(l.unit)}</option>)}
      </select>
    </label>
  );
}

const first = () => LESSONS[0]?.unit ?? 3;

export function WritingPage() {
  const [unit, setUnit] = useState(first);
  const lesson = LESSONS.find((l) => l.unit === unit);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Schreiben: writing practice</h1>
        <p className="text-muted-foreground">One guided task per lesson, from a short form at A1 to a formal email or an opinion at B1. Write your answer, count your words, check it against the list, then compare it with the model answer. Nothing marks your text automatically: if you can, ask a teacher to read it.</p>
        <p lang="bn" className="font-bangla text-sm">গ্যোটে পরীক্ষার Schreiben অংশে নির্দিষ্ট বিষয়ের সব পয়েন্টের উত্তর দিতে হয়। প্রতিটি পয়েন্ট লিখেছেন কিনা চেকলিস্ট দিয়ে মিলিয়ে নিন।</p>
        <Badge>Draft, needs review</Badge>
      </header>
      <LessonPicker unit={unit} setUnit={setUnit} id="w-lesson" />
      {lesson ? <WritingTaskCard key={lesson.id} task={lesson.writing} heading={name(lesson.unit)} level={2} /> : <p>No lessons written yet.</p>}
    </div>
  );
}

export function SpeakingPage() {
  const [unit, setUnit] = useState(first);
  const lesson = LESSONS.find((l) => l.unit === unit);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Sprechen: speaking practice</h1>
        <p className="text-muted-foreground">Read the task, record your answer, listen back and tick what you managed. Then compare with the sample answer and record again. There is no automatic pronunciation score: your own ear, and a teacher or partner if you have one, are the judge.</p>
        <p lang="bn" className="font-bangla text-sm">প্রতিদিন জোরে বলুন। নিজের রেকর্ডিং শুনে ভুল ধরা সবচেয়ে দ্রুত উন্নতির উপায়।</p>
        <Badge>Draft, needs review</Badge>
      </header>
      <LessonPicker unit={unit} setUnit={setUnit} id="s-lesson" />
      {lesson ? <SpeakingTaskCard key={lesson.id} task={lesson.speaking} heading={name(lesson.unit)} level={2} /> : <p>No lessons written yet.</p>}
    </div>
  );
}

export function ListeningPage() {
  const [unit, setUnit] = useState(first);
  const [shown, setShown] = useState<Record<string, boolean>>({});
  const [res, setRes] = useState<PlayResult | null>(null);
  const { prefs } = usePrefs();
  const hasVoice = useGermanVoice();
  const lesson = LESSONS.find((l) => l.unit === unit);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Hören: listening practice</h1>
        <p className="text-muted-foreground">Listen to each conversation first without reading. Then try to answer: who is speaking, where, and what do they want? Only then show the text and check.</p>
        <p className="text-sm" role="note">There are no native recordings yet. Conversations play with your device&apos;s German voice, which is synthetic and sounds less natural than real speakers.</p>
        <Badge>Draft, needs review</Badge>
      </header>
      <LessonPicker unit={unit} setUnit={(n) => { stopAudio(); setRes(null); setUnit(n); }} id="h-lesson" />
      {!hasVoice && <p role="note" className="text-sm">Audio unavailable on this device (no German voice). You can still read the conversations.</p>}
      {res === 'synthetic' && <p role="status" className="text-xs text-muted-foreground">Playing with a synthetic voice, not a native recording.</p>}
      {lesson?.dialogues.map((d) => {
        const open = !!shown[d.id];
        return (
          <Card key={d.id} className="space-y-2">
            <h2 className="font-semibold">{d.title}</h2>
            <div className="flex flex-wrap gap-2">
              {hasVoice && <>
                <button type="button" className="min-h-11 rounded-lg bg-primary px-4 font-medium text-primary-foreground" onClick={() => setRes(playSequence(d.lines.map((x) => x.de), prefs.audioRate))}>Play</button>
                <button type="button" className="min-h-11 rounded-lg border border-border bg-card px-4" onClick={() => setRes(playSequence(d.lines.map((x) => x.de), prefs.slowRate))}>Play slowly</button>
                <button type="button" className="min-h-11 rounded-lg border border-border bg-card px-4" onClick={() => stopAudio()}>Stop</button>
              </>}
              <button type="button" className="min-h-11 rounded-lg border border-border bg-card px-4" aria-expanded={open} onClick={() => setShown((s) => ({ ...s, [d.id]: !open }))}>{open ? 'Hide' : 'Show'} the text</button>
            </div>
            {open && <ul className="space-y-2">{d.lines.map((ln, n) => <li key={n}><span className="mr-2 text-sm font-semibold">{ln.speaker}</span><De>{ln.de}</De><Tr bn={ln.bn} en={ln.en} /></li>)}</ul>}
          </Card>
        );
      })}
    </div>
  );
}
