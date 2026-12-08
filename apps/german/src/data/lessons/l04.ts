import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l04';
export const l04: Lesson = {
  id: U, unit: 4,
  objectives: ["নিজের নাম, দেশ ও শহর বলতে পারব।", "কোন ভাষা বলি তা বলতে পারব।", "Wie? Woher? Was? দিয়ে প্রশ্ন করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "heißen", "ich heiße, du heißt, Sie heißen", "হাইসেন", 'verb', "নাম হওয়া", "to be called", "personal data", ["Ich heiße Rahim Uddin.", "আমার নাম রহিম উদ্দিন।", "My name is Rahim Uddin."]),
    vocab(U, 2, "sein", "ich bin, du bist, er ist, Sie sind", "জাইন", 'verb', "হওয়া", "to be", "personal data", ["Ich möchte pünktlich sein.", "আমি সময়মতো থাকতে চাই।", "I want to be on time."]),
    vocab(U, 3, "kommen", "ich komme, du kommst", "কমেন", 'verb', "আসা", "to come", "personal data", ["Ich komme aus Bangladesch.", "আমি বাংলাদেশ থেকে এসেছি।", "I come from Bangladesh."]),
    vocab(U, 4, "wohnen", "ich wohne, du wohnst", "ভোনেন", 'verb', "বাস করা", "to live (reside)", "personal data", ["Ich wohne in Dhaka.", "আমি ঢাকায় থাকি।", "I live in Dhaka."]),
    vocab(U, 5, "sprechen", "ich spreche, du sprichst, er spricht", "শপ্রেখেন", 'verb', "কথা বলা", "to speak", "languages", ["Ich spreche Bengalisch und Englisch.", "আমি বাংলা ও ইংরেজি বলি।", "I speak Bengali and English."]),
    vocab(U, 6, "der Name", "die Namen", "ডেয়ার নামে", 'noun', "নাম", "name", "personal data", ["Mein Name ist Nadia Akter.", "আমার নাম নাদিয়া আক্তার।", "My name is Nadia Akter."]),
    vocab(U, 7, "das Land", "die Länder", "ডাস লান্ট", 'noun', "দেশ", "country", "countries", ["Bangladesch ist ein Land in Asien.", "বাংলাদেশ এশিয়ার একটি দেশ।", "Bangladesh is a country in Asia."]),
    vocab(U, 8, "die Stadt", "die Städte", "ডি শটাট", 'noun', "শহর", "city, town", "countries", ["Chittagong ist eine Stadt am Meer.", "চট্টগ্রাম সমুদ্রের পাশের একটি শহর।", "Chittagong is a city by the sea."]),
    vocab(U, 9, "die Sprache", "die Sprachen", "ডি শপ্রাখে", 'noun', "ভাষা", "language", "languages", ["Deutsch ist eine schöne Sprache.", "জার্মান একটি সুন্দর ভাষা।", "German is a beautiful language."]),
    vocab(U, 10, "Deutschland", "–", "ডয়েচলান্ট", 'other', "জার্মানি", "Germany", "countries", ["Ich lerne Deutsch für Deutschland.", "আমি জার্মানির জন্য জার্মান শিখছি।", "I am learning German for Germany."]),
    vocab(U, 11, "Bangladesch", "–", "বাংলাডেশ", 'other', "বাংলাদেশ", "Bangladesh", "countries", ["Bangladesch ist meine Heimat.", "বাংলাদেশ আমার জন্মভূমি।", "Bangladesh is my home country."]),
  ],
  grammar: [
    grammar(U, 1, { name: "sein und heißen", form: "ich bin / du bist / er, sie, es ist / wir sind / ihr seid / sie, Sie sind", bn: "sein (হওয়া) অনিয়মিত ক্রিয়া, প্রতিটি রূপ মুখস্থ করতে হয়। heißen দিয়ে নাম বলা হয়: Ich heiße Rahim। নাম বলতে Ich bin Rahim-ও বলা যায়।", en: "sein (to be) is irregular: learn each form. heißen is used for names: Ich heiße Rahim. Ich bin Rahim is also correct.", whenToUse: "Introducing yourself and others, saying where someone is from or what they do.",
      examples: [{ de: "Ich bin Nadia und das ist Karim.", bn: "আমি নাদিয়া, আর ও করিম।", en: "I am Nadia and this is Karim.", kind: 'positive' }, { de: "Ich bin nicht aus Indien.", bn: "আমি ভারত থেকে নই।", en: "I am not from India.", kind: 'negative' }, { de: "Sind Sie Frau Rahman?", bn: "আপনি কি মিসেস রহমান?", en: "Are you Ms Rahman?", kind: 'question' }],
      commonMistakes: ["Ich bin heiße Rahim (দুটি ক্রিয়া একসাথে)", "Er sind statt Er ist"] }),
    grammar(U, 2, { name: "W-Fragen: Wie? Woher? Wo? Was?", form: "W-Wort + Verb + Subjekt?: Woher kommen Sie?", bn: "প্রশ্নবোধক শব্দ (W-Wort) প্রথমে, তারপর ক্রিয়া, তারপর কর্তা। Wie = কীভাবে/কী (নাম), Woher = কোথা থেকে, Wo = কোথায়, Was = কী।", en: "A question word comes first, then the verb, then the subject. Wie = how, Woher = where from, Wo = where, Was = what.", whenToUse: "To ask for personal information: name, origin, home, languages.",
      examples: [{ de: "Woher kommst du? Ich komme aus Sylhet.", bn: "তুমি কোথা থেকে এসেছ? আমি সিলেট থেকে।", en: "Where are you from? I am from Sylhet.", kind: 'positive' }, { de: "Ich weiß nicht, wie er heißt.", bn: "আমি জানি না তার নাম কী।", en: "I do not know what his name is.", kind: 'negative' }, { de: "Welche Sprachen sprechen Sie?", bn: "আপনি কোন কোন ভাষা বলেন?", en: "Which languages do you speak?", kind: 'question' }],
      commonMistakes: ["Woher Sie kommen? (ক্রিয়া শেষে দেওয়া)", "Wo kommen Sie? (কোথা থেকে বোঝাতে Woher লাগে)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ভাষা কোর্সে প্রথম দিন", lines: [{ speaker: "Lehrer", de: "Guten Tag! Wie heißen Sie?", bn: "শুভ দিন! আপনার নাম কী?", en: "Hello! What is your name?" }, { speaker: "Rahim", de: "Ich heiße Rahim Uddin.", bn: "আমার নাম রহিম উদ্দিন।", en: "My name is Rahim Uddin." }, { speaker: "Lehrer", de: "Woher kommen Sie?", bn: "আপনি কোথা থেকে এসেছেন?", en: "Where are you from?" }, { speaker: "Rahim", de: "Ich komme aus Bangladesch, aus Dhaka.", bn: "আমি বাংলাদেশ থেকে, ঢাকা থেকে।", en: "I am from Bangladesh, from Dhaka." }] },
    { id: 'd2', title: "নতুন বন্ধু", lines: [{ speaker: "Lena", de: "Hallo, ich bin Lena. Und du?", bn: "হ্যালো, আমি লেনা। আর তুমি?", en: "Hi, I am Lena. And you?" }, { speaker: "Nadia", de: "Ich bin Nadia. Ich wohne in Berlin.", bn: "আমি নাদিয়া। আমি বার্লিনে থাকি।", en: "I am Nadia. I live in Berlin." }, { speaker: "Lena", de: "Welche Sprachen sprichst du?", bn: "তুমি কোন কোন ভাষা বলো?", en: "Which languages do you speak?" }, { speaker: "Nadia", de: "Bengalisch, Englisch und ein bisschen Deutsch.", bn: "বাংলা, ইংরেজি আর একটু জার্মান।", en: "Bengali, English and a little German." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "sein", "Complete: Er ___ aus Khulna.", ["ist", "bin", "sind", "bist"], 0, "er/sie/es-এর সাথে sein-এর রূপ ist।", "With er/sie/es the form of sein is ist."),
    mcq(U, 2, 'grammar', "sein", "Complete: Wir ___ im Deutschkurs.", ["sind", "seid", "ist", "bin"], 0, "wir-এর সাথে sind।", "With wir the form is sind."),
    mcq(U, 3, 'grammar', "W-Fragen", "You want to know where someone comes from. Which question?", ["Woher kommen Sie?", "Wo kommen Sie?", "Wie kommen Sie?", "Was kommen Sie?"], 0, "উৎস জানতে Woher (কোথা থেকে)।", "To ask about origin use Woher."),
    mcq(U, 4, 'grammar', "W-Fragen", "Which question has the right word order?", ["Wie heißen Sie?", "Wie Sie heißen?", "Heißen wie Sie?", "Sie wie heißen?"], 0, "W-প্রশ্নে: প্রশ্নশব্দ + ক্রিয়া + কর্তা।", "In a W-question: question word, verb, subject."),
    mcq(U, 5, 'vocabulary', "personal data", "\"Ich wohne in Hamburg.\" What does wohnen mean?", ["to live (reside)", "to come", "to work", "to speak"], 0, "wohnen মানে কোথাও বাস করা।", "wohnen means to live somewhere."),
    mcq(U, 6, 'vocabulary', "languages", "Which word is a language?", ["Deutsch", "Deutschland", "Dhaka", "Stadt"], 0, "Deutsch একটি ভাষা; Deutschland একটি দেশ।", "Deutsch is a language; Deutschland is a country."),
    mcq(U, 7, 'reading', "form", "Read: \"Ich heiße Karim Hossain. Ich komme aus Bangladesch, aber ich wohne jetzt in Köln.\" Where does Karim live now?", ["in Köln", "in Bangladesch", "in Dhaka", "in Berlin"], 0, "\"ich wohne jetzt in Köln\" মানে সে এখন কোলনে থাকে।", "\"ich wohne jetzt in Köln\" means he lives in Cologne now."),
    mcq(U, 8, 'reading', "form", "Read the same text. Where is Karim from?", ["Bangladesch", "Köln", "Deutschland", "Indien"], 0, "Ich komme aus Bangladesch মানে সে বাংলাদেশ থেকে এসেছে।", "Ich komme aus Bangladesch tells you his origin."),
  ],
  writing: { id: `${U}-w`, taskBn: "একটি অনলাইন কোর্সের প্রোফাইলের জন্য নিজের পরিচয় লিখুন: নাম, দেশ, শহর, ভাষা।", taskEn: "Write a short profile for an online course: your name, country, city and languages.", minWords: 20, maxWords: 40, usefulPhrases: ["Ich heiße ...", "Ich komme aus ...", "Ich wohne in ...", "Ich spreche ..."], model: "Hallo! Ich heiße Nadia Akter. Ich komme aus Bangladesch. Ich wohne in Dhaka, aber bald wohne ich in Leipzig. Ich spreche Bengalisch, Englisch und ein bisschen Deutsch.", checklist: ["নাম লিখেছি", "দেশ ও শহর লিখেছি", "ভাষাগুলো লিখেছি", "প্রতিটি বাক্যে ক্রিয়া দ্বিতীয় স্থানে আছে"] },
  speaking: { id: `${U}-s`, promptDe: "Stellen Sie sich vor: Name, Land, Stadt, Sprachen.", promptBn: "নিজের পরিচয় দিন: নাম, দেশ, শহর, ভাষা।", sample: "Ich heiße Rahim. Ich komme aus Bangladesch und wohne in Dhaka. Ich spreche Bengalisch, Englisch und ein bisschen Deutsch.", checklist: ["চারটি তথ্যই বলেছি", "ich-রূপের ক্রিয়া ঠিক ছিল", "Bangladesch স্পষ্টভাবে উচ্চারণ করেছি"] },
};
