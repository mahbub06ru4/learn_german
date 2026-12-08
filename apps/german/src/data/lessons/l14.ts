import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l14';
export const l14: Lesson = {
  id: U, unit: 14,
  objectives: ["সপ্তাহের দিন ও মাসের নাম বলতে পারব।", "am, um, im দিয়ে সময় বলতে পারব।", "তারিখ বলতে ও অ্যাপয়েন্টমেন্ট ঠিক করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "der Termin", "die Termine", "ডেয়ার টের্মিন", 'noun', "অ্যাপয়েন্টমেন্ট", "appointment", "appointments", ["Ich habe morgen einen Termin beim Arzt.", "কাল আমার ডাক্তারের কাছে অ্যাপয়েন্টমেন্ট আছে।", "I have a doctor's appointment tomorrow."]),
    vocab(U, 2, "der Montag", "die Montage", "ডেয়ার মোনটাক", 'noun', "সোমবার", "Monday", "days", ["Am Montag habe ich Kurs.", "সোমবার আমার কোর্স আছে।", "On Monday I have class."]),
    vocab(U, 3, "der Freitag", "die Freitage", "ডেয়ার ফ্রাইটাক", 'noun', "শুক্রবার", "Friday", "days", ["Am Freitag gehe ich in die Moschee.", "শুক্রবার আমি মসজিদে যাই।", "On Friday I go to the mosque."]),
    vocab(U, 4, "das Wochenende", "die Wochenenden", "ডাস ভখেনএন্ডে", 'noun', "সপ্তাহান্ত", "weekend", "days", ["Am Wochenende arbeite ich nicht.", "সপ্তাহান্তে আমি কাজ করি না।", "At the weekend I do not work."]),
    vocab(U, 5, "der Monat", "die Monate", "ডেয়ার মোনাট", 'noun', "মাস", "month", "time", ["Der Kurs dauert sechs Monate.", "কোর্সটি ছয় মাস চলে।", "The course lasts six months."]),
    vocab(U, 6, "der Januar", "–", "ডেয়ার ইয়ানুয়ার", 'noun', "জানুয়ারি", "January", "months", ["Im Januar ist es kalt.", "জানুয়ারিতে ঠান্ডা থাকে।", "It is cold in January."]),
    vocab(U, 7, "das Datum", "die Daten", "ডাস ডাটুম", 'noun', "তারিখ", "date", "time", ["Welches Datum ist heute?", "আজ কত তারিখ?", "What is the date today?"]),
    vocab(U, 8, "der Geburtstag", "die Geburtstage", "ডেয়ার গেবুর্টসটাক", 'noun', "জন্মদিন", "birthday", "time", ["Mein Geburtstag ist am zweiten März.", "আমার জন্মদিন দোসরা মার্চ।", "My birthday is on the second of March."]),
    vocab(U, 9, "heute", "–", "হয়টে", 'other', "আজ", "today", "time", ["Heute ist Dienstag.", "আজ মঙ্গলবার।", "Today is Tuesday."]),
    vocab(U, 10, "morgen", "–", "মরগেন", 'other', "আগামীকাল", "tomorrow", "time", ["Morgen habe ich frei.", "কাল আমার ছুটি।", "Tomorrow I am off."]),
    vocab(U, 11, "passen", "es passt", "পাসেন", 'verb', "সুবিধাজনক হওয়া, মানানো", "to suit, fit", "appointments", ["Passt Ihnen Donnerstag?", "বৃহস্পতিবার কি আপনার সুবিধা হবে?", "Does Thursday suit you?"]),
  ],
  grammar: [
    grammar(U, 1, { name: "am, um, im", form: "am + Tag/Datum (am Montag, am 3. Mai) / um + Uhrzeit (um 9 Uhr) / im + Monat/Jahreszeit (im Mai, im Winter)", bn: "দিন ও তারিখের আগে am, ঘড়ির সময়ের আগে um, মাস ও ঋতুর আগে im। একসাথে: Am Montag um 9 Uhr।", en: "Use am with days and dates, um with clock times, im with months and seasons.", whenToUse: "Appointments, schedules, birthdays.",
      examples: [{ de: "Der Termin ist am Mittwoch um zehn Uhr.", bn: "অ্যাপয়েন্টমেন্ট বুধবার দশটায়।", en: "The appointment is on Wednesday at ten.", kind: 'positive' }, { de: "Im August habe ich keinen Urlaub.", bn: "আগস্টে আমার ছুটি নেই।", en: "I have no holiday in August.", kind: 'negative' }, { de: "Haben Sie am Freitag Zeit?", bn: "শুক্রবার আপনার সময় হবে?", en: "Are you free on Friday?", kind: 'question' }],
      commonMistakes: ["im Montag (হবে am)", "am 9 Uhr (হবে um)"] }),
    grammar(U, 2, { name: "Datum mit Ordinalzahlen", form: "der erste, zweite, dritte, vierte ... neunzehnte / zwanzigste; am ersten Mai; geschrieben: am 1. Mai", bn: "তারিখে ক্রমবাচক সংখ্যা ব্যবহার হয়। ১৯ পর্যন্ত -te, ২০ থেকে -ste। ব্যতিক্রম: erste, dritte, siebte। লেখায় সংখ্যার পরে বিন্দু: 3. Mai। am-এর পরে শেষে -n: am dritten Mai।", en: "Dates use ordinal numbers: -te up to 19, -ste from 20. Irregular: erste, dritte, siebte. Written with a dot: 3. Mai. After am add -n: am dritten Mai.", whenToUse: "Dates, birthdays, deadlines on letters.",
      examples: [{ de: "Heute ist der zwanzigste Februar.", bn: "আজ ফেব্রুয়ারির বিশ তারিখ।", en: "Today is the twentieth of February.", kind: 'positive' }, { de: "Der Termin ist nicht am ersten, er ist am dritten Juni.", bn: "অ্যাপয়েন্টমেন্ট এক তারিখে নয়, জুনের তিন তারিখে।", en: "The appointment is not on the first, it is on the third of June.", kind: 'negative' }, { de: "Ist dein Geburtstag am siebten April?", bn: "তোমার জন্মদিন কি সাতই এপ্রিল?", en: "Is your birthday on the seventh of April?", kind: 'question' }],
      commonMistakes: ["am drei Mai (হবে am dritten Mai)", "লেখায় বিন্দু বাদ দেওয়া"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ফোনে অ্যাপয়েন্টমেন্ট", lines: [{ speaker: "Praxis", de: "Praxis Dr. Klein, guten Tag.", bn: "ডা. ক্লাইনের চেম্বার, শুভ দিন।", en: "Dr Klein's practice, hello." }, { speaker: "Rahim", de: "Guten Tag, ich möchte einen Termin, bitte.", bn: "শুভ দিন, আমি একটা অ্যাপয়েন্টমেন্ট চাই।", en: "Hello, I would like an appointment, please." }, { speaker: "Praxis", de: "Passt Ihnen Donnerstag, der zwölfte, um halb zehn?", bn: "বৃহস্পতিবার বারো তারিখ সাড়ে নয়টায় কি সুবিধা হবে?", en: "Does Thursday the twelfth at half past nine suit you?" }, { speaker: "Rahim", de: "Ja, das passt gut. Vielen Dank!", bn: "হ্যাঁ, ঠিক আছে। অনেক ধন্যবাদ!", en: "Yes, that is fine. Thank you very much!" }] },
    { id: 'd2', title: "জন্মদিন", lines: [{ speaker: "Lena", de: "Wann hast du Geburtstag?", bn: "তোমার জন্মদিন কবে?", en: "When is your birthday?" }, { speaker: "Nadia", de: "Am fünfzehnten Oktober. Und du?", bn: "পনেরোই অক্টোবর। আর তোমার?", en: "On the fifteenth of October. And yours?" }, { speaker: "Lena", de: "Im März, am dritten.", bn: "মার্চে, তিন তারিখে।", en: "In March, on the third." }, { speaker: "Nadia", de: "Oh, das ist bald!", bn: "ও, সেটা তো সামনেই!", en: "Oh, that is soon!" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "am-um-im", "Complete: ___ Montag habe ich Kurs.", ["Am", "Um", "Im", "An"], 0, "দিনের আগে am।", "am with days."),
    mcq(U, 2, 'grammar', "am-um-im", "Complete: Mein Geburtstag ist ___ Mai.", ["im", "am", "um", "in den"], 0, "মাসের আগে im।", "im with months."),
    mcq(U, 3, 'grammar', "dates", "How do you say \"on the 3rd of June\"?", ["am dritten Juni", "am drei Juni", "im dritten Juni", "um dritten Juni"], 0, "তারিখে ক্রমবাচক: am dritten Juni।", "Use the ordinal: am dritten Juni."),
    mcq(U, 4, 'grammar', "dates", "\"der 20. März\" is read:", ["der zwanzigste März", "der zwanzigte März", "der zwanzig März", "der zweite März"], 0, "২০ থেকে -ste: zwanzigste।", "From 20 the ending is -ste."),
    mcq(U, 5, 'vocabulary', "days", "What is \"das Wochenende\"?", ["the weekend", "the week", "Wednesday", "the end of the month"], 0, "Wochenende = সপ্তাহান্ত।", "Wochenende is the weekend."),
    mcq(U, 6, 'vocabulary', "appointments", "\"Passt Ihnen Dienstag?\" means:", ["Does Tuesday suit you?", "Is Tuesday free?", "Do you like Tuesday?", "Is it Tuesday?"], 0, "passen = সুবিধাজনক হওয়া।", "passen means to suit."),
    mcq(U, 7, 'reading', "letter", "Read: \"Ihr Termin: Dienstag, 14. Mai, 8:15 Uhr, Zimmer 203. Bitte bringen Sie Ihren Pass mit.\" What must you bring?", ["your passport", "a photo", "your phone", "money"], 0, "Pass mitbringen = পাসপোর্ট সাথে আনুন।", "Bring your passport (Pass)."),
    mcq(U, 8, 'reading', "letter", "Same letter: what time is the appointment?", ["8:15", "14:00", "2:03", "5:14"], 0, "৮:১৫ Uhr।", "At 8:15."),
  ],
  writing: { id: `${U}-w`, taskBn: "আপনার বন্ধুকে একটি বার্তায় জানান আপনার আগামী সপ্তাহের অ্যাপয়েন্টমেন্টগুলো কবে, কয়টায়, আর কবে সময় আছে।", taskEn: "Write a message to a friend about your appointments next week: which day, what time, and when you are free.", minWords: 25, maxWords: 50, usefulPhrases: ["Am Montag um ...", "Ich habe einen Termin ...", "Am ... habe ich Zeit."], model: "Hallo Lena,\nnächste Woche habe ich viele Termine. Am Montag um neun bin ich beim Arzt. Am Mittwoch habe ich um zwei Uhr einen Termin im Bürgeramt. Am Freitag habe ich Zeit. Treffen wir uns am Freitag um vier?\nNadia", checklist: ["am/um সঠিক ব্যবহার করেছি", "কমপক্ষে দুটি অ্যাপয়েন্টমেন্ট লিখেছি", "একটি প্রস্তাব দিয়েছি"] },
  speaking: { id: `${U}-s`, promptDe: "Rufen Sie in einer Arztpraxis an und machen Sie einen Termin. Nennen Sie einen Tag und eine Uhrzeit, die Ihnen passen.", promptBn: "একটি ডাক্তারের চেম্বারে ফোন করে অ্যাপয়েন্টমেন্ট নিন। আপনার সুবিধাজনক দিন ও সময় বলুন।", sample: "Guten Tag, mein Name ist Karim Hossain. Ich möchte einen Termin, bitte. Am Dienstag oder am Mittwoch um zehn Uhr passt es gut.", checklist: ["নিজের নাম বলেছি", "am + দিন, um + সময়", "ভদ্রভাবে অনুরোধ করেছি"] },
};
