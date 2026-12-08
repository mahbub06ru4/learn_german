import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l07';
export const l07: Lesson = {
  id: U, unit: 7,
  objectives: ["নিয়মিত ক্রিয়ার বর্তমান কাল সব কর্তার সাথে বলতে পারব।", "বাক্যে ক্রিয়া দ্বিতীয় স্থানে রাখতে পারব।", "অন্যের দেশ, শহর ও ভাষা নিয়ে প্রশ্ন করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "lernen", "ich lerne, du lernst, er lernt", "লের্নেন", 'verb', "শেখা", "to learn", "study", ["Wir lernen jeden Tag Deutsch.", "আমরা প্রতিদিন জার্মান শিখি।", "We learn German every day."]),
    vocab(U, 2, "arbeiten", "ich arbeite, du arbeitest, er arbeitet", "আরবাইটেন", 'verb', "কাজ করা", "to work", "work", ["Er arbeitet in einem Restaurant.", "সে একটি রেস্তোরাঁয় কাজ করে।", "He works in a restaurant."]),
    vocab(U, 3, "machen", "ich mache, du machst", "মাখেন", 'verb', "করা", "to do, make", "daily life", ["Was machst du heute?", "তুমি আজ কী করছ?", "What are you doing today?"]),
    vocab(U, 4, "leben", "ich lebe, du lebst", "লেবেন", 'verb', "বাস করা, বেঁচে থাকা", "to live", "personal data", ["Meine Familie lebt in Rajshahi.", "আমার পরিবার রাজশাহীতে থাকে।", "My family lives in Rajshahi."]),
    vocab(U, 5, "kennen", "ich kenne, du kennst", "কেনেন", 'verb', "চেনা", "to know (a person, place)", "people", ["Kennst du Tom?", "তুমি কি টমকে চেনো?", "Do you know Tom?"]),
    vocab(U, 6, "der Nachbar", "die Nachbarn", "ডেয়ার নাখবার", 'noun', "প্রতিবেশী (পুরুষ)", "neighbour (male)", "people", ["Mein Nachbar kommt aus Polen.", "আমার প্রতিবেশী পোল্যান্ড থেকে এসেছে।", "My neighbour comes from Poland."]),
    vocab(U, 7, "der Kurs", "die Kurse", "ডেয়ার কুর্স", 'noun', "কোর্স", "course", "study", ["Der Kurs beginnt um neun Uhr.", "কোর্স নয়টায় শুরু হয়।", "The course starts at nine o'clock."]),
    vocab(U, 8, "jetzt", "–", "ইয়েৎস্ট", 'other', "এখন", "now", "time", ["Jetzt wohne ich in München.", "এখন আমি মিউনিখে থাকি।", "Now I live in Munich."]),
    vocab(U, 9, "auch", "–", "আউখ", 'other', "ও, -ও", "also, too", "other", ["Ich spreche auch Hindi.", "আমি হিন্দিও বলি।", "I also speak Hindi."]),
    vocab(U, 10, "aber", "–", "আবার", 'other', "কিন্তু", "but", "other", ["Ich komme aus Dhaka, aber ich lebe in Bonn.", "আমি ঢাকা থেকে এসেছি, কিন্তু বনে থাকি।", "I come from Dhaka, but I live in Bonn."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Präsens: regelmäßige Verben", form: "ich -e / du -st / er, sie, es -t / wir -en / ihr -t / sie, Sie -en", bn: "নিয়মিত ক্রিয়ার মূল অংশ (lern-) নিয়ে কর্তা অনুযায়ী শেষে প্রত্যয় যোগ করুন। মূল অংশ t বা d দিয়ে শেষ হলে du ও er-এর আগে e যোগ হয়: du arbeitest, er arbeitet।", en: "Take the stem (lern-) and add the ending for each person. Stems ending in t or d add an e: du arbeitest, er arbeitet.", whenToUse: "Everyday statements about yourself and others in the present.",
      examples: [{ de: "Ihr lernt schnell!", bn: "তোমরা দ্রুত শিখছ!", en: "You (all) learn fast!", kind: 'positive' }, { de: "Sie arbeitet nicht am Sonntag.", bn: "সে রবিবার কাজ করে না।", en: "She does not work on Sunday.", kind: 'negative' }, { de: "Lernst du auch Deutsch?", bn: "তুমিও কি জার্মান শিখছ?", en: "Are you learning German too?", kind: 'question' }],
      commonMistakes: ["du lernt (হবে du lernst)", "er arbeit (হবে er arbeitet)"] }),
    grammar(U, 2, { name: "Verbposition 2", form: "Position 1 + VERB + Rest: Heute lerne ich Deutsch.", bn: "জার্মান বিবৃতিমূলক বাক্যে ক্রিয়া সবসময় দ্বিতীয় স্থানে থাকে। প্রথম স্থানে কর্তা না থেকে সময় বা স্থান থাকলে কর্তা ক্রিয়ার পরে চলে যায়।", en: "In a German statement the verb is always in position 2. If a time or place word comes first, the subject moves after the verb.", whenToUse: "Every main clause statement.",
      examples: [{ de: "In Deutschland arbeite ich als Koch.", bn: "জার্মানিতে আমি রাঁধুনি হিসেবে কাজ করি।", en: "In Germany I work as a cook.", kind: 'positive' }, { de: "Morgen arbeite ich nicht.", bn: "কাল আমি কাজ করব না।", en: "Tomorrow I am not working.", kind: 'negative' }, { de: "Wo arbeitet dein Bruder jetzt?", bn: "তোমার ভাই এখন কোথায় কাজ করে?", en: "Where does your brother work now?", kind: 'question' }],
      commonMistakes: ["Heute ich lerne Deutsch (ক্রিয়া তৃতীয় স্থানে)", "In Berlin ich wohne"] }),
  ],
  dialogues: [
    { id: 'd1', title: "কোর্সে বিরতিতে", lines: [{ speaker: "Ali", de: "Woher kommst du?", bn: "তুমি কোথা থেকে এসেছ?", en: "Where are you from?" }, { speaker: "Maria", de: "Ich komme aus Spanien. Und du?", bn: "আমি স্পেন থেকে। আর তুমি?", en: "I am from Spain. And you?" }, { speaker: "Ali", de: "Aus Bangladesch. Jetzt lebe ich in Köln.", bn: "বাংলাদেশ থেকে। এখন আমি কোলনে থাকি।", en: "From Bangladesh. Now I live in Cologne." }, { speaker: "Maria", de: "Ich auch! Arbeitest du hier?", bn: "আমিও! তুমি কি এখানে কাজ করো?", en: "Me too! Do you work here?" }] },
    { id: 'd2', title: "প্রতিবেশী", lines: [{ speaker: "Frau Koch", de: "Kennen Sie Herrn Islam?", bn: "আপনি কি মিস্টার ইসলামকে চেনেন?", en: "Do you know Mr Islam?" }, { speaker: "Nadia", de: "Ja, er ist mein Nachbar. Er kommt auch aus Bangladesch.", bn: "হ্যাঁ, তিনি আমার প্রতিবেশী। তিনিও বাংলাদেশ থেকে এসেছেন।", en: "Yes, he is my neighbour. He also comes from Bangladesh." }, { speaker: "Frau Koch", de: "Was macht er?", bn: "তিনি কী করেন?", en: "What does he do?" }, { speaker: "Nadia", de: "Er lernt Deutsch und arbeitet in einem Hotel.", bn: "তিনি জার্মান শেখেন আর একটি হোটেলে কাজ করেন।", en: "He learns German and works in a hotel." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "present", "Complete: Du ___ (lernen) schnell.", ["lernst", "lernt", "lerne", "lernen"], 0, "du-এর সাথে প্রত্যয় -st: du lernst।", "With du the ending is -st."),
    mcq(U, 2, 'grammar', "present", "Complete: Er ___ (arbeiten) in Berlin.", ["arbeitet", "arbeit", "arbeitest", "arbeiten"], 0, "মূল t দিয়ে শেষ, তাই er arbeitet (মাঝে e)।", "The stem ends in t, so add e: er arbeitet."),
    mcq(U, 3, 'grammar', "word order", "Which sentence is correct?", ["Heute lerne ich Deutsch.", "Heute ich lerne Deutsch.", "Ich heute lerne Deutsch.", "Lerne heute ich Deutsch."], 0, "ক্রিয়া দ্বিতীয় স্থানে: Heute (১) lerne (২) ich।", "The verb is in position 2."),
    mcq(U, 4, 'grammar', "present", "Complete: Wir ___ in Dresden.", ["wohnen", "wohnt", "wohnst", "wohne"], 0, "wir-এর সাথে -en: wir wohnen।", "With wir the ending is -en."),
    mcq(U, 5, 'vocabulary', "people", "What is \"der Nachbar\"?", ["neighbour", "teacher", "friend", "brother"], 0, "Nachbar = প্রতিবেশী।", "Nachbar means neighbour."),
    mcq(U, 6, 'vocabulary', "other", "Choose: Ich spreche Englisch, ___ nicht Französisch.", ["aber", "auch", "jetzt", "und auch"], 0, "বৈপরীত্য দেখাতে aber (কিন্তু)।", "aber shows a contrast."),
    mcq(U, 7, 'reading', "text", "Read: \"Das ist Sami. Er kommt aus Sylhet. Jetzt lebt er in Wien und lernt Deutsch.\" What does Sami do now?", ["He learns German in Vienna.", "He works in Sylhet.", "He learns English in Vienna.", "He lives in Germany."], 0, "lebt in Wien und lernt Deutsch: ভিয়েনায় থেকে জার্মান শিখছে।", "He lives in Vienna and learns German."),
    mcq(U, 8, 'reading', "text", "In the same text, where is Sami from?", ["Sylhet", "Wien", "Deutschland", "Dhaka"], 0, "সে সিলেট থেকে এসেছে: kommt aus Sylhet।", "kommt aus Sylhet."),
  ],
  writing: { id: `${U}-w`, taskBn: "ক্লাসের একজন সহপাঠীকে নিয়ে লিখুন: নাম, দেশ, শহর, কী করে।", taskEn: "Write about a classmate: name, country, city and what they do.", minWords: 20, maxWords: 40, usefulPhrases: ["Das ist ...", "Er/Sie kommt aus ...", "Er/Sie lebt in ...", "Er/Sie arbeitet als ..."], model: "Das ist Maria. Sie kommt aus Spanien, aus Madrid. Jetzt lebt sie in Köln. Sie lernt Deutsch und arbeitet in einem Café. Sie spricht Spanisch und Englisch.", checklist: ["er/sie-রূপের ক্রিয়ায় -t আছে", "প্রতিটি বাক্যে ক্রিয়া দ্বিতীয় স্থানে", "কমপক্ষে চারটি তথ্য আছে"] },
  speaking: { id: `${U}-s`, promptDe: "Fragen Sie eine Person: Woher kommst du? Wo lebst du? Was machst du? Antworten Sie dann selbst auf die Fragen.", promptBn: "একজনকে জিজ্ঞেস করুন: কোথা থেকে, কোথায় থাকো, কী করো। তারপর নিজে প্রশ্নগুলোর উত্তর দিন।", sample: "Woher kommst du? Wo lebst du? Was machst du? – Ich komme aus Bangladesch. Ich lebe in Bonn. Ich lerne Deutsch und arbeite in einem Lager.", checklist: ["তিনটি প্রশ্ন du-রূপে করেছি", "উত্তরে ich-রূপ ঠিক ছিল", "প্রশ্নে কণ্ঠস্বর ঠিক ছিল"] },
};
