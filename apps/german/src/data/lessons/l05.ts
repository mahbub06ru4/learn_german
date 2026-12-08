import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l05';
export const l05: Lesson = {
  id: U, unit: 5,
  objectives: ["০ থেকে ১০০ পর্যন্ত সংখ্যা বলতে ও বুঝতে পারব।", "বয়স ও ফোন নম্বর বলতে পারব।", "Wie viel? / Wie alt? দিয়ে প্রশ্ন করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "null", "–", "নুল", 'other', "শূন্য", "zero", "numbers", ["Meine Nummer beginnt mit null.", "আমার নম্বর শূন্য দিয়ে শুরু।", "My number starts with zero."]),
    vocab(U, 2, "eins", "–", "আইন্স", 'other', "এক", "one", "numbers", ["Eins, zwei, drei, los!", "এক, দুই, তিন, শুরু!", "One, two, three, go!"]),
    vocab(U, 3, "zwölf", "–", "ৎসভ্যোলফ", 'other', "বারো", "twelve", "numbers", ["Mein Sohn ist zwölf Jahre alt.", "আমার ছেলের বয়স বারো বছর।", "My son is twelve years old."]),
    vocab(U, 4, "zwanzig", "–", "ৎসভান্ৎসিখ", 'other', "বিশ", "twenty", "numbers", ["Ich bin zwanzig.", "আমার বয়স বিশ।", "I am twenty."]),
    vocab(U, 5, "einundzwanzig", "–", "আইনউন্টৎসভান্ৎসিখ", 'other', "একুশ", "twenty-one", "numbers", ["Er ist einundzwanzig Jahre alt.", "তার বয়স একুশ বছর।", "He is twenty-one years old."]),
    vocab(U, 6, "hundert", "–", "হুন্ডার্ট", 'other', "একশো", "hundred", "numbers", ["Das kostet hundert Euro.", "এটার দাম একশো ইউরো।", "That costs a hundred euros."]),
    vocab(U, 7, "die Zahl", "die Zahlen", "ডি ৎসাল", 'noun', "সংখ্যা", "number", "numbers", ["Die Zahl sieben ist meine Glückszahl.", "সাত সংখ্যাটি আমার সৌভাগ্যের সংখ্যা।", "Seven is my lucky number."]),
    vocab(U, 8, "die Telefonnummer", "die Telefonnummern", "ডি টেলেফোননুমার", 'noun', "ফোন নম্বর", "phone number", "personal data", ["Wie ist Ihre Telefonnummer?", "আপনার ফোন নম্বর কত?", "What is your phone number?"]),
    vocab(U, 9, "das Jahr", "die Jahre", "ডাস ইয়ার", 'noun', "বছর", "year", "time", ["Ich lerne seit einem Jahr Deutsch.", "আমি এক বছর ধরে জার্মান শিখছি।", "I have been learning German for a year."]),
    vocab(U, 10, "alt", "älter, am ältesten", "আল্ট", 'adjective', "বয়সী, পুরনো", "old", "personal data", ["Wie alt bist du?", "তোমার বয়স কত?", "How old are you?"]),
  ],
  grammar: [
    grammar(U, 1, { name: "Zahlen 0 bis 100", form: "21 = einundzwanzig (1 + und + 20); 35 = fünfunddreißig", bn: "২১ থেকে ৯৯ পর্যন্ত জার্মানে আগে একক, পরে দশক বলা হয়, মাঝে und: einundzwanzig = এক-আর-বিশ। এটা বাংলার মতোই (একুশ)। ব্যতিক্রম বানান: sechzehn, siebzehn, dreißig।", en: "From 21 to 99 German says the unit first, then und, then the tens: einundzwanzig = one-and-twenty. Note the spellings sechzehn, siebzehn, dreißig.", whenToUse: "Ages, prices, phone numbers, house numbers, times.",
      examples: [{ de: "Ich bin dreiunddreißig Jahre alt.", bn: "আমার বয়স তেত্রিশ বছর।", en: "I am thirty-three years old.", kind: 'positive' }, { de: "Ich bin nicht vierzig, ich bin vierunddreißig.", bn: "আমার বয়স চল্লিশ নয়, চৌত্রিশ।", en: "I am not forty, I am thirty-four.", kind: 'negative' }, { de: "Ist das fünfzehn oder fünfzig?", bn: "এটা পনেরো না পঞ্চাশ?", en: "Is that fifteen or fifty?", kind: 'question' }],
      commonMistakes: ["zwanzigeins বলা (হবে einundzwanzig)", "dreizig লেখা (হবে dreißig)"] }),
    grammar(U, 2, { name: "Wie alt? / Wie ist ...?", form: "Wie alt sind Sie? – Ich bin 28 (Jahre alt). / Wie ist Ihre Nummer?", bn: "বয়স জানতে Wie alt (কত বয়স)। ফোন নম্বর বা ঠিকানা জানতে Wie ist ...? ব্যবহার হয় (Was ist নয়)। ফোন নম্বর সাধারণত একটি একটি অঙ্ক বা জোড়া করে বলা হয়।", en: "Ask age with Wie alt. Ask for numbers and addresses with Wie ist ...? (not Was ist). Phone numbers are read digit by digit or in pairs.", whenToUse: "Forms, appointments, phone calls.",
      examples: [{ de: "Meine Nummer ist null eins sieben eins, vier fünf sechs.", bn: "আমার নম্বর শূন্য এক সাত এক, চার পাঁচ ছয়।", en: "My number is zero one seven one, four five six.", kind: 'positive' }, { de: "Ich weiß die Nummer nicht.", bn: "আমি নম্বরটা জানি না।", en: "I do not know the number.", kind: 'negative' }, { de: "Wie alt ist Ihre Tochter?", bn: "আপনার মেয়ের বয়স কত?", en: "How old is your daughter?", kind: 'question' }],
      commonMistakes: ["Ich habe 28 Jahre (ভুল, হবে Ich bin 28)", "Was ist Ihre Nummer? (স্বাভাবিক নয়)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ফর্ম পূরণ", lines: [{ speaker: "Beamtin", de: "Wie alt sind Sie?", bn: "আপনার বয়স কত?", en: "How old are you?" }, { speaker: "Karim", de: "Ich bin achtundzwanzig.", bn: "আমার বয়স আটাশ।", en: "I am twenty-eight." }, { speaker: "Beamtin", de: "Und wie ist Ihre Telefonnummer?", bn: "আর আপনার ফোন নম্বর কত?", en: "And what is your phone number?" }, { speaker: "Karim", de: "Null eins fünf eins, sechs zwei, neun null, drei drei.", bn: "শূন্য এক পাঁচ এক, ছয় দুই, নয় শূন্য, তিন তিন।", en: "Zero one five one, six two, nine zero, three three." }] },
    { id: 'd2', title: "বাজারে দাম", lines: [{ speaker: "Nadia", de: "Wie viel kostet das?", bn: "এটার দাম কত?", en: "How much is this?" }, { speaker: "Verkäufer", de: "Sechzehn Euro.", bn: "ষোলো ইউরো।", en: "Sixteen euros." }, { speaker: "Nadia", de: "Sechzehn oder sechzig?", bn: "ষোলো না ষাট?", en: "Sixteen or sixty?" }, { speaker: "Verkäufer", de: "Sechzehn. Eins, sechs.", bn: "ষোলো। এক, ছয়।", en: "Sixteen. One, six." }] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', "numbers", "What is 47 in German?", ["siebenundvierzig", "vierundsiebzig", "vierzigsieben", "siebzigvier"], 0, "আগে একক (sieben), তারপর und, তারপর দশক (vierzig)।", "Unit first, then und, then the tens."),
    mcq(U, 2, 'vocabulary', "numbers", "Which word is 30?", ["dreißig", "dreizehn", "dreizig", "drei"], 0, "৩০ = dreißig (ß দিয়ে)। dreizehn = ১৩।", "30 is dreißig (with ß). dreizehn is 13."),
    mcq(U, 3, 'vocabulary', "numbers", "Which number is \"sechzehn\"?", ["16", "60", "6", "66"], 0, "sechzehn = ১৬; sechzig = ৬০।", "sechzehn is 16; sechzig is 60."),
    mcq(U, 4, 'grammar', "age", "How do you say \"I am 25\" in German?", ["Ich bin 25 Jahre alt.", "Ich habe 25 Jahre.", "Ich bin 25 Jahre.", "Mein Alter hat 25."], 0, "বয়স বলতে sein ক্রিয়া: Ich bin ... Jahre alt।", "Use sein for age: Ich bin ... Jahre alt."),
    mcq(U, 5, 'grammar', "questions", "Which question asks for a phone number?", ["Wie ist Ihre Telefonnummer?", "Wie alt ist Ihre Telefonnummer?", "Woher ist Ihre Telefonnummer?", "Wer ist Ihre Telefonnummer?"], 0, "নম্বর জানতে Wie ist ...?", "Ask for a number with Wie ist ...?"),
    mcq(U, 6, 'grammar', "age", "Complete: Wie ___ bist du?", ["alt", "viel", "Jahr", "Zahl"], 0, "বয়স জিজ্ঞেস: Wie alt bist du?", "To ask age: Wie alt bist du?"),
    mcq(U, 7, 'reading', "notice", "Read the sign: \"Raum 14 – Deutschkurs A1, 18 Uhr\". Which room is the course in?", ["14", "40", "18", "4"], 0, "Raum 14 মানে ১৪ নম্বর কক্ষ। ১৮ হলো সময়।", "Raum 14 is the room; 18 is the time."),
    mcq(U, 8, 'reading', "form", "Read: \"Name: Sumi Das – Alter: 31 – Telefon: 0176 225 908\". How old is Sumi?", ["31", "13", "30", "0176"], 0, "Alter মানে বয়স: 31।", "Alter means age: 31."),
  ],
  writing: { id: `${U}-w`, taskBn: "একটি জিম-সদস্যপদ ফর্মের জন্য তথ্য লিখুন: নাম, বয়স, ফোন নম্বর, শহর। পূর্ণ বাক্যে লিখুন।", taskEn: "Write your details in full sentences for a gym form: name, age, phone number and city.", minWords: 15, maxWords: 35, usefulPhrases: ["Ich heiße ...", "Ich bin ... Jahre alt.", "Meine Telefonnummer ist ..."], model: "Ich heiße Sumi Das. Ich bin einunddreißig Jahre alt. Meine Telefonnummer ist 0176 225 908. Ich wohne in Frankfurt.", checklist: ["নাম, বয়স, নম্বর, শহর চারটিই আছে", "বয়সে Jahre alt লিখেছি", "সংখ্যা ঠিকভাবে লিখেছি"] },
  speaking: { id: `${U}-s`, promptDe: "Sagen Sie Ihr Alter und Ihre Telefonnummer. Sprechen Sie langsam und deutlich.", promptBn: "আপনার বয়স ও ফোন নম্বর বলুন। ধীরে ও স্পষ্ট করে বলুন।", sample: "Ich bin vierunddreißig Jahre alt. Meine Nummer ist null eins sieben sechs, zwei zwei fünf, neun null acht.", checklist: ["বয়সে একক আগে, দশক পরে বলেছি", "প্রতিটি অঙ্ক স্পষ্ট ছিল", "zwei ও drei গুলিয়ে ফেলিনি"] },
};
