import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l19';
export const l19: Lesson = {
  id: U, unit: 19,
  objectives: ["শরীরের অংশ ও উপসর্গ বলতে পারব।", "müssen দিয়ে বাধ্যবাধকতা বলতে পারব।", "ডাক্তারের সহজ নির্দেশনা (Imperativ) বুঝতে পারব।"],
  vocabulary: [
    vocab(U, 1, "der Kopf", "die Köpfe", "ডেয়ার কপফ", 'noun', "মাথা", "head", "body", ["Mein Kopf tut weh.", "আমার মাথা ব্যথা করছে।", "My head hurts."]),
    vocab(U, 2, "der Bauch", "die Bäuche", "ডেয়ার বাউখ", 'noun', "পেট", "stomach, belly", "body", ["Ich habe Bauchschmerzen.", "আমার পেটে ব্যথা।", "I have a stomach ache."]),
    vocab(U, 3, "der Hals", "die Hälse", "ডেয়ার হাল্স", 'noun', "গলা", "throat, neck", "body", ["Mein Hals tut weh.", "আমার গলা ব্যথা করছে।", "My throat hurts."]),
    vocab(U, 4, "der Rücken", "die Rücken", "ডেয়ার রুকেন", 'noun', "পিঠ", "back", "body", ["Mein Rücken tut nach der Arbeit weh.", "কাজের পরে আমার পিঠ ব্যথা করে।", "My back hurts after work."]),
    vocab(U, 5, "das Fieber", "–", "ডাস ফিবার", 'noun', "জ্বর", "fever", "health", ["Das Kind hat Fieber.", "শিশুটির জ্বর।", "The child has a fever."]),
    vocab(U, 6, "die Erkältung", "die Erkältungen", "ডি এয়ারকেল্টুং", 'noun', "সর্দি-কাশি", "cold", "health", ["Ich habe eine Erkältung.", "আমার সর্দি লেগেছে।", "I have a cold."]),
    vocab(U, 7, "der Arzt", "die Ärzte", "ডেয়ার আর্ৎস্ট", 'noun', "ডাক্তার (পুরুষ)", "doctor (male)", "health", ["Der Arzt untersucht mich.", "ডাক্তার আমাকে পরীক্ষা করছেন।", "The doctor examines me."]),
    vocab(U, 8, "die Tablette", "die Tabletten", "ডি টাবলেটে", 'noun', "ট্যাবলেট", "tablet, pill", "health", ["Nehmen Sie zwei Tabletten am Tag.", "দিনে দুটি ট্যাবলেট খান।", "Take two tablets a day."]),
    vocab(U, 9, "krank", "kränker", "ক্রাংক", 'adjective', "অসুস্থ", "ill, sick", "health", ["Ich bin krank und bleibe im Bett.", "আমি অসুস্থ, বিছানায় থাকছি।", "I am ill and staying in bed."]),
    vocab(U, 10, "müssen", "ich muss, du musst, er muss", "মুসেন", 'verb', "বাধ্য হওয়া", "must, to have to", "health", ["Sie müssen viel trinken.", "আপনাকে প্রচুর পান করতে হবে।", "You must drink a lot."]),
    vocab(U, 11, "wehtun", "es tut weh, sie tun weh", "ভেয়টুন", 'verb', "ব্যথা করা", "to hurt", "health", ["Die Füße tun mir weh.", "আমার পা ব্যথা করছে।", "My feet hurt."]),
  ],
  grammar: [
    grammar(U, 1, { name: "müssen", form: "ich muss / du musst / er muss / wir müssen / ihr müsst / sie, Sie müssen + Infinitiv", bn: "müssen মানে \"করতেই হবে\"। মডাল ক্রিয়া: দ্বিতীয় স্থানে, মূল ক্রিয়া শেষে। সাবধান: nicht müssen মানে \"দরকার নেই\", নিষেধ নয়। নিষেধ বোঝাতে nicht dürfen।", en: "müssen means must / have to. Modal: position 2, infinitive at the end. Careful: nicht müssen means \"do not have to\", not \"must not\".", whenToUse: "Doctor's advice, rules at work, obligations.",
      examples: [{ de: "Du musst im Bett bleiben.", bn: "তোমাকে বিছানায় থাকতে হবে।", en: "You must stay in bed.", kind: 'positive' }, { de: "Sie müssen heute nicht arbeiten.", bn: "আজ আপনাকে কাজ করতে হবে না।", en: "You do not have to work today.", kind: 'negative' }, { de: "Muss ich die Tabletten vor dem Essen nehmen?", bn: "আমাকে কি খাবারের আগে ট্যাবলেট খেতে হবে?", en: "Must I take the tablets before meals?", kind: 'question' }],
      commonMistakes: ["er musst (হবে er muss)", "Sie müssen nicht rauchen-কে নিষেধ ভাবা"] }),
    grammar(U, 2, { name: "Imperativ: du, ihr, Sie", form: "Sie: Nehmen Sie ...! / du: Nimm ...! (ohne -st, ohne du) / ihr: Nehmt ...!", bn: "du-আদেশে du-রূপ থেকে -st ও du বাদ: du trinkst → Trink!। e→i বদলানো ক্রিয়ায় সেই রূপ থাকে: du nimmst → Nimm!। ihr-আদেশ ihr-রূপের মতো, ihr ছাড়া: Trinkt!। Sie-আদেশে Sie থাকে।", en: "du-imperative: drop -st and du (Trink!), keeping e→i changes (Nimm!). ihr-imperative: the ihr form without ihr (Trinkt!). Sie-imperative keeps Sie.", whenToUse: "Doctor's and pharmacy instructions, advice to friends and children.",
      examples: [{ de: "Trink viel Wasser und schlaf viel!", bn: "প্রচুর পানি খাও আর অনেক ঘুমাও!", en: "Drink lots of water and sleep a lot!", kind: 'positive' }, { de: "Gehen Sie heute nicht zur Arbeit.", bn: "আজ কাজে যাবেন না।", en: "Do not go to work today.", kind: 'negative' }, { de: "Nehmt ihr die Medizin?", bn: "তোমরা কি ওষুধ খাচ্ছ?", en: "Are you (all) taking the medicine?", kind: 'question' }],
      commonMistakes: ["Nimmst! (হবে Nimm!)", "du-আদেশে du রেখে দেওয়া"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ডাক্তারের কাছে", lines: [{ speaker: "Ärztin", de: "Was fehlt Ihnen?", bn: "আপনার কী সমস্যা?", en: "What is the matter?" }, { speaker: "Rahim", de: "Ich habe Fieber und mein Hals tut weh.", bn: "আমার জ্বর আর গলা ব্যথা।", en: "I have a fever and my throat hurts." }, { speaker: "Ärztin", de: "Seit wann?", bn: "কবে থেকে?", en: "Since when?" }, { speaker: "Rahim", de: "Seit zwei Tagen.", bn: "দুই দিন ধরে।", en: "For two days." }] },
    { id: 'd2', title: "ডাক্তারের পরামর্শ", lines: [{ speaker: "Ärztin", de: "Sie haben eine Erkältung. Sie müssen drei Tage zu Hause bleiben.", bn: "আপনার সর্দি লেগেছে। তিন দিন বাসায় থাকতে হবে।", en: "You have a cold. You must stay at home for three days." }, { speaker: "Rahim", de: "Muss ich Tabletten nehmen?", bn: "আমাকে কি ট্যাবলেট খেতে হবে?", en: "Do I have to take tablets?" }, { speaker: "Ärztin", de: "Ja, nehmen Sie diese Tabletten dreimal am Tag. Und trinken Sie viel Tee.", bn: "হ্যাঁ, এই ট্যাবলেট দিনে তিনবার খান। আর প্রচুর চা খান।", en: "Yes, take these tablets three times a day. And drink a lot of tea." }, { speaker: "Rahim", de: "Brauche ich eine Krankmeldung für die Arbeit?", bn: "কাজের জন্য কি অসুস্থতার সনদ লাগবে?", en: "Do I need a sick note for work?" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "müssen", "Complete: Er ___ heute zum Arzt gehen.", ["muss", "musst", "müsst", "müssen"], 0, "er-রূপ muss।", "er form: muss."),
    mcq(U, 2, 'grammar', "müssen", "\"Sie müssen nicht kommen\" means:", ["You do not have to come.", "You must not come.", "You cannot come.", "You will not come."], 0, "nicht müssen = দরকার নেই, নিষেধ নয়।", "nicht müssen means no obligation."),
    mcq(U, 3, 'grammar', "imperative", "du-imperative of \"nehmen\":", ["Nimm!", "Nimmst!", "Nehm du!", "Nehmen!"], 0, "du nimmst থেকে -st ও du বাদ: Nimm!", "du nimmst → Nimm!"),
    mcq(U, 4, 'grammar', "imperative", "du-imperative of \"trinken\":", ["Trink!", "Trinkst!", "Trinkt du!", "Getrunken!"], 0, "du trinkst থেকে -st বাদ: Trink!", "Drop -st: Trink!"),
    mcq(U, 5, 'vocabulary', "body", "\"Mein Kopf tut weh\" means:", ["My head hurts.", "My back hurts.", "I have a fever.", "My stomach hurts."], 0, "Kopf = মাথা।", "Kopf is head."),
    mcq(U, 6, 'vocabulary', "health", "What is \"die Erkältung\"?", ["a cold", "a fever", "a headache", "an allergy"], 0, "Erkältung = সর্দি-কাশি।", "Erkältung is a cold."),
    mcq(U, 7, 'reading', "leaflet", "Read the label: \"Ibuprofen 400: Erwachsene 1 Tablette, bis zu 3 x täglich. Nicht auf leeren Magen einnehmen.\" What must you not do?", ["take it on an empty stomach", "take it with water", "take one tablet", "take it in the evening"], 0, "Nicht auf leeren Magen = খালি পেটে খাবেন না।", "Do not take it on an empty stomach."),
    mcq(U, 8, 'reading', "leaflet", "Same label: what is the maximum per day for adults?", ["3 tablets", "1 tablet", "4 tablets", "400 tablets"], 0, "bis zu 3 x täglich = দিনে সর্বোচ্চ ৩ বার।", "Up to 3 times daily."),
  ],
  writing: { id: `${U}-w`, taskBn: "আপনি অসুস্থ। আপনার ভাষা কোর্সের শিক্ষককে একটি ইমেইল লিখুন: কী সমস্যা, কতদিন আসতে পারবেন না, বাড়ির কাজ কী।", taskEn: "You are ill. Write an email to your course teacher: what is wrong, how long you cannot come, what the homework is.", minWords: 30, maxWords: 60, usefulPhrases: ["Ich bin krank.", "Ich habe ...", "Der Arzt sagt, ich muss ...", "Was ist die Hausaufgabe?"], model: "Liebe Frau Lehmann,\nleider bin ich krank. Ich habe Fieber und Halsschmerzen. Der Arzt sagt, ich muss bis Freitag zu Hause bleiben. Deshalb kann ich nicht zum Kurs kommen. Was ist die Hausaufgabe?\nViele Grüße\nSami Ahmed", checklist: ["উপসর্গ লিখেছি", "müssen-এর Infinitiv শেষে", "কতদিন তা লিখেছি", "প্রশ্ন করেছি"] },
  speaking: { id: `${U}-s`, promptDe: "Sie sind beim Arzt. Beschreiben Sie Ihre Beschwerden: Was tut weh? Seit wann? Fragen Sie, was Sie tun müssen.", promptBn: "আপনি ডাক্তারের কাছে। সমস্যা বলুন: কোথায় ব্যথা? কবে থেকে? জিজ্ঞেস করুন কী করতে হবে।", sample: "Guten Tag. Mein Bauch tut weh und ich habe Fieber. Seit gestern Abend. Muss ich Tabletten nehmen? Darf ich arbeiten?", checklist: ["শরীরের অংশ আর্টিকেলসহ বলেছি", "Seit দিয়ে সময় বলেছি", "müssen দিয়ে প্রশ্ন করেছি"] },
};
