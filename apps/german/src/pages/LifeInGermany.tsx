import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { PLAN } from '@/data/curriculum/plan';
import { lessonByUnit } from '@/data/lessons';

// General language help for everyday situations. Not legal or immigration advice: rules change, so every topic points to official sources.

interface Term { de: string; bn: string; en: string; phrase: string; phraseBn: string }
interface Topic { title: string; bn: string; terms: Term[] }

const TOPICS: Topic[] = [
  { title: 'Offices and registration', bn: 'জার্মানিতে বাসা নেওয়ার পর ঠিকানা নিবন্ধন (Anmeldung) করতে হয়। সাধারণত Bürgeramt-এ আগে থেকে Termin (অ্যাপয়েন্টমেন্ট) নিতে হয়।',
    terms: [
      { de: 'die Anmeldung', bn: 'ঠিকানা নিবন্ধন', en: 'address registration', phrase: 'Ich möchte mich anmelden.', phraseBn: 'আমি ঠিকানা নিবন্ধন করতে চাই।' },
      { de: 'das Bürgeramt', bn: 'নাগরিক সেবা অফিস', en: 'citizens’ office', phrase: 'Wo ist das Bürgeramt?', phraseBn: 'নাগরিক সেবা অফিস কোথায়?' },
      { de: 'die Ausländerbehörde', bn: 'বিদেশি নাগরিক বিষয়ক অফিস', en: 'immigration office', phrase: 'Ich habe einen Termin bei der Ausländerbehörde.', phraseBn: 'বিদেশি নাগরিক অফিসে আমার অ্যাপয়েন্টমেন্ট আছে।' },
      { de: 'der Aufenthaltstitel', bn: 'বসবাসের অনুমতিপত্র', en: 'residence permit', phrase: 'Mein Aufenthaltstitel ist bis Mai gültig.', phraseBn: 'আমার বসবাসের অনুমতি মে পর্যন্ত বৈধ।' },
    ] },
  { title: 'Work', bn: 'চাকরির চুক্তি (Arbeitsvertrag) সই করার আগে ভালোভাবে পড়ুন। অসুস্থ হলে সাথে সাথে কর্মস্থলে জানাতে হয়।',
    terms: [
      { de: 'der Arbeitsvertrag', bn: 'চাকরির চুক্তি', en: 'employment contract', phrase: 'Ich unterschreibe den Arbeitsvertrag morgen.', phraseBn: 'আমি কাল চাকরির চুক্তি সই করব।' },
      { de: 'die Krankmeldung', bn: 'অসুস্থতার নোটিশ', en: 'sick note', phrase: 'Ich bin krank und schicke die Krankmeldung.', phraseBn: 'আমি অসুস্থ, অসুস্থতার নোটিশ পাঠাচ্ছি।' },
      { de: 'die Steuer-ID', bn: 'কর শনাক্তকরণ নম্বর', en: 'tax ID', phrase: 'Wie ist Ihre Steuer-ID?', phraseBn: 'আপনার কর শনাক্তকরণ নম্বর কত?' },
      { de: 'der Urlaub', bn: 'ছুটি', en: 'holiday, leave', phrase: 'Ich möchte im August Urlaub nehmen.', phraseBn: 'আমি আগস্টে ছুটি নিতে চাই।' },
    ] },
  { title: 'Housing', bn: 'ভাড়া বাসায় সাধারণত Hausordnung (বাড়ির নিয়ম) থাকে: রাতে শান্ত থাকা, ময়লা আলাদা করা ইত্যাদি।',
    terms: [
      { de: 'die Miete', bn: 'ভাড়া', en: 'rent', phrase: 'Die Miete kostet 600 Euro warm.', phraseBn: 'ভাড়া গরম পানি-হিটিং সহ ৬০০ ইউরো।' },
      { de: 'die Kaution', bn: 'জামানত', en: 'deposit', phrase: 'Wie hoch ist die Kaution?', phraseBn: 'জামানত কত?' },
      { de: 'der Vermieter', bn: 'বাড়িওয়ালা', en: 'landlord', phrase: 'Ich rufe den Vermieter an.', phraseBn: 'আমি বাড়িওয়ালাকে ফোন করব।' },
      { de: 'die Mülltrennung', bn: 'ময়লা আলাদা করা', en: 'waste sorting', phrase: 'Papier kommt in die blaue Tonne.', phraseBn: 'কাগজ নীল বিনে যায়।' },
    ] },
  { title: 'Health', bn: 'জার্মানিতে স্বাস্থ্যবীমা (Krankenversicherung) বাধ্যতামূলক। ডাক্তারের কাছে যেতে সাধারণত Termin লাগে; জরুরি অবস্থায় 112 নম্বরে ফোন করুন।',
    terms: [
      { de: 'die Krankenversicherung', bn: 'স্বাস্থ্যবীমা', en: 'health insurance', phrase: 'Hier ist meine Versicherungskarte.', phraseBn: 'এই যে আমার বীমা কার্ড।' },
      { de: 'die Hausarztpraxis', bn: 'পারিবারিক ডাক্তারের চেম্বার', en: 'GP practice', phrase: 'Ich brauche einen Termin beim Hausarzt.', phraseBn: 'পারিবারিক ডাক্তারের কাছে আমার একটা অ্যাপয়েন্টমেন্ট দরকার।' },
      { de: 'die Apotheke', bn: 'ফার্মেসি', en: 'pharmacy', phrase: 'Haben Sie etwas gegen Kopfschmerzen?', phraseBn: 'মাথাব্যথার জন্য কিছু আছে?' },
      { de: 'der Notruf', bn: 'জরুরি কল', en: 'emergency call', phrase: 'Bitte rufen Sie den Notruf, 112!', phraseBn: 'দয়া করে জরুরি নম্বর ১১২-তে ফোন করুন!' },
    ] },
];

const SOURCES: [string, string][] = [
  ['https://www.make-it-in-germany.com/en/', 'Make it in Germany (official portal of the German government for skilled workers)'],
  ['https://www.bamf.de/EN/', 'Federal Office for Migration and Refugees (BAMF): integration courses and residence'],
  ['https://dhaka.diplo.de/', 'German Embassy Dhaka: visas for applicants in Bangladesh'],
  ['https://www.goethe.de/de/spr/prf.html', 'Goethe-Institut: German exams'],
];

export function LifeInGermany() {
  const lifeLessons = PLAN.filter((p) => p.theme === 'Life in Germany');
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Life in Germany: practical German</h1>
        <p className="text-muted-foreground">Words and sentences for offices, work, housing and health. This page teaches language. It is general information, not legal or immigration advice.</p>
        <p lang="bn" className="font-bangla rounded-lg border border-border bg-accent-soft p-3 text-sm" role="note">
          সব ভিসা বা অনুমতির জন্য একই জার্মান লেভেল লাগে না। কোন লেভেল লাগবে তা ভিসার ধরন, পেশা ও আপনার পরিস্থিতির উপর নির্ভর করে, আর নিয়ম বদলাতে পারে। সিদ্ধান্ত নেওয়ার আগে নিচের সরকারি সূত্র বা জার্মান দূতাবাসে যাচাই করুন।
        </p>
        <Badge>Draft, needs review</Badge>
      </header>
      {TOPICS.map((t) => (
        <Card key={t.title} className="space-y-2">
          <h2 className="text-lg font-semibold">{t.title}</h2>
          <p lang="bn" className="font-bangla text-sm">{t.bn}</p>
          <ul className="space-y-2">
            {t.terms.map((x) => (
              <li key={x.de} className="rounded-lg border border-border p-2 text-sm">
                <p><span lang="de" className="font-de text-base font-semibold">{x.de}</span> · <span lang="bn" className="font-bangla">{x.bn}</span> · <span className="text-muted-foreground">{x.en}</span></p>
                <p><span lang="de" className="font-de">{x.phrase}</span> <span lang="bn" className="font-bangla text-muted-foreground">({x.phraseBn})</span></p>
              </li>
            ))}
          </ul>
        </Card>
      ))}
      <Card className="space-y-2">
        <h2 className="text-lg font-semibold">Lessons on life in Germany</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          {lifeLessons.map((p) => <li key={p.n}>{lessonByUnit(p.n) ? <Link className="text-primary underline" to={`/lesson/${p.n}`}>Lesson {p.n}: {p.titleDe}</Link> : <span>Lesson {p.n}: {p.titleDe} (not written yet)</span>} <span className="text-muted-foreground">({p.level}, {p.titleEn})</span></li>)}
        </ul>
      </Card>
      <Card className="space-y-2">
        <h2 className="text-lg font-semibold">Official sources</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm">{SOURCES.map(([u, t]) => <li key={u}><a className="underline" href={u} target="_blank" rel="noreferrer">{t}</a></li>)}</ul>
        <p className="text-xs text-muted-foreground">Links listed on 2026-12-08. Rules and procedures change: always read the current official page.</p>
      </Card>
    </div>
  );
}
