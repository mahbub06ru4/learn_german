import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l24';
export const l24: Lesson = {
  id: U, unit: 24,
  objectives: ["ছুটিতে কোথায় ছিলাম বলতে পারব।", "war ও hatte (Präteritum) ব্যবহার করতে পারব।", "in, nach, an দিয়ে গন্তব্য বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "der Urlaub", "die Urlaube", "ডেয়ার উরলাউপ", 'noun', "ছুটি", "holiday, vacation", "travel", ["Im Sommer mache ich Urlaub.", "গ্রীষ্মে আমি ছুটি কাটাই।", "In summer I go on holiday."]),
    vocab(U, 2, "das Meer", "die Meere", "ডাস মেয়ার", 'noun', "সমুদ্র", "sea", "travel", ["Cox's Bazar liegt am Meer.", "কক্সবাজার সমুদ্রের ধারে।", "Cox's Bazar is by the sea."]),
    vocab(U, 3, "die Berge", "(Plural von der Berg)", "ডি বের্গে", 'noun', "পাহাড়সমূহ", "mountains", "travel", ["Wir fahren in die Berge.", "আমরা পাহাড়ে যাচ্ছি।", "We are going to the mountains."]),
    vocab(U, 4, "das Hotel", "die Hotels", "ডাস হোটেল", 'noun', "হোটেল", "hotel", "travel", ["Das Hotel war sehr sauber.", "হোটেলটা খুব পরিষ্কার ছিল।", "The hotel was very clean."]),
    vocab(U, 5, "der Strand", "die Strände", "ডেয়ার শট্রান্ট", 'noun', "সৈকত", "beach", "travel", ["Wir waren jeden Tag am Strand.", "আমরা প্রতিদিন সৈকতে ছিলাম।", "We were at the beach every day."]),
    vocab(U, 6, "das Flugzeug", "die Flugzeuge", "ডাস ফ্লুকৎসয়েগ", 'noun', "বিমান", "aeroplane", "travel", ["Das Flugzeug landet um zehn.", "বিমান দশটায় নামবে।", "The plane lands at ten."]),
    vocab(U, 7, "der Koffer", "die Koffer", "ডেয়ার কফার", 'noun', "সুটকেস", "suitcase", "travel", ["Mein Koffer ist zu schwer.", "আমার সুটকেস খুব ভারী।", "My suitcase is too heavy."]),
    vocab(U, 8, "schön", "schöner", "শ্যোন", 'adjective', "সুন্দর", "beautiful, nice", "description", ["Der Urlaub war wunderschön.", "ছুটিটা দারুণ সুন্দর ছিল।", "The holiday was wonderful."]),
    vocab(U, 9, "das Wetter", "–", "ডাস ভেটার", 'noun', "আবহাওয়া", "weather", "weather", ["Das Wetter war leider schlecht.", "দুঃখের বিষয় আবহাওয়া খারাপ ছিল।", "Unfortunately the weather was bad."]),
    vocab(U, 10, "die Reise", "die Reisen", "ডি রাইজে", 'noun', "ভ্রমণ", "trip, journey", "travel", ["Die Reise nach Dhaka dauert zwölf Stunden.", "ঢাকা যেতে বারো ঘণ্টা লাগে।", "The journey to Dhaka takes twelve hours."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Präteritum: war und hatte", form: "sein: ich war, du warst, er war, wir waren, ihr wart, sie waren; haben: ich hatte, du hattest, er hatte, wir hatten, ihr hattet, sie hatten", bn: "sein ও haben-এর অতীত বলতে কথ্য ভাষায়ও সাধারণত Perfekt নয়, Präteritum ব্যবহার হয়: Ich war in Berlin (Ich bin in Berlin gewesen-এর চেয়ে স্বাভাবিক)। ich ও er রূপ একই।", en: "For sein and haben, even spoken German usually uses the Präteritum: Ich war in Berlin, Ich hatte Zeit. ich and er forms are the same.", whenToUse: "Holiday stories, saying where you were and what you had.",
      examples: [{ de: "Wir waren zwei Wochen in Italien.", bn: "আমরা দুই সপ্তাহ ইতালিতে ছিলাম।", en: "We were in Italy for two weeks.", kind: 'positive' }, { de: "Ich hatte keine Zeit.", bn: "আমার সময় ছিল না।", en: "I had no time.", kind: 'negative' }, { de: "Wart ihr schon in Paris?", bn: "তোমরা কি প্যারিসে গিয়েছ?", en: "Have you (all) been to Paris?", kind: 'question' }],
      commonMistakes: ["Ich habe in Berlin gewesen (হবে bin ... gewesen, বা সহজে war)", "er warte (হবে er war)"] }),
    grammar(U, 2, { name: "in, nach, an: wohin?", form: "nach + Städte und Länder ohne Artikel (nach Berlin, nach Deutschland); in + Länder mit Artikel (in die Türkei, in die Schweiz), in die Berge; an + Wasser (ans Meer, an den Strand)", bn: "গন্তব্য বলতে: শহর ও আর্টিকেলহীন দেশের আগে nach; আর্টিকেলওয়ালা দেশ ও পাহাড়ের আগে in die; সমুদ্র, হ্রদ, সৈকতের আগে an (ans Meer)। বাড়িতে যাওয়া: nach Hause।", en: "For destinations: nach for cities and most countries, in die for countries with an article and mountains, an for water (ans Meer). Going home: nach Hause.", whenToUse: "Holiday plans and travel.",
      examples: [{ de: "Im Sommer fliegen wir nach Bangladesch.", bn: "গ্রীষ্মে আমরা বিমানে বাংলাদেশ যাব।", en: "In summer we are flying to Bangladesh.", kind: 'positive' }, { de: "Wir fahren dieses Jahr nicht ans Meer.", bn: "এ বছর আমরা সমুদ্রে যাচ্ছি না।", en: "We are not going to the sea this year.", kind: 'negative' }, { de: "Fahrt ihr in die Schweiz?", bn: "তোমরা কি সুইজারল্যান্ডে যাচ্ছ?", en: "Are you going to Switzerland?", kind: 'question' }],
      commonMistakes: ["in Berlin fahren (গন্তব্যে nach Berlin)", "nach dem Meer (হবে ans Meer)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ছুটির পরে", lines: [{ speaker: "Kollegin", de: "Wo warst du im Urlaub?", bn: "ছুটিতে তুমি কোথায় ছিলে?", en: "Where were you on holiday?" }, { speaker: "Rahim", de: "Ich war in Bangladesch bei meiner Familie.", bn: "আমি বাংলাদেশে পরিবারের কাছে ছিলাম।", en: "I was in Bangladesh with my family." }, { speaker: "Kollegin", de: "Schön! Wie war das Wetter?", bn: "দারুণ! আবহাওয়া কেমন ছিল?", en: "Nice! How was the weather?" }, { speaker: "Rahim", de: "Sehr heiß! Wir waren auch ein paar Tage am Meer.", bn: "খুব গরম! আমরা কয়েক দিন সমুদ্রেও ছিলাম।", en: "Very hot! We were also at the sea for a few days." }] },
    { id: 'd2', title: "পরিকল্পনা", lines: [{ speaker: "Lena", de: "Was machst du im Sommer?", bn: "গ্রীষ্মে তুমি কী করবে?", en: "What are you doing in the summer?" }, { speaker: "Nadia", de: "Ich fahre nach Österreich, in die Berge.", bn: "আমি অস্ট্রিয়ায় যাচ্ছি, পাহাড়ে।", en: "I am going to Austria, to the mountains." }, { speaker: "Lena", de: "Toll! Ich hatte letztes Jahr dort Urlaub.", bn: "দারুণ! গত বছর আমি সেখানে ছুটি কাটিয়েছি।", en: "Great! I had a holiday there last year." }, { speaker: "Nadia", de: "Und wie war es?", bn: "আর কেমন ছিল?", en: "And how was it?" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "Präteritum", "Complete: Wo ___ du gestern?", ["warst", "war", "wart", "bist"], 0, "du-রূপ: warst।", "du form: warst."),
    mcq(U, 2, 'grammar', "Präteritum", "Complete: Wir ___ keine Zeit.", ["hatten", "hatte", "hattet", "haben gehabt"], 0, "wir-রূপ: hatten।", "wir form: hatten."),
    mcq(U, 3, 'grammar', "wohin", "Complete: Ich fliege ___ Berlin.", ["nach", "in", "an", "zu dem"], 0, "শহরের আগে nach।", "nach before cities."),
    mcq(U, 4, 'grammar', "wohin", "Complete: Wir fahren ___ Meer.", ["ans", "nach", "in", "zum Meer am"], 0, "জলাশয়ের আগে an: ans Meer।", "an for water: ans Meer."),
    mcq(U, 5, 'vocabulary', "travel", "\"der Koffer\" is:", ["a suitcase", "a coffee", "a ticket", "a passport"], 0, "Koffer = সুটকেস।", "Koffer is a suitcase."),
    mcq(U, 6, 'vocabulary', "travel", "\"der Strand\" is:", ["the beach", "the street", "the hotel", "the coast road"], 0, "Strand = সৈকত।", "Strand is the beach."),
    mcq(U, 7, 'reading', "postcard", "Read: \"Hallo! Wir sind seit Montag in Spanien. Das Hotel ist klein, aber das Essen ist super. Leider hatten wir gestern Regen. Bis bald, Tom\" What was bad?", ["the weather yesterday", "the food", "the hotel", "the flight"], 0, "hatten gestern Regen = গতকাল বৃষ্টি হয়েছিল।", "It rained yesterday."),
    mcq(U, 8, 'reading', "postcard", "Same postcard: since when are they in Spain?", ["since Monday", "since yesterday", "for two weeks", "since Sunday"], 0, "seit Montag = সোমবার থেকে।", "Since Monday."),
  ],
  writing: { id: `${U}-w`, taskBn: "আপনার শেষ ছুটি (বা কোনো ভ্রমণ) নিয়ে একটি পোস্টকার্ড লিখুন: কোথায় ছিলেন, আবহাওয়া, কী ভালো ছিল, কী খারাপ।", taskEn: "Write a postcard about your last holiday or trip: where you were, the weather, what was good and bad.", minWords: 35, maxWords: 70, usefulPhrases: ["Ich war in ...", "Das Wetter war ...", "Wir hatten ...", "Leider ..."], model: "Liebe Sumi,\nich war eine Woche in Sylhet bei meinen Eltern. Das Wetter war warm, aber es hat viel geregnet. Wir waren in den Teegärten, das war wunderschön. Leider hatte ich nur wenig Zeit. Nächstes Jahr fahre ich wieder hin.\nLiebe Grüße\nNadia", checklist: ["war/hatte সঠিক", "গন্তব্যে nach/in/an ঠিক", "ভালো ও খারাপ দিক", "অভিবাদন ও বিদায়"] },
  speaking: { id: `${U}-s`, promptDe: "Erzählen Sie von einer Reise: Wohin sind Sie gefahren? Wie war es? Was hatten Sie dabei?", promptBn: "একটি ভ্রমণের গল্প বলুন: কোথায় গিয়েছিলেন? কেমন ছিল? সাথে কী ছিল?", sample: "Letztes Jahr war ich in Cox's Bazar am Meer. Das Wetter war heiß und sonnig. Wir hatten ein kleines Hotel direkt am Strand. Es war sehr schön.", checklist: ["war/hatte ব্যবহার করেছি", "am Meer/am Strand ঠিক বলেছি", "কেমন লেগেছে বলেছি"] },
};
