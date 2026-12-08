import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l15';
export const l15: Lesson = {
  id: U, unit: 15,
  objectives: ["নিজের শখ নিয়ে বলতে পারব।", "gern ও lieber দিয়ে পছন্দ বলতে পারব।", "können দিয়ে কী পারি আর কী পারি না বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "das Hobby", "die Hobbys", "ডাস হবি", 'noun', "শখ", "hobby", "free time", ["Mein Hobby ist Kochen.", "আমার শখ রান্না করা।", "My hobby is cooking."]),
    vocab(U, 2, "spielen", "ich spiele, du spielst", "শপিলেন", 'verb', "খেলা", "to play", "free time", ["Wir spielen am Sonntag Cricket.", "আমরা রবিবার ক্রিকেট খেলি।", "We play cricket on Sunday."]),
    vocab(U, 3, "schwimmen", "ich schwimme, du schwimmst", "শভিমেন", 'verb', "সাঁতার কাটা", "to swim", "free time", ["Im Sommer schwimme ich im See.", "গ্রীষ্মে আমি হ্রদে সাঁতার কাটি।", "In summer I swim in the lake."]),
    vocab(U, 4, "kochen", "ich koche, du kochst", "কখেন", 'verb', "রান্না করা", "to cook", "free time", ["Meine Frau kocht sehr gut.", "আমার স্ত্রী খুব ভালো রান্না করেন।", "My wife cooks very well."]),
    vocab(U, 5, "lesen", "ich lese, du liest, er liest", "লেজেন", 'verb', "পড়া", "to read", "free time", ["Am Abend lese ich gern Bücher.", "সন্ধ্যায় আমি বই পড়তে পছন্দ করি।", "In the evening I like reading books."]),
    vocab(U, 6, "tanzen", "ich tanze, du tanzt", "টান্ৎসেন", 'verb', "নাচা", "to dance", "free time", ["Tanzt du gern?", "তুমি কি নাচতে পছন্দ করো?", "Do you like dancing?"]),
    vocab(U, 7, "das Fahrrad", "die Fahrräder", "ডাস ফাররাট", 'noun', "সাইকেল", "bicycle", "free time", ["Ich fahre jeden Tag Fahrrad.", "আমি প্রতিদিন সাইকেল চালাই।", "I ride my bike every day."]),
    vocab(U, 8, "die Musik", "–", "ডি মুজিক", 'noun', "সংগীত", "music", "free time", ["Ich höre gern Musik.", "আমি গান শুনতে পছন্দ করি।", "I like listening to music."]),
    vocab(U, 9, "die Freizeit", "–", "ডি ফ্রাইৎসাইট", 'noun', "অবসর সময়", "free time", "free time", ["Was machst du in der Freizeit?", "অবসর সময়ে তুমি কী করো?", "What do you do in your free time?"]),
    vocab(U, 10, "können", "ich kann, du kannst, er kann", "ক্যোনেন", 'verb', "পারা", "can, to be able to", "free time", ["Kannst du schwimmen?", "তুমি কি সাঁতার কাটতে পারো?", "Can you swim?"]),
  ],
  grammar: [
    grammar(U, 1, { name: "gern, lieber, am liebsten", form: "Ich spiele gern Fußball. Ich spiele lieber Cricket. Am liebsten spiele ich Badminton.", bn: "পছন্দ বোঝাতে ক্রিয়ার পরে gern। তুলনায় বেশি পছন্দ lieber, সবচেয়ে পছন্দ am liebsten। অপছন্দ: nicht gern।", en: "Add gern after the verb to say you like doing something. lieber = prefer, am liebsten = like best, nicht gern = do not like.", whenToUse: "Talking about likes and hobbies.",
      examples: [{ de: "Ich koche gern, aber ich koche lieber mit Freunden.", bn: "আমি রান্না করতে পছন্দ করি, কিন্তু বন্ধুদের সাথে রান্না বেশি পছন্দ।", en: "I like cooking, but I prefer cooking with friends.", kind: 'positive' }, { de: "Er tanzt nicht gern.", bn: "সে নাচতে পছন্দ করে না।", en: "He does not like dancing.", kind: 'negative' }, { de: "Was machst du am liebsten?", bn: "তুমি সবচেয়ে বেশি কী করতে পছন্দ করো?", en: "What do you like doing most?", kind: 'question' }],
      commonMistakes: ["Ich mag spielen Fußball (স্বাভাবিক নয়)", "gern-কে ক্রিয়ার আগে বসানো"] }),
    grammar(U, 2, { name: "können + Infinitiv", form: "ich kann / du kannst / er kann / wir können / ihr könnt / sie, Sie können + Infinitiv am Ende", bn: "können একটি মডাল ক্রিয়া। এটি দ্বিতীয় স্থানে বসে, আর মূল ক্রিয়া শেষে মূল রূপে (Infinitiv) থাকে। ich ও er-রূপ একই: kann (শেষে -t নেই)।", en: "können is a modal verb in position 2; the main verb goes to the end in the infinitive. ich and er have the same form: kann.", whenToUse: "Abilities, possibilities, polite requests (Können Sie ...?).",
      examples: [{ de: "Ich kann gut kochen.", bn: "আমি ভালো রান্না করতে পারি।", en: "I can cook well.", kind: 'positive' }, { de: "Mein Sohn kann noch nicht schwimmen.", bn: "আমার ছেলে এখনো সাঁতার কাটতে পারে না।", en: "My son cannot swim yet.", kind: 'negative' }, { de: "Können Sie Gitarre spielen?", bn: "আপনি কি গিটার বাজাতে পারেন?", en: "Can you play the guitar?", kind: 'question' }],
      commonMistakes: ["er kannt (হবে er kann)", "Ich kann spiele (মূল ক্রিয়া Infinitiv হবে)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "শখ নিয়ে গল্প", lines: [{ speaker: "Lena", de: "Was machst du in der Freizeit?", bn: "অবসরে তুমি কী করো?", en: "What do you do in your free time?" }, { speaker: "Sami", de: "Ich spiele gern Cricket. Und am Wochenende koche ich.", bn: "আমি ক্রিকেট খেলতে পছন্দ করি। আর সপ্তাহান্তে রান্না করি।", en: "I like playing cricket. And at the weekend I cook." }, { speaker: "Lena", de: "Cricket? Das kenne ich nicht. Kannst du Fußball spielen?", bn: "ক্রিকেট? আমি চিনি না। তুমি কি ফুটবল খেলতে পারো?", en: "Cricket? I do not know it. Can you play football?" }, { speaker: "Sami", de: "Ja, aber ich spiele lieber Cricket.", bn: "হ্যাঁ, তবে আমি ক্রিকেট বেশি পছন্দ করি।", en: "Yes, but I prefer playing cricket." }] },
    { id: 'd2', title: "ক্লাবে", lines: [{ speaker: "Trainer", de: "Können Sie schwimmen?", bn: "আপনি কি সাঁতার কাটতে পারেন?", en: "Can you swim?" }, { speaker: "Nadia", de: "Nein, leider nicht. Aber ich möchte es lernen.", bn: "না, দুঃখিত। কিন্তু আমি শিখতে চাই।", en: "No, unfortunately not. But I would like to learn." }, { speaker: "Trainer", de: "Kein Problem. Der Kurs ist am Dienstag um sechs.", bn: "সমস্যা নেই। কোর্সটি মঙ্গলবার ছয়টায়।", en: "No problem. The course is on Tuesday at six." }, { speaker: "Nadia", de: "Super, da kann ich kommen.", bn: "দারুণ, তখন আমি আসতে পারব।", en: "Great, I can come then." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "können", "Complete: Er ___ gut kochen.", ["kann", "kannt", "könnt", "können"], 0, "er-রূপ kann।", "er form: kann."),
    mcq(U, 2, 'grammar', "können", "Correct sentence:", ["Ich kann nicht schwimmen.", "Ich kann schwimme nicht.", "Ich nicht kann schwimmen.", "Ich schwimmen kann nicht."], 0, "মডাল দ্বিতীয় স্থানে, Infinitiv শেষে।", "Modal in position 2, infinitive at the end."),
    mcq(U, 3, 'grammar', "gern", "\"I prefer tea.\" in German:", ["Ich trinke lieber Tee.", "Ich trinke gern Tee.", "Ich trinke am liebsten Tee.", "Ich lieber trinke Tee."], 0, "বেশি পছন্দ = lieber।", "lieber means prefer."),
    mcq(U, 4, 'grammar', "gern", "Where does \"gern\" go?", ["Ich lese gern.", "Ich gern lese.", "Gern ich lese.", "Ich lese.gern"], 0, "gern ক্রিয়ার পরে বসে।", "gern comes after the verb."),
    mcq(U, 5, 'vocabulary', "free time", "What is \"die Freizeit\"?", ["free time", "free entry", "freedom", "a party"], 0, "Freizeit = অবসর সময়।", "Freizeit means free time."),
    mcq(U, 6, 'vocabulary', "free time", "\"Ich fahre Fahrrad\" means:", ["I ride a bike.", "I drive a car.", "I take the train.", "I go walking."], 0, "Fahrrad = সাইকেল।", "Fahrrad means bicycle."),
    mcq(U, 7, 'reading', "ad", "Read: \"Badminton-Gruppe sucht Mitspieler! Jeden Mittwoch, 19 Uhr, Sporthalle Nord. Anfänger willkommen.\" Who can join?", ["beginners too", "only experts", "only women", "only children"], 0, "Anfänger willkommen = নতুনরাও স্বাগত।", "Anfänger willkommen means beginners are welcome."),
    mcq(U, 8, 'reading', "ad", "Same ad: when do they play?", ["every Wednesday at 7 pm", "every day at 7 pm", "Wednesday at 9 am", "every weekend"], 0, "Jeden Mittwoch, 19 Uhr = প্রতি বুধবার সন্ধ্যা ৭টা।", "Every Wednesday at 19:00."),
  ],
  writing: { id: `${U}-w`, taskBn: "একটি ভাষা-বিনিময় (Tandem) সাইটে নিজের শখ নিয়ে লিখুন: কী করতে পছন্দ করেন, কী পারেন, কী পারেন না।", taskEn: "Write for a language-exchange website about your hobbies: what you like doing, what you can and cannot do.", minWords: 30, maxWords: 60, usefulPhrases: ["In meiner Freizeit ...", "Ich ... gern", "Ich kann ...", "Ich kann nicht ..."], model: "Hallo! Ich heiße Sami. In meiner Freizeit spiele ich gern Cricket und Badminton. Ich koche auch gern, am liebsten Biryani. Ich kann gut Fahrrad fahren, aber ich kann nicht schwimmen. Ich suche einen Tandem-Partner für Deutsch.", checklist: ["gern/lieber ঠিক জায়গায়", "können-এর সাথে Infinitiv শেষে", "কমপক্ষে তিনটি শখ"] },
  speaking: { id: `${U}-s`, promptDe: "Erzählen Sie von Ihren Hobbys. Was machen Sie gern, was können Sie gut und was möchten Sie lernen?", promptBn: "আপনার শখ নিয়ে বলুন: কী করতে পছন্দ করেন, কী ভালো পারেন, কী শিখতে চান।", sample: "In meiner Freizeit lese ich gern und spiele Cricket. Ich kann gut kochen. Ich möchte schwimmen lernen.", checklist: ["gern ব্যবহার করেছি", "können দিয়ে একটি বাক্য", "möchte দিয়ে ইচ্ছা বলেছি"] },
};
