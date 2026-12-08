import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l06';
export const l06: Lesson = {
  id: U, unit: 6,
  objectives: ["ক্লাসের সাধারণ নির্দেশনা বুঝতে পারব।", "না বুঝলে ভদ্রভাবে আবার বলতে বলতে পারব।", "হ্যাঁ/না প্রশ্ন করতে ও উত্তর দিতে পারব।"],
  vocabulary: [
    vocab(U, 1, "lesen", "ich lese, du liest, er liest", "লেজেন", 'verb', "পড়া", "to read", "classroom", ["Lesen Sie bitte den Text.", "দয়া করে লেখাটি পড়ুন।", "Please read the text."]),
    vocab(U, 2, "schreiben", "ich schreibe, du schreibst", "শ্রাইবেন", 'verb', "লেখা", "to write", "classroom", ["Schreiben Sie Ihren Namen hier.", "এখানে আপনার নাম লিখুন।", "Write your name here."]),
    vocab(U, 3, "hören", "ich höre, du hörst", "হ্যোরেন", 'verb', "শোনা", "to listen, hear", "classroom", ["Hören Sie den Dialog.", "সংলাপটি শুনুন।", "Listen to the dialogue."]),
    vocab(U, 4, "wiederholen", "ich wiederhole, du wiederholst", "ভিডারহোলেন", 'verb', "পুনরাবৃত্তি করা", "to repeat", "classroom", ["Können Sie das bitte wiederholen?", "আপনি কি দয়া করে আবার বলতে পারবেন?", "Can you repeat that, please?"]),
    vocab(U, 5, "verstehen", "ich verstehe, du verstehst", "ফেয়ারশটেয়েন", 'verb', "বোঝা", "to understand", "classroom", ["Ich verstehe das nicht.", "আমি এটা বুঝি না।", "I do not understand that."]),
    vocab(U, 6, "das Buch", "die Bücher", "ডাস বুখ", 'noun', "বই", "book", "classroom", ["Öffnen Sie bitte das Buch.", "দয়া করে বইটি খুলুন।", "Please open the book."]),
    vocab(U, 7, "die Seite", "die Seiten", "ডি জাইটে", 'noun', "পৃষ্ঠা", "page", "classroom", ["Lesen Sie Seite zehn.", "দশ নম্বর পৃষ্ঠা পড়ুন।", "Read page ten."]),
    vocab(U, 8, "das Wort", "die Wörter", "ডাস ভর্ট", 'noun', "শব্দ", "word", "classroom", ["Was bedeutet das Wort?", "শব্দটির মানে কী?", "What does the word mean?"]),
    vocab(U, 9, "die Hausaufgabe", "die Hausaufgaben", "ডি হাউসআউফগাবে", 'noun', "বাড়ির কাজ", "homework", "classroom", ["Die Hausaufgabe ist auf Seite zwölf.", "বাড়ির কাজ বারো পৃষ্ঠায়।", "The homework is on page twelve."]),
    vocab(U, 10, "langsam", "langsamer", "লাংজাম", 'adjective', "ধীরে", "slow, slowly", "classroom", ["Bitte sprechen Sie langsam.", "দয়া করে ধীরে বলুন।", "Please speak slowly."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Imperativ mit Sie", form: "Verb (Sie-রূপ) + Sie + ...: Lesen Sie bitte!", bn: "Sie-এর সাথে আদেশ বা অনুরোধ: ক্রিয়া প্রথমে, তারপর Sie। bitte যোগ করলে ভদ্র শোনায়। শিক্ষক ও অফিসের নির্দেশনায় এটি খুব সাধারণ।", en: "Formal instructions: the verb comes first, then Sie. Adding bitte makes it polite. Teachers and offices use this a lot.", whenToUse: "Classroom and office instructions, forms, signs.",
      examples: [{ de: "Hören Sie bitte gut zu.", bn: "দয়া করে মনোযোগ দিয়ে শুনুন।", en: "Please listen carefully.", kind: 'positive' }, { de: "Schreiben Sie nicht mit dem Bleistift.", bn: "পেনসিল দিয়ে লিখবেন না।", en: "Do not write with the pencil.", kind: 'negative' }, { de: "Können Sie das bitte buchstabieren?", bn: "আপনি কি দয়া করে এটা বানান করতে পারবেন?", en: "Can you spell that, please?", kind: 'question' }],
      commonMistakes: ["Sie lesen! (এটি বিবৃতি, আদেশ নয়)", "bitte বাদ দেওয়া, যা রূঢ় শোনাতে পারে"] }),
    grammar(U, 2, { name: "Ja/Nein-Fragen", form: "Verb + Subjekt + ...?: Verstehen Sie das? – Ja. / Nein.", bn: "হ্যাঁ/না প্রশ্নে ক্রিয়া একদম শুরুতে বসে, তারপর কর্তা। উত্তর Ja বা Nein দিয়ে শুরু হয়। না-বাচক প্রশ্নের হ্যাঁ-উত্তরে Doch বলা হয়।", en: "In yes/no questions the verb comes first. Answer with Ja or Nein. To say yes to a negative question, use Doch.", whenToUse: "Checking understanding and asking for confirmation.",
      examples: [{ de: "Sprechen Sie Englisch? – Ja, ein bisschen.", bn: "আপনি কি ইংরেজি বলেন? – হ্যাঁ, একটু।", en: "Do you speak English? – Yes, a little.", kind: 'positive' }, { de: "Nein, ich verstehe das Wort nicht.", bn: "না, আমি শব্দটা বুঝি না।", en: "No, I do not understand the word.", kind: 'negative' }, { de: "Haben Sie keine Fragen? – Doch, eine Frage.", bn: "আপনার কোনো প্রশ্ন নেই? – আছে, একটা প্রশ্ন।", en: "Have you no questions? – Yes, one question.", kind: 'question' }],
      commonMistakes: ["Sie verstehen das? (কথ্য, পরীক্ষায় এড়িয়ে চলুন)", "না-বাচক প্রশ্নে হ্যাঁ বোঝাতে Ja বলা"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ক্লাসে", lines: [{ speaker: "Lehrerin", de: "Öffnen Sie bitte das Buch auf Seite acht.", bn: "দয়া করে বইয়ের আট পৃষ্ঠা খুলুন।", en: "Please open the book at page eight." }, { speaker: "Rahim", de: "Entschuldigung, welche Seite?", bn: "মাফ করবেন, কোন পৃষ্ঠা?", en: "Sorry, which page?" }, { speaker: "Lehrerin", de: "Seite acht. Lesen Sie den Text.", bn: "আট পৃষ্ঠা। লেখাটি পড়ুন।", en: "Page eight. Read the text." }, { speaker: "Rahim", de: "Danke. Was bedeutet \"Wohnung\"?", bn: "ধন্যবাদ। \"Wohnung\" মানে কী?", en: "Thanks. What does \"Wohnung\" mean?" }] },
    { id: 'd2', title: "না বুঝলে", lines: [{ speaker: "Lehrer", de: "Haben Sie die Hausaufgabe?", bn: "আপনার কাছে বাড়ির কাজ আছে?", en: "Do you have the homework?" }, { speaker: "Nadia", de: "Entschuldigung, ich verstehe nicht. Bitte langsam.", bn: "মাফ করবেন, বুঝিনি। দয়া করে ধীরে।", en: "Sorry, I do not understand. Slowly, please." }, { speaker: "Lehrer", de: "Haben – Sie – die – Hausaufgabe?", bn: "আপনার – কাছে – বাড়ির – কাজ – আছে?", en: "Do – you – have – the – homework?" }, { speaker: "Nadia", de: "Ach so! Ja, hier ist sie.", bn: "ও আচ্ছা! হ্যাঁ, এই যে।", en: "Oh, I see! Yes, here it is." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "imperative", "Which sentence is a polite instruction?", ["Lesen Sie bitte den Text.", "Sie lesen den Text.", "Lesen den Text Sie.", "Liest Sie den Text."], 0, "Sie-আদেশে ক্রিয়া প্রথমে, তারপর Sie।", "In a Sie-instruction the verb comes first, then Sie."),
    mcq(U, 2, 'grammar', "yes-no", "Which is a yes/no question?", ["Verstehen Sie das?", "Was verstehen Sie?", "Wie verstehen Sie das?", "Sie verstehen das."], 0, "হ্যাঁ/না প্রশ্ন ক্রিয়া দিয়ে শুরু হয়।", "A yes/no question starts with the verb."),
    mcq(U, 3, 'grammar', "yes-no", "\"Sprechen Sie kein Deutsch?\" You do speak German. Answer:", ["Doch, ein bisschen.", "Ja, kein Deutsch.", "Nein, ich spreche.", "Bitte, ein bisschen."], 0, "না-বাচক প্রশ্নে হ্যাঁ বোঝাতে Doch।", "Use Doch to say yes to a negative question."),
    mcq(U, 4, 'vocabulary', "classroom", "You did not hear. What do you say?", ["Können Sie das bitte wiederholen?", "Schreiben Sie das Buch.", "Lesen Sie bitte.", "Gute Nacht!"], 0, "wiederholen = পুনরাবৃত্তি করা।", "wiederholen means to repeat."),
    mcq(U, 5, 'vocabulary', "classroom", "What is \"die Hausaufgabe\"?", ["homework", "house", "exercise book", "lesson"], 0, "Hausaufgabe = বাড়ির কাজ।", "Hausaufgabe means homework."),
    mcq(U, 6, 'vocabulary', "classroom", "The teacher says \"Hören Sie!\". What do you do?", ["listen", "write", "read", "speak"], 0, "hören = শোনা।", "hören means to listen."),
    mcq(U, 7, 'reading', "notice", "Read: \"Kurs A1: Bitte bringen Sie das Buch und einen Stift mit.\" What do you bring?", ["a book and a pen", "homework and a book", "a pen only", "nothing"], 0, "Buch (বই) আর Stift (কলম) আনতে হবে।", "Bring a book (Buch) and a pen (Stift)."),
    mcq(U, 8, 'reading', "notice", "Read: \"Hausaufgabe: Seite 15, Übung 3.\" Which page?", ["15", "3", "5", "13"], 0, "Seite 15 মানে ১৫ পৃষ্ঠা; Übung 3 হলো অনুশীলন।", "Seite 15 is the page; Übung 3 is the exercise."),
  ],
  writing: { id: `${U}-w`, taskBn: "শিক্ষককে একটি ছোট বার্তা লিখুন: আজকের বাড়ির কাজ বোঝেননি, কোন পৃষ্ঠা জিজ্ঞেস করুন, ধন্যবাদ দিন।", taskEn: "Write a short message to your teacher: you did not understand today's homework; ask which page; say thank you.", minWords: 15, maxWords: 35, usefulPhrases: ["Ich verstehe ... nicht.", "Welche Seite ...?", "Vielen Dank!"], model: "Guten Tag, Frau Lehmann,\nich verstehe die Hausaufgabe nicht. Welche Seite ist das?\nVielen Dank!\nRahim Uddin", checklist: ["শুভেচ্ছা ও নাম আছে", "সমস্যাটি পরিষ্কার লিখেছি", "প্রশ্নবোধক চিহ্ন দিয়েছি", "Sie-রূপ ব্যবহার করেছি"] },
  speaking: { id: `${U}-s`, promptDe: "Sie verstehen ein Wort nicht. Fragen Sie höflich nach der Bedeutung und bitten Sie um Wiederholung.", promptBn: "আপনি একটি শব্দ বোঝেননি। ভদ্রভাবে মানে জিজ্ঞেস করুন এবং আবার বলতে বলুন।", sample: "Entschuldigung, was bedeutet \"Termin\"? Können Sie das bitte wiederholen? Bitte langsam.", checklist: ["Entschuldigung দিয়ে শুরু করেছি", "Was bedeutet ...? ব্যবহার করেছি", "bitte বলেছি"] },
};
