import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l18';
export const l18: Lesson = {
  id: U, unit: 18,
  objectives: ["sein দিয়ে Perfekt গঠন করতে পারব।", "অনিয়মিত Partizip II চিনতে পারব।", "সপ্তাহান্তে কী করেছি বর্ণনা করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "fahren", "ich fahre, du fährst; ist gefahren", "ফারেন", 'verb', "যানবাহনে যাওয়া", "to go (by vehicle), drive", "travel", ["Wir sind nach Hamburg gefahren.", "আমরা হামবুর্গে গিয়েছিলাম।", "We went to Hamburg."]),
    vocab(U, 2, "gehen", "ich gehe; ist gegangen", "গেয়েন", 'verb', "হেঁটে যাওয়া", "to go, walk", "travel", ["Ich bin in den Park gegangen.", "আমি পার্কে গিয়েছিলাম।", "I went to the park."]),
    vocab(U, 3, "kommen", "ich komme; ist gekommen", "কমেন", 'verb', "আসা", "to come", "travel", ["Sie ist spät nach Hause gekommen.", "সে দেরিতে বাসায় এসেছে।", "She came home late."]),
    vocab(U, 4, "fliegen", "ich fliege; ist geflogen", "ফ্লিগেন", 'verb', "বিমানে যাওয়া", "to fly", "travel", ["Mein Onkel ist nach Dhaka geflogen.", "আমার চাচা বিমানে ঢাকা গেছেন।", "My uncle flew to Dhaka."]),
    vocab(U, 5, "bleiben", "ich bleibe; ist geblieben", "ব্লাইবেন", 'verb', "থাকা (না যাওয়া)", "to stay", "travel", ["Am Sonntag bin ich zu Hause geblieben.", "রবিবার আমি বাসায় ছিলাম।", "On Sunday I stayed at home."]),
    vocab(U, 6, "besuchen", "ich besuche; hat besucht", "বেজুখেন", 'verb', "বেড়াতে যাওয়া", "to visit", "free time", ["Wir haben Freunde besucht.", "আমরা বন্ধুদের বাসায় বেড়াতে গিয়েছিলাম।", "We visited friends."]),
    vocab(U, 7, "das Wochenende", "die Wochenenden", "ডাস ভখেনএন্ডে", 'noun', "সপ্তাহান্ত", "weekend", "time", ["Wie war dein Wochenende?", "তোমার সপ্তাহান্ত কেমন ছিল?", "How was your weekend?"]),
    vocab(U, 8, "der Ausflug", "die Ausflüge", "ডেয়ার আউসফ্লুক", 'noun', "ভ্রমণ, বেড়ানো", "trip, outing", "free time", ["Wir haben einen Ausflug an den See gemacht.", "আমরা হ্রদে বেড়াতে গিয়েছিলাম।", "We made a trip to the lake."]),
    vocab(U, 9, "zu Hause", "–", "ৎসু হাউজে", 'phrase', "বাসায়", "at home", "home", ["Ich war den ganzen Tag zu Hause.", "আমি সারা দিন বাসায় ছিলাম।", "I was at home all day."]),
    vocab(U, 10, "schlafen", "ich schlafe, du schläfst; hat geschlafen", "শ্লাফেন", 'verb', "ঘুমানো", "to sleep", "daily routine", ["Am Samstag habe ich lange geschlafen.", "শনিবার আমি অনেকক্ষণ ঘুমিয়েছি।", "On Saturday I slept in."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Perfekt mit sein", form: "sein + Partizip II: Ich bin gefahren. (Bewegung von A nach B, Veränderung, bleiben, sein)", bn: "যে ক্রিয়ায় এক জায়গা থেকে আরেক জায়গায় যাওয়া বোঝায় (gehen, fahren, fliegen, kommen) বা অবস্থার পরিবর্তন (aufstehen, einschlafen), সেগুলো sein দিয়ে Perfekt গঠন করে। bleiben ও sein-ও sein নেয়।", en: "Verbs of movement from A to B (gehen, fahren, fliegen, kommen) and change of state (aufstehen) form the Perfekt with sein. bleiben and sein do too.", whenToUse: "Weekends, trips, travel stories.",
      examples: [{ de: "Wir sind am Samstag ans Meer gefahren.", bn: "শনিবার আমরা সমুদ্রে গিয়েছিলাম।", en: "On Saturday we went to the sea.", kind: 'positive' }, { de: "Er ist nicht mitgekommen.", bn: "সে সাথে আসেনি।", en: "He did not come along.", kind: 'negative' }, { de: "Bist du mit dem Zug gefahren?", bn: "তুমি কি ট্রেনে গিয়েছিলে?", en: "Did you go by train?", kind: 'question' }],
      commonMistakes: ["Ich habe nach Berlin gefahren (হবে bin)", "Ich bin geschlafen (schlafen haben নেয়)"] }),
    grammar(U, 2, { name: "unregelmäßige Partizipien", form: "gehen → gegangen, kommen → gekommen, fahren → gefahren, schlafen → geschlafen, essen → gegessen, trinken → getrunken, sehen → gesehen", bn: "অনিয়মিত ক্রিয়ার Partizip শেষে -en এবং অনেক সময় স্বর বদলায় (gehen → gegangen, trinken → getrunken)। নিয়ম নেই, তাই তালিকা মুখস্থ করুন। অভিধানে Partizip দেওয়া থাকে।", en: "Irregular participles end in -en and often change the vowel. There is no rule; learn them from a list. Dictionaries show them.", whenToUse: "All Perfekt sentences with common everyday verbs.",
      examples: [{ de: "Wir haben Biryani gegessen und Tee getrunken.", bn: "আমরা বিরিয়ানি খেয়েছি আর চা খেয়েছি।", en: "We ate biryani and drank tea.", kind: 'positive' }, { de: "Ich habe den Film noch nicht gesehen.", bn: "আমি এখনো ছবিটা দেখিনি।", en: "I have not seen the film yet.", kind: 'negative' }, { de: "Bist du gut nach Hause gekommen?", bn: "তুমি কি ঠিকমতো বাসায় পৌঁছেছ?", en: "Did you get home all right?", kind: 'question' }],
      commonMistakes: ["gegeht (হবে gegangen)", "getrinkt (হবে getrunken)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "সোমবার সকালে", lines: [{ speaker: "Lena", de: "Wie war dein Wochenende?", bn: "তোমার সপ্তাহান্ত কেমন ছিল?", en: "How was your weekend?" }, { speaker: "Sami", de: "Super! Wir sind nach Heidelberg gefahren.", bn: "দারুণ! আমরা হাইডেলবার্গে গিয়েছিলাম।", en: "Great! We went to Heidelberg." }, { speaker: "Lena", de: "Toll! Was habt ihr gemacht?", bn: "চমৎকার! তোমরা কী করেছ?", en: "Great! What did you do?" }, { speaker: "Sami", de: "Wir sind viel gelaufen und haben das Schloss gesehen.", bn: "আমরা অনেক হেঁটেছি আর দুর্গটা দেখেছি।", en: "We walked a lot and saw the castle." }] },
    { id: 'd2', title: "বাসায় থাকা", lines: [{ speaker: "Karim", de: "Und du? Was hast du gemacht?", bn: "আর তুমি? তুমি কী করেছ?", en: "And you? What did you do?" }, { speaker: "Lena", de: "Ich bin zu Hause geblieben. Ich war krank.", bn: "আমি বাসায় ছিলাম। আমি অসুস্থ ছিলাম।", en: "I stayed at home. I was ill." }, { speaker: "Karim", de: "Oh nein! Geht es dir jetzt besser?", bn: "ওহ না! এখন কি ভালো লাগছে?", en: "Oh no! Are you better now?" }, { speaker: "Lena", de: "Ja, ich habe viel geschlafen.", bn: "হ্যাঁ, আমি অনেক ঘুমিয়েছি।", en: "Yes, I slept a lot." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "Perfekt sein", "Complete: Ich ___ nach Köln gefahren.", ["bin", "habe", "hat", "ist"], 0, "fahren (গতি) sein নেয়: ich bin।", "fahren takes sein."),
    mcq(U, 2, 'grammar', "Perfekt sein", "Complete: Wir ___ lange geschlafen.", ["haben", "sind", "ist", "hat"], 0, "schlafen haben নেয়।", "schlafen takes haben."),
    mcq(U, 3, 'grammar', "Partizip", "Partizip II of \"gehen\":", ["gegangen", "gegeht", "gegehen", "gangen"], 0, "অনিয়মিত রূপ: gehen → gegangen।", "gehen → gegangen."),
    mcq(U, 4, 'grammar', "Partizip", "Partizip II of \"trinken\":", ["getrunken", "getrinkt", "getrankt", "trinkt"], 0, "অনিয়মিত রূপ: trinken → getrunken।", "trinken → getrunken."),
    mcq(U, 5, 'vocabulary', "travel", "\"bleiben\" means:", ["to stay", "to drive", "to leave", "to sleep"], 0, "bleiben = থাকা।", "bleiben means to stay."),
    mcq(U, 6, 'vocabulary', "free time", "\"der Ausflug\" is:", ["a trip, an outing", "a flight", "an exit", "a holiday job"], 0, "Ausflug = বেড়াতে যাওয়া।", "Ausflug is a trip."),
    mcq(U, 7, 'reading', "postcard", "Read: \"Liebe Oma, wir sind am Freitag nach München geflogen. Gestern haben wir das Museum besucht. Heute bleiben wir im Hotel, es regnet. Kuss, Mia\" What are they doing today?", ["staying at the hotel", "visiting a museum", "flying to Munich", "going home"], 0, "Heute bleiben wir im Hotel = আজ হোটেলে থাকছি।", "Today they stay at the hotel."),
    mcq(U, 8, 'reading', "postcard", "Same postcard: how did they travel to Munich?", ["by plane", "by train", "by car", "by bus"], 0, "geflogen = বিমানে গিয়েছিল।", "geflogen means by plane."),
  ],
  writing: { id: `${U}-w`, taskBn: "একজন বন্ধুকে একটি ইমেইলে আপনার গত সপ্তাহান্তের কথা লিখুন: কোথায় গিয়েছিলেন, কী করেছেন, কেমন লেগেছে।", taskEn: "Write an email to a friend about last weekend: where you went, what you did, how it was.", minWords: 35, maxWords: 70, usefulPhrases: ["Am Samstag bin ich ...", "Wir haben ... gegessen/gesehen.", "Am Sonntag bin ich ... geblieben.", "Es war ..."], model: "Hallo Lena,\nmein Wochenende war schön. Am Samstag bin ich mit Freunden nach Bonn gefahren. Wir sind am Rhein spazieren gegangen und haben in einem türkischen Restaurant gegessen. Am Sonntag bin ich zu Hause geblieben und habe lange geschlafen. Und du? Was hast du gemacht?\nLiebe Grüße\nNadia", checklist: ["sein ও haben সঠিক বেছেছি", "অনিয়মিত Partizip ঠিক", "একটি প্রশ্ন দিয়ে শেষ করেছি"] },
  speaking: { id: `${U}-s`, promptDe: "Erzählen Sie von Ihrem letzten Wochenende. Wo waren Sie? Was haben Sie gemacht?", promptBn: "আপনার গত সপ্তাহান্তের গল্প বলুন। কোথায় ছিলেন? কী করেছেন?", sample: "Am Samstag bin ich in die Stadt gefahren und habe eingekauft. Am Abend habe ich mit Freunden gegessen. Am Sonntag bin ich zu Hause geblieben.", checklist: ["গতির ক্রিয়ায় sein বলেছি", "অনিয়মিত Partizip ঠিক বলেছি", "কমপক্ষে তিনটি বাক্য"] },
};
