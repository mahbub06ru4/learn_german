import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l13';
export const l13: Lesson = {
  id: U, unit: 13,
  objectives: ["ঘড়ির সময় বলতে ও জিজ্ঞেস করতে পারব।", "নিজের দৈনন্দিন রুটিন বর্ণনা করতে পারব।", "বিচ্ছেদযোগ্য ক্রিয়া (trennbare Verben) ব্যবহার করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "aufstehen", "ich stehe auf, du stehst auf", "আউফশটেয়েন", 'verb', "ঘুম থেকে ওঠা", "to get up", "daily routine", ["Ich stehe um sechs Uhr auf.", "আমি ছয়টায় ঘুম থেকে উঠি।", "I get up at six o'clock."]),
    vocab(U, 2, "anfangen", "ich fange an, du fängst an", "আনফাংগেন", 'verb', "শুরু করা", "to start", "daily routine", ["Die Arbeit fängt um acht an.", "কাজ আটটায় শুরু হয়।", "Work starts at eight."]),
    vocab(U, 3, "einkaufen", "ich kaufe ein, du kaufst ein", "আইনকাউফেন", 'verb', "বাজার করা", "to go shopping", "daily routine", ["Am Samstag kaufe ich ein.", "শনিবার আমি বাজার করি।", "On Saturday I do the shopping."]),
    vocab(U, 4, "fernsehen", "ich sehe fern, du siehst fern", "ফের্নজেয়েন", 'verb', "টিভি দেখা", "to watch TV", "daily routine", ["Abends sehe ich fern.", "সন্ধ্যায় আমি টিভি দেখি।", "In the evening I watch TV."]),
    vocab(U, 5, "frühstücken", "ich frühstücke", "ফ্রুশটুকেন", 'verb', "নাস্তা করা", "to have breakfast", "daily routine", ["Wir frühstücken um sieben.", "আমরা সাতটায় নাস্তা করি।", "We have breakfast at seven."]),
    vocab(U, 6, "die Uhr", "die Uhren", "ডি উয়ার", 'noun', "ঘড়ি; টা (সময়)", "clock; o'clock", "time", ["Es ist acht Uhr.", "এখন আটটা বাজে।", "It is eight o'clock."]),
    vocab(U, 7, "halb", "–", "হাল্ব", 'other', "সাড়ে (পরের ঘণ্টার আধা আগে)", "half (to the next hour)", "time", ["Es ist halb neun.", "এখন সাড়ে আটটা।", "It is half past eight."]),
    vocab(U, 8, "der Feierabend", "die Feierabende", "ডেয়ার ফাইয়ারআবেন্ট", 'noun', "কাজ শেষের সময়", "end of the working day", "work", ["Um fünf habe ich Feierabend.", "পাঁচটায় আমার কাজ শেষ।", "I finish work at five."]),
    vocab(U, 9, "der Morgen", "die Morgen", "ডেয়ার মরগেন", 'noun', "সকাল", "morning", "time", ["Am Morgen trinke ich Tee.", "সকালে আমি চা খাই।", "In the morning I drink tea."]),
    vocab(U, 10, "der Abend", "die Abende", "ডেয়ার আবেন্ট", 'noun', "সন্ধ্যা", "evening", "time", ["Am Abend koche ich.", "সন্ধ্যায় আমি রান্না করি।", "In the evening I cook."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Trennbare Verben", form: "aufstehen → Ich stehe um 6 Uhr auf. (Präfix am Satzende)", bn: "কিছু ক্রিয়ার শুরুতে একটি অংশ (auf-, an-, ein-, fern-) থাকে যা বাক্যে আলাদা হয়ে একদম শেষে চলে যায়। মূল ক্রিয়া দ্বিতীয় স্থানে থাকে।", en: "Some verbs have a prefix (auf-, an-, ein-, fern-) that separates and goes to the end of the sentence. The main verb stays in position 2.", whenToUse: "Daily routines, appointments, instructions.",
      examples: [{ de: "Der Kurs fängt um neun Uhr an.", bn: "কোর্স নয়টায় শুরু হয়।", en: "The course starts at nine.", kind: 'positive' }, { de: "Am Sonntag stehe ich nicht früh auf.", bn: "রবিবার আমি তাড়াতাড়ি উঠি না।", en: "On Sunday I do not get up early.", kind: 'negative' }, { de: "Wann kaufst du ein?", bn: "তুমি কখন বাজার করো?", en: "When do you go shopping?", kind: 'question' }],
      commonMistakes: ["Ich aufstehe um 6 (অংশ আলাদা হয়নি)", "অংশটি শেষে না দিয়ে মাঝে দেওয়া"] }),
    grammar(U, 2, { name: "Uhrzeit: um, von ... bis", form: "Es ist 8 Uhr / Viertel nach 8 / halb 9 / Viertel vor 9. Um 9 Uhr. Von 9 bis 17 Uhr.", bn: "সময় জিজ্ঞেস: Wie spät ist es? বা Wie viel Uhr ist es? কোনো কিছু কখন হয় বলতে um। halb neun মানে সাড়ে আটটা (নয়টার আধা ঘণ্টা আগে)। অফিসের সময়ে প্রায়ই ২৪ ঘণ্টার ঘড়ি: 17 Uhr।", en: "Ask Wie spät ist es? Use um for when something happens. halb neun means 8:30 (half to nine). Official times use the 24-hour clock.", whenToUse: "Appointments, timetables, work shifts.",
      examples: [{ de: "Ich arbeite von acht bis halb fünf.", bn: "আমি আটটা থেকে সাড়ে চারটা পর্যন্ত কাজ করি।", en: "I work from eight to half past four.", kind: 'positive' }, { de: "Es ist nicht halb neun, es ist neun.", bn: "এখন সাড়ে আটটা নয়, নয়টা।", en: "It is not half past eight, it is nine.", kind: 'negative' }, { de: "Um wie viel Uhr fängt der Film an?", bn: "ছবি কয়টায় শুরু হয়?", en: "What time does the film start?", kind: 'question' }],
      commonMistakes: ["halb neun-কে সাড়ে নয়টা ভাবা", "um বাদ দেওয়া: Ich komme 9 Uhr"] }),
  ],
  dialogues: [
    { id: 'd1', title: "দৈনন্দিন রুটিন", lines: [{ speaker: "Lena", de: "Wann stehst du auf?", bn: "তুমি কখন ওঠো?", en: "When do you get up?" }, { speaker: "Karim", de: "Um halb sechs. Die Arbeit fängt um sieben an.", bn: "সাড়ে পাঁচটায়। কাজ সাতটায় শুরু হয়।", en: "At half past five. Work starts at seven." }, { speaker: "Lena", de: "Und wann hast du Feierabend?", bn: "আর কখন কাজ শেষ হয়?", en: "And when do you finish work?" }, { speaker: "Karim", de: "Um drei. Dann kaufe ich ein und koche.", bn: "তিনটায়। তারপর বাজার করি আর রান্না করি।", en: "At three. Then I do the shopping and cook." }] },
    { id: 'd2', title: "সময় জিজ্ঞেস", lines: [{ speaker: "Nadia", de: "Entschuldigung, wie spät ist es?", bn: "মাফ করবেন, কয়টা বাজে?", en: "Excuse me, what time is it?" }, { speaker: "Mann", de: "Es ist Viertel nach zehn.", bn: "সোয়া দশটা।", en: "It is quarter past ten." }, { speaker: "Nadia", de: "Danke! Mein Termin ist um halb elf.", bn: "ধন্যবাদ! আমার অ্যাপয়েন্টমেন্ট সাড়ে দশটায়।", en: "Thanks! My appointment is at half past ten." }, { speaker: "Mann", de: "Dann haben Sie noch fünfzehn Minuten.", bn: "তাহলে আপনার হাতে আরও পনেরো মিনিট আছে।", en: "Then you still have fifteen minutes." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "separable", "Correct sentence:", ["Ich stehe um sechs Uhr auf.", "Ich aufstehe um sechs Uhr.", "Ich stehe auf um sechs Uhr.", "Ich um sechs Uhr aufstehe."], 0, "বিচ্ছেদযোগ্য অংশ auf বাক্যের শেষে।", "The prefix auf goes to the end."),
    mcq(U, 2, 'grammar', "separable", "Complete: Wann ___ der Kurs ___?", ["fängt / an", "anfängt / –", "fängt / auf", "an / fängt"], 0, "anfangen ভাগ হয়ে যায়: fängt ... an।", "anfangen splits: fängt ... an."),
    mcq(U, 3, 'grammar', "time", "\"halb neun\" is:", ["8:30", "9:30", "9:15", "8:15"], 0, "halb neun = নয়টার আধা ঘণ্টা আগে = ৮:৩০।", "halb neun is 8:30."),
    mcq(U, 4, 'grammar', "time", "Complete: Der Termin ist ___ 10 Uhr.", ["um", "am", "im", "an"], 0, "সময়ের আগে um।", "Use um with clock times."),
    mcq(U, 5, 'vocabulary', "routine", "\"fernsehen\" means:", ["to watch TV", "to phone", "to see far away", "to go out"], 0, "fernsehen = টিভি দেখা।", "fernsehen means to watch TV."),
    mcq(U, 6, 'vocabulary', "routine", "\"Feierabend\" is:", ["the end of the working day", "a holiday", "a party", "a weekend"], 0, "Feierabend = দিনের কাজ শেষের সময়।", "Feierabend is the end of the working day."),
    mcq(U, 7, 'reading', "timetable", "Read: \"Deutschkurs: Montag bis Freitag, 9:00–12:30 Uhr. Pause: 10:30–10:45 Uhr.\" When is the break?", ["10:30–10:45", "9:00–12:30", "12:30", "10:45–11:30"], 0, "Pause = বিরতি: ১০:৩০–১০:৪৫।", "The Pause is 10:30–10:45."),
    mcq(U, 8, 'reading', "timetable", "Same text: how many days a week is the course?", ["5", "7", "2", "6"], 0, "Montag bis Freitag = সোমবার থেকে শুক্রবার, ৫ দিন।", "Monday to Friday is 5 days."),
  ],
  writing: { id: `${U}-w`, taskBn: "আপনার সাধারণ একটি দিনের বর্ণনা লিখুন: কখন ওঠেন, কাজ বা পড়া কখন শুরু ও শেষ, সন্ধ্যায় কী করেন।", taskEn: "Describe a normal day: when you get up, when work or study starts and ends, and what you do in the evening.", minWords: 30, maxWords: 60, usefulPhrases: ["Ich stehe um ... auf.", "Um ... fängt ... an.", "Am Abend ...", "Dann ..."], model: "Ich stehe um halb sieben auf. Dann frühstücke ich und trinke Tee. Um acht fängt mein Deutschkurs an. Von eins bis fünf arbeite ich in einem Lager. Am Abend kaufe ich ein, koche und sehe ein bisschen fern. Um elf schlafe ich.", checklist: ["বিচ্ছেদযোগ্য ক্রিয়ার অংশ শেষে দিয়েছি", "সময়ের আগে um লিখেছি", "Dann/Am Abend দিয়ে বাক্য শুরু করলে ক্রিয়া দ্বিতীয় স্থানে"] },
  speaking: { id: `${U}-s`, promptDe: "Erzählen Sie Ihren Tagesablauf von morgens bis abends. Nennen Sie mindestens vier Uhrzeiten.", promptBn: "সকাল থেকে রাত পর্যন্ত আপনার দিনের রুটিন বলুন। কমপক্ষে চারটি সময় উল্লেখ করুন।", sample: "Ich stehe um sechs Uhr auf. Um sieben frühstücke ich. Die Arbeit fängt um acht an. Um fünf habe ich Feierabend und am Abend sehe ich fern.", checklist: ["চারটি সময় বলেছি", "halb/Viertel ঠিক ব্যবহার করেছি", "অংশ (auf, an) শেষে বলেছি"] },
};
