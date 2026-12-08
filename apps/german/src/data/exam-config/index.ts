import type { ExamProfile } from '@/types/content';

const PRF = 'https://www.goethe.de/de/spr/prf.html';

/**
 * Goethe-Zertifikat profiles. Only A1 timings and points come from the official
 * Durchführungsbestimmungen (version dated 1 September 2025). A2 and B1 list the
 * four parts and recognition notes; their timings are pending verification.
 */
export const GOETHE_A1: ExamProfile = {
  id: 'goethe-a1',
  name: 'Goethe-Zertifikat A1: Start Deutsch 1',
  level: 'A1',
  lastVerified: '2026-12-08',
  verified: true,
  sourceUrls: [PRF, 'https://www.goethe.de/de/spr/prf/ueb/pa1.html'],
  sections: [
    { id: 'hoeren', name: 'Hören', parts: 3, minutes: 20, points: 15, whatItTests: 'ছোট ঘোষণা, ফোন মেসেজ ও কথোপকথন থেকে তথ্য বোঝা' },
    { id: 'lesen', name: 'Lesen', parts: 3, minutes: 25, points: 15, whatItTests: 'ছোট চিঠি, বিজ্ঞাপন ও নোটিশ থেকে তথ্য খোঁজা' },
    { id: 'schreiben', name: 'Schreiben', parts: 2, minutes: 20, points: 15, whatItTests: 'Teil 1: ফর্ম পূরণ (5 পয়েন্ট)। Teil 2: ছোট বার্তা লেখা (10 পয়েন্ট)' },
    { id: 'sprechen', name: 'Sprechen', parts: 3, minutes: 15, points: 15, whatItTests: 'Teil 1: নিজের পরিচয়, বানান ও সংখ্যা। Teil 2: প্রশ্ন করা ও উত্তর দেওয়া। Teil 3: অনুরোধ করা ও সাড়া দেওয়া' },
  ],
  writtenMinutes: 65,
  passRule: 'প্রতিটি অংশের পয়েন্ট × 1.66, মোট 100 (লিখিত 75, মৌখিক 25)। পাস: সব অংশ দিয়ে কমপক্ষে 60 পয়েন্ট।',
  modular: false,
  recognition: 'স্বামী/স্ত্রীর কাছে যাওয়ার ভিসায় (Ehegattennachzug) সাধারণত A1 জার্মানের প্রমাণ চাওয়া হয়। আপনার ক্ষেত্রে কী লাগবে তা জার্মান দূতাবাসে যাচাই করুন।',
  notes: [
    'লিখিত পরীক্ষা 65 মিনিট, বিরতি ছাড়া। প্রস্তাবিত ক্রম: Hören, Lesen, Schreiben।',
    'Sprechen সর্বোচ্চ 4 জনের দলে, প্রস্তুতির সময় ছাড়া, প্রায় 15 মিনিট।',
    'গ্রেড: 100–90 sehr gut, 89–80 gut, 79–70 befriedigend, 69–60 ausreichend, 59–0 nicht bestanden।',
    'আংশিক পুনঃপরীক্ষা নেই: ফেল করলে পুরো পরীক্ষা আবার দিতে হয়।',
  ],
};

export const GOETHE_A2: ExamProfile = {
  id: 'goethe-a2',
  name: 'Goethe-Zertifikat A2',
  level: 'A2',
  lastVerified: '2026-12-08',
  verified: false,
  sourceUrls: [PRF, 'https://www.goethe.de/de/spr/prf/ueb/pa2.html'],
  sections: [
    { id: 'hoeren', name: 'Hören', parts: null, minutes: null, points: null, whatItTests: 'দৈনন্দিন কথোপকথন, রেডিও ও ঘোষণা বোঝা' },
    { id: 'lesen', name: 'Lesen', parts: null, minutes: null, points: null, whatItTests: 'ছোট লেখা, ইমেইল ও তথ্যপত্র বোঝা' },
    { id: 'schreiben', name: 'Schreiben', parts: null, minutes: null, points: null, whatItTests: 'ছোট বার্তা ও ইমেইল লেখা' },
    { id: 'sprechen', name: 'Sprechen', parts: null, minutes: null, points: null, whatItTests: 'নিজের জীবন নিয়ে কথা বলা ও একসাথে কিছু পরিকল্পনা করা' },
  ],
  writtenMinutes: null,
  passRule: null,
  modular: false,
  recognition: null,
  notes: ['সময় ও পয়েন্ট এখনো যাচাই হয়নি। goethe.de-তে সর্বশেষ Durchführungsbestimmungen দেখুন।'],
};

export const GOETHE_B1: ExamProfile = {
  id: 'goethe-b1',
  name: 'Goethe-Zertifikat B1',
  level: 'B1',
  lastVerified: '2026-12-08',
  verified: false,
  sourceUrls: [PRF, 'https://www.goethe.de/de/spr/prf/ueb/pb1.html'],
  sections: [
    { id: 'lesen', name: 'Lesen', parts: null, minutes: null, points: null, whatItTests: 'সংবাদ, ব্লগ, বিজ্ঞাপন ও নিয়মকানুন বোঝা' },
    { id: 'hoeren', name: 'Hören', parts: null, minutes: null, points: null, whatItTests: 'ঘোষণা, সাক্ষাৎকার ও আলোচনা বোঝা' },
    { id: 'schreiben', name: 'Schreiben', parts: null, minutes: null, points: null, whatItTests: 'ব্যক্তিগত ও আনুষ্ঠানিক ইমেইল, মতামত লেখা' },
    { id: 'sprechen', name: 'Sprechen', parts: null, minutes: null, points: null, whatItTests: 'একসাথে পরিকল্পনা, একটি বিষয় উপস্থাপন ও আলোচনা' },
  ],
  writtenMinutes: null,
  passRule: null,
  modular: true,
  recognition: 'B1 সার্টিফিকেট স্থায়ী বসবাসের অনুমতি (Niederlassungserlaubnis) ও নাগরিকত্বের (Einbürgerung) জন্য স্বীকৃত। নিয়ম বদলাতে পারে, কর্তৃপক্ষের কাছে যাচাই করুন।',
  notes: [
    'B1 মডিউলার: চারটি অংশ আলাদাভাবে বা একসাথে দেওয়া যায়।',
    'সময় ও পয়েন্ট এখনো যাচাই হয়নি। goethe.de-তে সর্বশেষ Durchführungsbestimmungen দেখুন।',
  ],
};

export const EXAM_PROFILES = { a1: GOETHE_A1, a2: GOETHE_A2, b1: GOETHE_B1 };
export const EXAM_LIST: ExamProfile[] = [GOETHE_A1, GOETHE_A2, GOETHE_B1];
export const EXAM_NOTICE =
  'Exam rules can change. Always check the latest official Goethe-Institut pages (goethe.de). Our practice questions are original, not official.';
export const ORIGINAL_LABEL = 'Original Practice Question — Not an Official Goethe-Institut Question.';

/** Problems with an exam profile; used by tests and by the validator script. */
export function validateProfile(p: ExamProfile): string[] {
  const out: string[] = [];
  if (p.verified) {
    const written = p.sections.filter((s) => s.id !== 'sprechen').map((s) => s.minutes);
    if (written.some((m) => m === null)) out.push(`${p.id}: verified profile has missing minutes`);
    else if (written.reduce<number>((a, b) => a + (b ?? 0), 0) !== p.writtenMinutes) out.push(`${p.id}: written minutes do not add up to ${p.writtenMinutes}`);
    if (!p.passRule) out.push(`${p.id}: verified profile needs a pass rule`);
  }
  if (p.sections.length !== 4) out.push(`${p.id}: must list all four parts`);
  if (!p.sourceUrls.length) out.push(`${p.id}: no official source url`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.lastVerified)) out.push(`${p.id}: lastVerified must be an ISO date`);
  return out;
}
