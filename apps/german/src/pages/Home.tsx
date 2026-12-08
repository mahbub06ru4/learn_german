import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Target } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { EXAM_NOTICE } from '@/data/exam-config';
import { LESSONS } from '@/data/lessons';

export function Home() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <section className="space-y-4">
        <Badge>SkillDev Academy</Badge>
        <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
          German Mastery <span className="text-accent">180</span>
        </h1>
        <p lang="de" className="font-de text-2xl text-muted-foreground">Deutsch lernen, Prüfung bestehen, in Deutschland ankommen.</p>
        <p className="max-w-2xl text-lg text-muted-foreground">Learn German. Prepare for Goethe exams. Get ready for life in Germany.</p>
        <p lang="bn" className="font-bangla max-w-2xl text-muted-foreground">জার্মান ভাষা শিখুন। গ্যোটে পরীক্ষার প্রস্তুতি নিন। জার্মানিতে জীবনের জন্য তৈরি হোন।</p>
        <p className="max-w-2xl">
          A 180-day German course for Bangla speakers, from zero (A0) to B1: the alphabet and sounds first, then A1, A2 and B1 grammar and words in all four skills (Lesen, Hören, Schreiben, Sprechen), with preparation for the Goethe-Zertifikat A1, A2 and B1 and practical German for offices, work, housing and health. Explanations are in Bangla, with English.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/alphabet" className={buttonVariants({ variant: 'primary' })}>Start with the alphabet <ArrowRight className="ml-2 h-4 w-4" aria-hidden /></Link>
          <Link to="/curriculum" className={buttonVariants({ variant: 'outline' })}>See the 180-day plan</Link>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        <Card className="flex gap-3"><Clock className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
          <div><h2 className="font-semibold">45 to 90 minutes a day</h2><p className="text-sm text-muted-foreground">One lesson over two days, with a writing and a speaking task, weekly tests and a monthly assessment.</p></div></Card>
        <Card className="flex gap-3"><Target className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
          <div><h2 className="font-semibold">A0 to B1 is ambitious</h2><p className="text-sm text-muted-foreground">Many learners need longer for B1. Take the Goethe exam when your practice scores are steady, not on a fixed date.</p></div></Card>
      </section>

      <Card className="space-y-2" role="note" aria-label="Current status">
        <h2 className="font-semibold">Where this course stands</h2>
        <p className="text-sm">
          Being built step by step. Done: the alphabet page and {LESSONS.length} of the 58 full lessons. All content is a <strong>draft</strong> that still needs review by German and Bangla speakers. There are <strong>no native recordings yet</strong>: Listen buttons use your device&apos;s German voice and say so. Speaking practice records you so you can listen back; nothing scores your pronunciation.
        </p>
        <p className="text-sm text-muted-foreground">This course does not promise a pass, an official level, a job or a visa. Visa and residence rules are set by the German authorities and differ by case. {EXAM_NOTICE}</p>
      </Card>
    </div>
  );
}
