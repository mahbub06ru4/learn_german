import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l09';
export const l09: Lesson = {
  id: U, unit: 9,
  objectives: ["নিজের পেশা ও কর্মস্থলের কথা বলতে পারব।", "পেশার পুরুষ ও নারী রূপ চিনতে পারব।", "অন্যের পেশা জিজ্ঞেস করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "der Beruf", "die Berufe", "ডেয়ার বেরুফ", 'noun', "পেশা", "profession, job", "work", ["Was sind Sie von Beruf?", "আপনার পেশা কী?", "What is your job?"]),
    vocab(U, 2, "der Lehrer", "die Lehrer", "ডেয়ার লেরার", 'noun', "শিক্ষক", "teacher (male)", "work", ["Mein Vater ist Lehrer.", "আমার বাবা শিক্ষক।", "My father is a teacher."]),
    vocab(U, 3, "die Lehrerin", "die Lehrerinnen", "ডি লেরারিন", 'noun', "শিক্ষিকা", "teacher (female)", "work", ["Die Lehrerin erklärt die Grammatik.", "শিক্ষিকা ব্যাকরণ ব্যাখ্যা করেন।", "The teacher explains the grammar."]),
    vocab(U, 4, "der Koch", "die Köche", "ডেয়ার কখ", 'noun', "রাঁধুনি (পুরুষ)", "cook (male)", "work", ["Er ist Koch in einem Hotel.", "সে একটি হোটেলে রাঁধুনি।", "He is a cook in a hotel."]),
    vocab(U, 5, "die Pflegekraft", "die Pflegekräfte", "ডি প্লেগেক্রাফট", 'noun', "সেবাকর্মী, নার্স", "care worker, nurse", "work", ["Deutschland sucht viele Pflegekräfte.", "জার্মানি অনেক সেবাকর্মী খুঁজছে।", "Germany is looking for many care workers."]),
    vocab(U, 6, "der Ingenieur", "die Ingenieure", "ডেয়ার ইনজেনিয়োর", 'noun', "প্রকৌশলী", "engineer (male)", "work", ["Mein Bruder ist Ingenieur bei Siemens.", "আমার ভাই সিমেন্সে প্রকৌশলী।", "My brother is an engineer at Siemens."]),
    vocab(U, 7, "der Fahrer", "die Fahrer", "ডেয়ার ফারার", 'noun', "চালক", "driver (male)", "work", ["Der Fahrer wartet vor dem Haus.", "চালক বাড়ির সামনে অপেক্ষা করছে।", "The driver is waiting in front of the house."]),
    vocab(U, 8, "die Firma", "die Firmen", "ডি ফির্মা", 'noun', "কোম্পানি", "company", "work", ["Die Firma ist in Stuttgart.", "কোম্পানিটি স্টুটগার্টে।", "The company is in Stuttgart."]),
    vocab(U, 9, "studieren", "ich studiere, du studierst", "শটুডিরেন", 'verb', "বিশ্ববিদ্যালয়ে পড়া", "to study (at university)", "study", ["Ich studiere Informatik in Dhaka.", "আমি ঢাকায় কম্পিউটার বিজ্ঞান পড়ি।", "I study computer science in Dhaka."]),
    vocab(U, 10, "arbeitslos", "–", "আরবাইটসলোস", 'adjective', "বেকার", "unemployed", "work", ["Er ist seit zwei Monaten arbeitslos.", "সে দুই মাস ধরে বেকার।", "He has been unemployed for two months."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Berufe: männlich und weiblich", form: "der Lehrer → die Lehrerin; der Koch → die Köchin; Ich bin Lehrer. (ohne Artikel)", bn: "বেশিরভাগ পেশার নারী রূপে -in যোগ হয়: Lehrer → Lehrerin। কখনো স্বরে উমলাউট আসে: Koch → Köchin। নিজের পেশা বলতে আর্টিকেল লাগে না: Ich bin Ingenieurin।", en: "Most female job names add -in: Lehrer → Lehrerin, sometimes with an umlaut: Koch → Köchin. No article when you say your own job: Ich bin Ingenieurin.", whenToUse: "Saying your job and talking about others' jobs.",
      examples: [{ de: "Meine Schwester ist Ärztin.", bn: "আমার বোন ডাক্তার।", en: "My sister is a doctor.", kind: 'positive' }, { de: "Ich bin kein Student mehr.", bn: "আমি আর ছাত্র নই।", en: "I am not a student any more.", kind: 'negative' }, { de: "Ist Ihre Frau auch Lehrerin?", bn: "আপনার স্ত্রীও কি শিক্ষিকা?", en: "Is your wife a teacher too?", kind: 'question' }],
      commonMistakes: ["Ich bin ein Lehrer (আর্টিকেল দরকার নেই)", "নারীর ক্ষেত্রে -in বাদ দেওয়া"] }),
    grammar(U, 2, { name: "arbeiten als / bei / in", form: "arbeiten als + Beruf; bei + Firma; in + Ort", bn: "পেশা বলতে als (হিসেবে), কোম্পানির নাম বলতে bei, জায়গা বলতে in: Ich arbeite als Fahrer bei DHL in Bonn।", en: "Use als for the job, bei for the company and in for the place.", whenToUse: "Describing where and how you work.",
      examples: [{ de: "Sie arbeitet als Pflegekraft in einem Krankenhaus.", bn: "সে একটি হাসপাতালে সেবাকর্মী হিসেবে কাজ করে।", en: "She works as a care worker in a hospital.", kind: 'positive' }, { de: "Ich arbeite nicht bei Amazon.", bn: "আমি অ্যামাজনে কাজ করি না।", en: "I do not work at Amazon.", kind: 'negative' }, { de: "Wo arbeiten Sie?", bn: "আপনি কোথায় কাজ করেন?", en: "Where do you work?", kind: 'question' }],
      commonMistakes: ["Ich arbeite bei Fahrer (হবে als)", "Ich arbeite in DHL (কোম্পানির জন্য bei)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "পরিচিতি অনুষ্ঠানে", lines: [{ speaker: "Herr Braun", de: "Was sind Sie von Beruf?", bn: "আপনার পেশা কী?", en: "What do you do?" }, { speaker: "Rahim", de: "Ich bin Ingenieur. Ich arbeite bei einer Firma in Dhaka.", bn: "আমি প্রকৌশলী। ঢাকার একটি কোম্পানিতে কাজ করি।", en: "I am an engineer. I work for a company in Dhaka." }, { speaker: "Herr Braun", de: "Und Ihre Frau?", bn: "আর আপনার স্ত্রী?", en: "And your wife?" }, { speaker: "Rahim", de: "Sie ist Lehrerin. Sie arbeitet in einer Schule.", bn: "তিনি শিক্ষিকা। একটি স্কুলে কাজ করেন।", en: "She is a teacher. She works in a school." }] },
    { id: 'd2', title: "নতুন চাকরি", lines: [{ speaker: "Lena", de: "Arbeitest du jetzt?", bn: "তুমি কি এখন কাজ করছ?", en: "Are you working now?" }, { speaker: "Sumi", de: "Ja, ich arbeite als Pflegekraft.", bn: "হ্যাঁ, আমি সেবাকর্মী হিসেবে কাজ করি।", en: "Yes, I work as a care worker." }, { speaker: "Lena", de: "Toll! Wo?", bn: "দারুণ! কোথায়?", en: "Great! Where?" }, { speaker: "Sumi", de: "In einem Altenheim in Leipzig.", bn: "লাইপজিগের একটি বৃদ্ধাশ্রমে।", en: "In a care home in Leipzig." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "jobs", "Female form of \"der Lehrer\":", ["die Lehrerin", "die Lehrer", "die Lehrerine", "der Lehrerin"], 0, "নারী রূপ -in: die Lehrerin।", "The female form adds -in."),
    mcq(U, 2, 'grammar', "jobs", "Which sentence is correct?", ["Ich bin Koch.", "Ich bin ein Koch von Beruf ist.", "Ich arbeite Koch.", "Ich bin der Koch von Beruf."], 0, "নিজের পেশা বলতে আর্টিকেল ছাড়া: Ich bin Koch।", "No article for your own job."),
    mcq(U, 3, 'grammar', "als-bei", "Complete: Ich arbeite ___ Fahrer.", ["als", "bei", "in", "von"], 0, "পেশার আগে als।", "als before the job."),
    mcq(U, 4, 'grammar', "als-bei", "Complete: Sie arbeitet ___ Siemens.", ["bei", "als", "aus", "von"], 0, "কোম্পানির নামের আগে bei।", "bei before a company."),
    mcq(U, 5, 'vocabulary', "work", "What is \"arbeitslos\"?", ["unemployed", "hard-working", "retired", "self-employed"], 0, "arbeitslos = বেকার।", "arbeitslos means unemployed."),
    mcq(U, 6, 'vocabulary', "work", "\"Was sind Sie von Beruf?\" asks about your …", ["job", "name", "age", "country"], 0, "Beruf = পেশা।", "Beruf means job."),
    mcq(U, 7, 'reading', "text", "Read: \"Tanvir ist 30. Er ist Koch und arbeitet in einem Restaurant in Hamburg. Seine Frau studiert.\" What does Tanvir's wife do?", ["She studies.", "She is a cook.", "She works in Hamburg.", "She is unemployed."], 0, "Seine Frau studiert = তার স্ত্রী পড়াশোনা করে।", "Seine Frau studiert means she studies."),
    mcq(U, 8, 'reading', "text", "In the same text, where does Tanvir work?", ["in a restaurant", "in a hotel", "in a school", "at a company"], 0, "in einem Restaurant = একটি রেস্তোরাঁয়।", "in einem Restaurant means in a restaurant."),
  ],
  writing: { id: `${U}-w`, taskBn: "একটি চাকরির ওয়েবসাইটের প্রোফাইলে নিজের পেশা নিয়ে লিখুন: পেশা, কোথায় কাজ করেন বা করতেন, কী শিখছেন।", taskEn: "Write about your job for a job-website profile: your job, where you work or worked, and what you are learning.", minWords: 20, maxWords: 45, usefulPhrases: ["Ich bin ... von Beruf.", "Ich arbeite als ... bei ...", "Ich lerne Deutsch, weil ..."], model: "Ich bin Elektriker von Beruf. Ich arbeite seit fünf Jahren bei einer Firma in Dhaka. Ich mache Installationen in Häusern und Büros. Jetzt lerne ich Deutsch für Deutschland.", checklist: ["পেশা আর্টিকেল ছাড়া লিখেছি", "als ও bei ঠিক জায়গায়", "কমপক্ষে তিনটি বাক্য"] },
  speaking: { id: `${U}-s`, promptDe: "Sagen Sie, was Sie von Beruf sind, wo Sie arbeiten und was Ihre Familie macht.", promptBn: "আপনার পেশা, কর্মস্থল ও পরিবারের সদস্যরা কী করেন বলুন।", sample: "Ich bin Fahrer von Beruf. Ich arbeite bei einer Firma in Chittagong. Meine Frau ist Lehrerin und mein Bruder studiert.", checklist: ["পেশায় আর্টিকেল দিইনি", "als/bei ঠিক ছিল", "পরিবারের একজনের কথা বলেছি"] },
};
