import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import type { WritingTask } from '@/data/lessons/types';
import { De } from '@/features/lessons/show';

const KEY = (id: string) => `gm180:writing:${id}`;
export const countWords = (s: string) => s.split(/\s+/).filter((w) => /[A-Za-zÄÖÜäöüß0-9]/.test(w)).length;

/** A guided writing task: the draft is saved only in this browser. The model answer stays hidden until asked for. No automatic marking. */
export function WritingTaskCard({ task, heading = 'Schreiben: writing task' , level = 3 }: { task: WritingTask; heading?: string; level?: 2 | 3 }) {
  const [text, setText] = useState(() => (typeof localStorage !== 'undefined' ? localStorage.getItem(KEY(task.id)) ?? '' : ''));
  const [checked, setChecked] = useState<boolean[]>(() => task.checklist.map(() => false));
  const [showModel, setShowModel] = useState(false);
  useEffect(() => { try { localStorage.setItem(KEY(task.id), text); } catch { /* storage full or blocked */ } }, [task.id, text]);
  const n = countWords(text);
  const inRange = n >= task.minWords && n <= task.maxWords;
  const id = `w-${task.id}`;
  return (
    <Card className="space-y-3">
      {level === 2 ? <h2 className="font-semibold">{heading}</h2> : <h3 className="font-semibold">{heading}</h3>}
      <p lang="bn" className="font-bangla">{task.taskBn}</p>
      <p className="text-sm text-muted-foreground">{task.taskEn} ({task.minWords} to {task.maxWords} words)</p>
      <div className="text-sm"><strong>Useful phrases:</strong>
        <ul className="mt-1 flex flex-wrap gap-2">{task.usefulPhrases.map((p) => <li key={p} className="rounded border border-border px-2 py-1"><De>{p}</De></li>)}</ul>
      </div>
      <label htmlFor={id} className="block text-sm font-medium">Your answer (saved only in this browser)</label>
      <textarea id={id} lang="de" spellCheck={false} className="font-de min-h-40 w-full rounded-lg border border-border bg-background p-2" value={text} onChange={(e) => setText(e.target.value)} />
      <p className="text-sm" role="status" aria-live="polite">{n} {n === 1 ? 'word' : 'words'}{n > 0 && (inRange ? ' · within the word range' : n < task.minWords ? ` · write at least ${task.minWords}` : ` · try to keep it under ${task.maxWords}`)}</p>
      <fieldset className="space-y-1 text-sm">
        <legend className="font-medium">Check your text yourself</legend>
        {task.checklist.map((c, i) => (
          <label key={c} className="flex min-h-11 items-center gap-2">
            <input type="checkbox" className="h-5 w-5" checked={checked[i]} onChange={() => setChecked((a) => a.map((v, k) => (k === i ? !v : v)))} />
            <span>{c}</span>
          </label>
        ))}
      </fieldset>
      <button type="button" className="min-h-11 rounded-lg border border-border bg-card px-4 font-medium" aria-expanded={showModel} onClick={() => setShowModel((v) => !v)}>{showModel ? 'Hide' : 'Show'} the model answer</button>
      {showModel && <div className="rounded-lg border border-border p-3"><p className="text-xs text-muted-foreground">One possible answer. Yours can be different and still good.</p><p lang="de" className="font-de whitespace-pre-line">{task.model}</p></div>}
    </Card>
  );
}
