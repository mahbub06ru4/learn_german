import { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Speak } from '@/components/Speak';
import type { SpeakingTask } from '@/data/lessons/types';
import { De } from '@/features/lessons/show';

const canRecord = () => typeof window !== 'undefined' && typeof window.MediaRecorder !== 'undefined' && !!navigator.mediaDevices?.getUserMedia;

/** Record yourself, play it back, retake. The recording stays in memory on this page only and is never uploaded or scored. */
export function Recorder({ label }: { label: string }) {
  const [state, setState] = useState<'idle' | 'recording' | 'done' | 'denied'>('idle');
  const [url, setUrl] = useState<string | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); rec.current?.stream.getTracks().forEach((t) => t.stop()); }, [url]);
  if (!canRecord()) return <p className="text-sm text-muted-foreground" role="note">Recording is not available in this browser. Say your answer aloud, or record it with your phone&apos;s voice recorder.</p>;
  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream);
      chunks.current = [];
      r.ondataavailable = (e) => { if (e.data.size) chunks.current.push(e.data); };
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (url) URL.revokeObjectURL(url);
        setUrl(URL.createObjectURL(new Blob(chunks.current, { type: r.mimeType })));
        setState('done');
      };
      rec.current = r;
      r.start();
      setState('recording');
    } catch { setState('denied'); }
  };
  const stop = () => rec.current?.state === 'recording' && rec.current.stop();
  const btn = 'min-h-11 rounded-lg px-4 font-medium';
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {state !== 'recording'
          ? <button type="button" className={`${btn} bg-primary text-primary-foreground`} onClick={start} aria-label={`${state === 'done' ? 'Record again' : 'Record'}: ${label}`}>{state === 'done' ? 'Retake' : 'Record'}</button>
          : <button type="button" className={`${btn} bg-accent text-white`} onClick={stop} aria-label={`Stop recording: ${label}`}>Stop</button>}
      </div>
      <p role="status" aria-live="polite" className="text-sm">{state === 'recording' ? 'Recording… speak now.' : state === 'denied' ? 'The microphone was blocked. Allow it in the browser settings to record.' : ''}</p>
      {url && state === 'done' && <audio controls src={url} className="w-full" aria-label={`Your recording: ${label}`} />}
      <p className="text-xs text-muted-foreground">Your recording stays on this page and is deleted when you leave. Nothing is uploaded and nothing scores your pronunciation.</p>
    </div>
  );
}

export function SpeakingTaskCard({ task, heading = 'Sprechen: speaking task' , level = 3 }: { task: SpeakingTask; heading?: string; level?: 2 | 3 }) {
  const [showSample, setShowSample] = useState(false);
  const [checked, setChecked] = useState<boolean[]>(() => task.checklist.map(() => false));
  return (
    <Card className="space-y-3">
      {level === 2 ? <h2 className="font-semibold">{heading}</h2> : <h3 className="font-semibold">{heading}</h3>}
      <p><De className="text-lg">{task.promptDe}</De> <Speak text={task.promptDe} /></p>
      <p lang="bn" className="font-bangla text-sm">{task.promptBn}</p>
      <Recorder label={task.promptDe} />
      <fieldset className="space-y-1 text-sm">
        <legend className="font-medium">Listen back and check yourself</legend>
        {task.checklist.map((c, i) => (
          <label key={c} className="flex min-h-11 items-center gap-2">
            <input type="checkbox" className="h-5 w-5" checked={checked[i]} onChange={() => setChecked((a) => a.map((v, k) => (k === i ? !v : v)))} />
            <span>{c}</span>
          </label>
        ))}
      </fieldset>
      <button type="button" className="min-h-11 rounded-lg border border-border bg-card px-4 font-medium" aria-expanded={showSample} onClick={() => setShowSample((v) => !v)}>{showSample ? 'Hide' : 'Show'} a sample answer</button>
      {showSample && <p className="rounded-lg border border-border p-3"><De>{task.sample}</De> <Speak text={task.sample} label="sample answer" /></p>}
    </Card>
  );
}
