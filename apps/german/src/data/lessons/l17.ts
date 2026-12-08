import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l17';
export const l17: Lesson = {
  id: U, unit: 17,
  objectives: ["Perfekt (haben দিয়ে) অতীতের কাজ বলতে পারব।", "নিয়মিত ক্রিয়ার Partizip II গঠন করতে পারব।", "গতকাল কাজে কী করেছি বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "gestern", "–", "গেস্টার্ন", 'other', "গতকাল", "yesterday", "time", ["Gestern habe ich lange gearbeitet.", "গতকাল আমি অনেকক্ষণ কাজ করেছি।", "Yesterday I worked a long time."]),
    vocab(U, 2, "die Arbeit", "die Arbeiten", "ডি আরবাইট", 'noun', "কাজ", "work", "work", ["Die Arbeit war heute anstrengend.", "আজ কাজটা ক্লান্তিকর ছিল।", "Work was tiring today."]),
    vocab(U, 3, "der Kollege", "die Kollegen", "ডেয়ার কোলেগে", 'noun', "সহকর্মী (পুরুষ)", "colleague (male)", "work", ["Mein Kollege hat mir geholfen.", "আমার সহকর্মী আমাকে সাহায্য করেছে।", "My colleague helped me."]),
    vocab(U, 4, "die Besprechung", "die Besprechungen", "ডি বেশপ্রেখুং", 'noun', "মিটিং", "meeting", "work", ["Die Besprechung dauert eine Stunde.", "মিটিংটি এক ঘণ্টা চলে।", "The meeting lasts an hour."]),
    vocab(U, 5, "die E-Mail", "die E-Mails", "ডি ইমেইল", 'noun', "ইমেইল", "email", "work", ["Ich habe eine E-Mail an den Chef geschrieben.", "আমি বসকে একটি ইমেইল লিখেছি।", "I wrote an email to the boss."]),
    vocab(U, 6, "der Chef", "die Chefs", "ডেয়ার শেফ", 'noun', "বস, প্রধান", "boss (male)", "work", ["Der Chef ist heute nicht da.", "বস আজ নেই।", "The boss is not here today."]),
    vocab(U, 7, "helfen", "ich helfe, du hilfst, er hilft", "হেলফেন", 'verb', "সাহায্য করা", "to help", "work", ["Kannst du mir helfen?", "তুমি কি আমাকে সাহায্য করতে পারো?", "Can you help me?"]),
    vocab(U, 8, "telefonieren", "ich telefoniere", "টেলেফোনিরেন", 'verb', "ফোনে কথা বলা", "to phone", "work", ["Ich habe mit dem Kunden telefoniert.", "আমি গ্রাহকের সাথে ফোনে কথা বলেছি।", "I phoned the customer."]),
    vocab(U, 9, "der Kunde", "die Kunden", "ডেয়ার কুন্ডে", 'noun', "গ্রাহক (পুরুষ)", "customer (male)", "work", ["Der Kunde wartet schon.", "গ্রাহক ইতিমধ্যে অপেক্ষা করছেন।", "The customer is already waiting."]),
    vocab(U, 10, "die Pause", "die Pausen", "ডি পাউজে", 'noun', "বিরতি", "break", "work", ["Um zwölf machen wir Pause.", "বারোটায় আমরা বিরতি নিই।", "At twelve we take a break."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Perfekt mit haben", form: "haben (Position 2) + ... + Partizip II (Ende): Ich habe gearbeitet.", bn: "কথ্য জার্মানে অতীত বলতে সাধারণত Perfekt ব্যবহার হয়। haben দ্বিতীয় স্থানে, আর মূল ক্রিয়ার Partizip II বাক্যের শেষে। বেশিরভাগ ক্রিয়া haben নেয়।", en: "In spoken German the past is usually the Perfekt: haben in position 2 and the Partizip II at the end. Most verbs use haben.", whenToUse: "Talking about yesterday, last week, experiences.",
      examples: [{ de: "Wir haben zwei Stunden gelernt.", bn: "আমরা দুই ঘণ্টা পড়েছি।", en: "We studied for two hours.", kind: 'positive' }, { de: "Ich habe heute nicht gekocht.", bn: "আমি আজ রান্না করিনি।", en: "I did not cook today.", kind: 'negative' }, { de: "Hast du die E-Mail gelesen?", bn: "তুমি কি ইমেইলটি পড়েছ?", en: "Have you read the email?", kind: 'question' }],
      commonMistakes: ["Ich habe gestern arbeiten (Partizip হবে gearbeitet)", "Partizip মাঝে বসানো"] }),
    grammar(U, 2, { name: "Partizip II", form: "regelmäßig: ge- + Stamm + -t (machen → gemacht, arbeiten → gearbeitet); -ieren: ohne ge- (telefoniert); unregelmäßig: ge- ... -en (schreiben → geschrieben, lesen → gelesen)", bn: "নিয়মিত ক্রিয়ায়: ge + মূল + t। -ieren দিয়ে শেষ হলে ge লাগে না: telefoniert। অনিয়মিত ক্রিয়ায় শেষে -en আর প্রায়ই স্বর বদলায়: geschrieben, geholfen। এগুলো মুখস্থ করতে হয়।", en: "Regular verbs: ge + stem + t. Verbs in -ieren take no ge-. Irregular verbs end in -en, often with a vowel change: geschrieben, geholfen. Learn them by heart.", whenToUse: "Every Perfekt sentence.",
      examples: [{ de: "Der Chef hat mir geholfen.", bn: "বস আমাকে সাহায্য করেছেন।", en: "The boss helped me.", kind: 'positive' }, { de: "Er hat den Brief noch nicht geschrieben.", bn: "সে এখনো চিঠিটা লেখেনি।", en: "He has not written the letter yet.", kind: 'negative' }, { de: "Haben Sie mit Frau Lang telefoniert?", bn: "আপনি কি মিসেস লাং-এর সাথে ফোনে কথা বলেছেন?", en: "Did you phone Ms Lang?", kind: 'question' }],
      commonMistakes: ["getelefoniert (হবে telefoniert)", "geschreibt (হবে geschrieben)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "কাজের পর", lines: [{ speaker: "Sumi", de: "Wie war dein Tag?", bn: "তোমার দিন কেমন গেল?", en: "How was your day?" }, { speaker: "Karim", de: "Lang! Ich habe von sieben bis vier gearbeitet.", bn: "লম্বা! আমি সাতটা থেকে চারটা পর্যন্ত কাজ করেছি।", en: "Long! I worked from seven to four." }, { speaker: "Sumi", de: "Hast du eine Pause gemacht?", bn: "তুমি কি বিরতি নিয়েছিলে?", en: "Did you take a break?" }, { speaker: "Karim", de: "Ja, eine halbe Stunde. Ich habe mit Tom Kaffee getrunken.", bn: "হ্যাঁ, আধা ঘণ্টা। আমি টমের সাথে কফি খেয়েছি।", en: "Yes, half an hour. I had coffee with Tom." }] },
    { id: 'd2', title: "বসকে রিপোর্ট", lines: [{ speaker: "Chefin", de: "Haben Sie den Kunden angerufen?", bn: "আপনি কি গ্রাহককে ফোন করেছেন?", en: "Did you call the customer?" }, { speaker: "Rahim", de: "Ja, ich habe mit ihm telefoniert. Er hat den Termin bestätigt.", bn: "হ্যাঁ, তার সাথে কথা বলেছি। তিনি অ্যাপয়েন্টমেন্ট নিশ্চিত করেছেন।", en: "Yes, I spoke to him. He confirmed the appointment." }, { speaker: "Chefin", de: "Sehr gut. Und die E-Mail?", bn: "খুব ভালো। আর ইমেইল?", en: "Very good. And the email?" }, { speaker: "Rahim", de: "Die habe ich auch schon geschrieben.", bn: "সেটাও লিখে ফেলেছি।", en: "I have already written that too." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "Perfekt", "Partizip II of \"machen\":", ["gemacht", "gemachen", "machte", "gemachtet"], 0, "নিয়মিত: ge + mach + t।", "Regular: ge + mach + t."),
    mcq(U, 2, 'grammar', "Perfekt", "Partizip II of \"telefonieren\":", ["telefoniert", "getelefoniert", "telefonierte", "getelefonieren"], 0, "-ieren ক্রিয়ায় ge লাগে না।", "-ieren verbs take no ge-."),
    mcq(U, 3, 'grammar', "Perfekt", "Correct sentence:", ["Ich habe gestern gearbeitet.", "Ich habe gearbeitet gestern.", "Ich gearbeitet habe gestern.", "Ich habe gestern arbeiten."], 0, "Partizip বাক্যের শেষে।", "The Partizip goes to the end."),
    mcq(U, 4, 'grammar', "Perfekt", "Partizip II of \"schreiben\":", ["geschrieben", "geschreibt", "geschriebt", "schreibte"], 0, "অনিয়মিত: geschrieben।", "Irregular: geschrieben."),
    mcq(U, 5, 'vocabulary', "work", "\"die Besprechung\" is:", ["a meeting", "a phone call", "a break", "a contract"], 0, "Besprechung = মিটিং।", "Besprechung is a meeting."),
    mcq(U, 6, 'vocabulary', "work", "\"gestern\" means:", ["yesterday", "tomorrow", "today", "later"], 0, "gestern = গতকাল।", "gestern means yesterday."),
    mcq(U, 7, 'reading', "email", "Read: \"Liebe Frau Roth, ich habe gestern mit dem Kunden telefoniert. Er möchte am Montag kommen. Ich habe den Raum schon reserviert. Gruß, R. Uddin\" What has Rahim already done?", ["reserved the room", "met the customer", "sent a letter", "cancelled Monday"], 0, "Ich habe den Raum schon reserviert = কক্ষ ইতিমধ্যে সংরক্ষণ করেছি।", "He reserved the room."),
    mcq(U, 8, 'reading', "email", "Same email: when does the customer want to come?", ["on Monday", "yesterday", "today", "on Friday"], 0, "am Montag = সোমবার।", "On Monday."),
  ],
  writing: { id: `${U}-w`, taskBn: "আপনার বসকে একটি ছোট ইমেইল লিখুন: গতকাল কী কী কাজ করেছেন (কমপক্ষে তিনটি)।", taskEn: "Write a short email to your boss about what you did yesterday (at least three things).", minWords: 30, maxWords: 60, usefulPhrases: ["Ich habe gestern ...", "Dann habe ich ...", "Ich habe auch ..."], model: "Sehr geehrte Frau Roth,\ngestern habe ich die Bestellung geprüft. Dann habe ich mit dem Kunden telefoniert. Am Nachmittag habe ich die Rechnung geschrieben und Herrn Lang geholfen.\nMit freundlichen Grüßen\nRahim Uddin", checklist: ["haben দ্বিতীয় স্থানে", "Partizip শেষে", "-ieren ক্রিয়ায় ge নেই", "আনুষ্ঠানিক সম্বোধন ও বিদায়"] },
  speaking: { id: `${U}-s`, promptDe: "Erzählen Sie: Was haben Sie gestern gemacht? Nennen Sie mindestens vier Tätigkeiten.", promptBn: "বলুন: গতকাল আপনি কী করেছেন? কমপক্ষে চারটি কাজ।", sample: "Gestern habe ich um sieben gefrühstückt. Dann habe ich gearbeitet. Am Nachmittag habe ich Deutsch gelernt und am Abend habe ich mit meiner Mutter telefoniert.", checklist: ["প্রতিটিতে haben + Partizip", "Partizip শেষে বলেছি", "Dann/Am Abend দিয়ে বাক্য সাজিয়েছি"] },
};
