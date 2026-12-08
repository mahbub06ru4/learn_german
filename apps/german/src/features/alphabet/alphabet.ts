import type { ExamQuestion } from '@/types/content';
import { seededShuffle } from '@/features/assess/sets';

// Alphabet and sound data written for this course. Bangla guides are approximate learning aids,
// not a replacement for hearing German.

export interface Letter { l: string; name: string; bn: string; word: string; wordBn: string }

export const LETTERS: Letter[] = [
  { l: 'A', name: 'a', bn: 'আ', word: 'Apfel', wordBn: 'আপেল' },
  { l: 'B', name: 'be', bn: 'বে', word: 'Brot', wordBn: 'রুটি' },
  { l: 'C', name: 'ce', bn: 'ৎসে', word: 'Computer', wordBn: 'কম্পিউটার' },
  { l: 'D', name: 'de', bn: 'দে', word: 'Dach', wordBn: 'ছাদ' },
  { l: 'E', name: 'e', bn: 'এ', word: 'Essen', wordBn: 'খাবার' },
  { l: 'F', name: 'ef', bn: 'এফ', word: 'Fisch', wordBn: 'মাছ' },
  { l: 'G', name: 'ge', bn: 'গে', word: 'Garten', wordBn: 'বাগান' },
  { l: 'H', name: 'ha', bn: 'হা', word: 'Haus', wordBn: 'বাড়ি' },
  { l: 'I', name: 'i', bn: 'ই', word: 'Igel', wordBn: 'সজারু' },
  { l: 'J', name: 'jot', bn: 'ইয়ট', word: 'Jahr', wordBn: 'বছর' },
  { l: 'K', name: 'ka', bn: 'কা', word: 'Kind', wordBn: 'শিশু' },
  { l: 'L', name: 'el', bn: 'এল', word: 'Lampe', wordBn: 'বাতি' },
  { l: 'M', name: 'em', bn: 'এম', word: 'Mutter', wordBn: 'মা' },
  { l: 'N', name: 'en', bn: 'এন', word: 'Name', wordBn: 'নাম' },
  { l: 'O', name: 'o', bn: 'ও', word: 'Obst', wordBn: 'ফল' },
  { l: 'P', name: 'pe', bn: 'পে', word: 'Post', wordBn: 'ডাকঘর' },
  { l: 'Q', name: 'ku', bn: 'কু', word: 'Quittung', wordBn: 'রসিদ' },
  { l: 'R', name: 'er', bn: 'এর', word: 'Reis', wordBn: 'ভাত / চাল' },
  { l: 'S', name: 'es', bn: 'এস', word: 'Sonne', wordBn: 'সূর্য' },
  { l: 'T', name: 'te', bn: 'তে', word: 'Tisch', wordBn: 'টেবিল' },
  { l: 'U', name: 'u', bn: 'উ', word: 'Uhr', wordBn: 'ঘড়ি' },
  { l: 'V', name: 'vau', bn: 'ফাউ', word: 'Vater', wordBn: 'বাবা' },
  { l: 'W', name: 'we', bn: 'ভে', word: 'Wasser', wordBn: 'পানি' },
  { l: 'X', name: 'ix', bn: 'ইক্স', word: 'Taxi', wordBn: 'ট্যাক্সি' },
  { l: 'Y', name: 'ypsilon', bn: 'ইউপসিলন', word: 'Yoga', wordBn: 'যোগব্যায়াম' },
  { l: 'Z', name: 'zett', bn: 'ৎসেট', word: 'Zeit', wordBn: 'সময়' },
  { l: 'Ä', name: 'ä', bn: 'এ (খোলা)', word: 'Käse', wordBn: 'পনির' },
  { l: 'Ö', name: 'ö', bn: 'ঠোঁট গোল করে এ', word: 'Öl', wordBn: 'তেল' },
  { l: 'Ü', name: 'ü', bn: 'ঠোঁট গোল করে ই', word: 'Tür', wordBn: 'দরজা' },
  { l: 'ß', name: 'eszett', bn: 'এস-ৎসেট (= ss)', word: 'Straße', wordBn: 'রাস্তা' },
];

export interface Sound { spelling: string; bn: string; en: string; words: { de: string; bn: string }[] }

export const SOUNDS: Sound[] = [
  { spelling: 'ei', bn: '"আই" এর মতো', en: 'like "eye"', words: [{ de: 'drei', bn: 'তিন' }, { de: 'Wein', bn: 'ওয়াইন' }] },
  { spelling: 'ie', bn: 'লম্বা "ঈ"', en: 'a long "ee"', words: [{ de: 'vier', bn: 'চার' }, { de: 'Liebe', bn: 'ভালোবাসা' }] },
  { spelling: 'eu / äu', bn: '"অয়" এর মতো', en: 'like "oy"', words: [{ de: 'heute', bn: 'আজ' }, { de: 'Häuser', bn: 'বাড়িগুলো' }] },
  { spelling: 'au', bn: '"আউ" এর মতো', en: 'like "ow" in "now"', words: [{ de: 'Frau', bn: 'নারী' }, { de: 'Haus', bn: 'বাড়ি' }] },
  { spelling: 'sch', bn: '"শ"', en: 'like "sh"', words: [{ de: 'Schule', bn: 'স্কুল' }, { de: 'Tisch', bn: 'টেবিল' }] },
  { spelling: 'ch (after a, o, u)', bn: 'গলার ভেতর থেকে "খ"', en: 'a rough sound in the throat', words: [{ de: 'Buch', bn: 'বই' }, { de: 'acht', bn: 'আট' }] },
  { spelling: 'ch (after e, i)', bn: 'নরম "হ্য" (জিভ উপরে)', en: 'a soft hiss, tongue high', words: [{ de: 'ich', bn: 'আমি' }, { de: 'Milch', bn: 'দুধ' }] },
  { spelling: 'sp / st (at the start)', bn: '"শপ" / "শট"', en: 'like "shp" / "sht"', words: [{ de: 'Sport', bn: 'খেলাধুলা' }, { de: 'Stadt', bn: 'শহর' }] },
  { spelling: 'w', bn: '"ভ" (ইংরেজি v-এর মতো)', en: 'like English "v"', words: [{ de: 'Wasser', bn: 'পানি' }, { de: 'wie', bn: 'কীভাবে' }] },
  { spelling: 'v', bn: 'সাধারণত "ফ"', en: 'usually like "f"', words: [{ de: 'Vater', bn: 'বাবা' }, { de: 'viel', bn: 'অনেক' }] },
  { spelling: 'z', bn: '"ৎস"', en: 'like "ts"', words: [{ de: 'zehn', bn: 'দশ' }, { de: 'Zug', bn: 'ট্রেন' }] },
  { spelling: 'j', bn: '"ইয়"', en: 'like "y"', words: [{ de: 'ja', bn: 'হ্যাঁ' }, { de: 'Junge', bn: 'ছেলে' }] },
  { spelling: 's (before a vowel)', bn: '"য" (ইংরেজি z-এর মতো)', en: 'like English "z"', words: [{ de: 'Sonne', bn: 'সূর্য' }, { de: 'sieben', bn: 'সাত' }] },
  { spelling: '-er (at the end)', bn: 'হালকা "আ"', en: 'a light "a"', words: [{ de: 'Lehrer', bn: 'শিক্ষক' }, { de: 'Wasser', bn: 'পানি' }] },
  { spelling: 'h (after a vowel)', bn: 'উচ্চারণ হয় না, স্বর লম্বা হয়', en: 'silent; makes the vowel long', words: [{ de: 'Uhr', bn: 'ঘড়ি' }, { de: 'Bahn', bn: 'রেল' }] },
  { spelling: 'r', bn: 'গলার পেছন থেকে হালকা "র"', en: 'made at the back of the throat', words: [{ de: 'rot', bn: 'লাল' }, { de: 'Brot', bn: 'রুটি' }] },
];

const base = { imageId: null, audioId: null, difficulty: 1 as const, unitId: null, origin: 'practice' as const, source: { sourceId: 'original', kind: 'original' as const }, verification: 'draft' as const };

/** An alphabet check: letter names and key sounds. Original practice questions. */
export function alphabetCheck(seed: string, size = 20): ExamQuestion[] {
  const letterQs: ExamQuestion[] = LETTERS.map((x) => {
    const wrong = seededShuffle(LETTERS.filter((y) => y.l !== x.l), `${seed}-${x.l}`).slice(0, 3).map((y) => y.name);
    const opts = seededShuffle([x.name, ...wrong], `${seed}-o${x.l}`) as [string, string, string, string];
    return {
      ...base, id: `abc-${x.l}`, skill: 'alphabet', category: 'alphabet', prompt: `How do you say the letter ${x.l} when you spell?`,
      options: opts, answerIndex: opts.indexOf(x.name) as 0 | 1 | 2 | 3,
      explanationBn: `${x.l} বানান করার সময় বলা হয় "${x.name}" (বাংলায় প্রায় "${x.bn}")।`, explanationEn: `${x.l} is called "${x.name}".`,
    };
  });
  const soundQs: ExamQuestion[] = SOUNDS.map((s, i) => {
    const wrong = seededShuffle(SOUNDS.filter((t) => t.bn !== s.bn), `${seed}-s${i}`).slice(0, 3).map((t) => t.bn);
    const opts = seededShuffle([s.bn, ...wrong], `${seed}-so${i}`) as [string, string, string, string];
    return {
      ...base, id: `abc-s${i}`, skill: 'alphabet', category: 'sounds', prompt: `How does "${s.spelling}" sound in "${s.words[0].de}"?`,
      options: opts, answerIndex: opts.indexOf(s.bn) as 0 | 1 | 2 | 3,
      explanationBn: `"${s.spelling}" এর উচ্চারণ: ${s.bn}। যেমন ${s.words.map((w) => w.de).join(', ')}।`, explanationEn: `"${s.spelling}" sounds ${s.en}.`,
    };
  });
  return seededShuffle([...letterQs, ...soundQs], seed).slice(0, size);
}
