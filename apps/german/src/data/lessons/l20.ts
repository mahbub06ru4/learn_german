import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l20';
export const l20: Lesson = {
  id: U, unit: 20,
  objectives: ["বাসার ঘর ও আসবাবের নাম বলতে পারব।", "sein-এর পরে বিশেষণ দিয়ে বর্ণনা দিতে পারব।", "es gibt দিয়ে কী আছে বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "die Wohnung", "die Wohnungen", "ডি ভোনুং", 'noun', "ফ্ল্যাট, বাসা", "flat, apartment", "home", ["Unsere Wohnung hat drei Zimmer.", "আমাদের ফ্ল্যাটে তিনটি ঘর।", "Our flat has three rooms."]),
    vocab(U, 2, "das Zimmer", "die Zimmer", "ডাস ৎসিমার", 'noun', "ঘর, কক্ষ", "room", "home", ["Das Zimmer ist hell.", "ঘরটা আলোকিত।", "The room is bright."]),
    vocab(U, 3, "die Küche", "die Küchen", "ডি কুশে", 'noun', "রান্নাঘর", "kitchen", "home", ["Die Küche ist klein, aber modern.", "রান্নাঘর ছোট, কিন্তু আধুনিক।", "The kitchen is small but modern."]),
    vocab(U, 4, "das Bad", "die Bäder", "ডাস বাট", 'noun', "বাথরুম", "bathroom", "home", ["Das Bad hat eine Dusche.", "বাথরুমে একটি শাওয়ার আছে।", "The bathroom has a shower."]),
    vocab(U, 5, "das Schlafzimmer", "die Schlafzimmer", "ডাস শ্লাফৎসিমার", 'noun', "শোবার ঘর", "bedroom", "home", ["Das Schlafzimmer ist ruhig.", "শোবার ঘরটা নিরিবিলি।", "The bedroom is quiet."]),
    vocab(U, 6, "der Balkon", "die Balkone", "ডেয়ার বালকোন", 'noun', "বারান্দা", "balcony", "home", ["Wir trinken Tee auf dem Balkon.", "আমরা বারান্দায় চা খাই।", "We drink tea on the balcony."]),
    vocab(U, 7, "das Bett", "die Betten", "ডাস বেট", 'noun', "বিছানা", "bed", "furniture", ["Das Bett ist zu klein.", "বিছানাটা খুব ছোট।", "The bed is too small."]),
    vocab(U, 8, "der Tisch", "die Tische", "ডেয়ার টিশ", 'noun', "টেবিল", "table", "furniture", ["Der Tisch steht in der Küche.", "টেবিলটা রান্নাঘরে।", "The table is in the kitchen."]),
    vocab(U, 9, "der Schrank", "die Schränke", "ডেয়ার শ্রাংক", 'noun', "আলমারি", "cupboard, wardrobe", "furniture", ["Der Schrank ist neu.", "আলমারিটা নতুন।", "The wardrobe is new."]),
    vocab(U, 10, "hell", "heller", "হেল", 'adjective', "আলোকিত", "bright, light", "description", ["Die Wohnung ist sehr hell.", "ফ্ল্যাটটা খুব আলোকিত।", "The flat is very bright."]),
    vocab(U, 11, "ruhig", "ruhiger", "রুইশ", 'adjective', "নিরিবিলি", "quiet", "description", ["Die Straße ist ruhig.", "রাস্তাটা নিরিবিলি।", "The street is quiet."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Adjektive nach sein", form: "Nomen + sein + Adjektiv (ohne Endung): Die Küche ist modern.", bn: "sein ক্রিয়ার পরে বিশেষণ কোনো প্রত্যয় নেয় না: Das Zimmer ist groß। বিপরীত শব্দজোড়া একসাথে শিখুন: groß/klein, hell/dunkel, ruhig/laut, neu/alt, teuer/billig।", en: "After sein the adjective has no ending: Das Zimmer ist groß. Learn opposites in pairs: hell/dunkel, ruhig/laut, neu/alt.", whenToUse: "Describing rooms, flats, places and things.",
      examples: [{ de: "Das Wohnzimmer ist groß und hell.", bn: "বসার ঘরটা বড় আর আলোকিত।", en: "The living room is big and bright.", kind: 'positive' }, { de: "Die Wohnung ist nicht teuer.", bn: "ফ্ল্যাটটা দামি নয়।", en: "The flat is not expensive.", kind: 'negative' }, { de: "Ist die Straße laut?", bn: "রাস্তাটা কি কোলাহলপূর্ণ?", en: "Is the street noisy?", kind: 'question' }],
      commonMistakes: ["Das Zimmer ist großes (প্রত্যয় লাগে না)", "zu (খুব বেশি) আর sehr (খুব) গুলিয়ে ফেলা"] }),
    grammar(U, 2, { name: "es gibt + Akkusativ", form: "Es gibt einen Balkon / eine Küche / ein Bad / zwei Zimmer. Gibt es ...?", bn: "\"আছে\" বোঝাতে es gibt, তারপর Akkusativ (পুরুষবাচকে einen)। প্রশ্ন: Gibt es ...? না-বাচক: Es gibt keinen/keine/kein ...।", en: "es gibt (there is/are) is followed by the accusative (einen for masculine). Question: Gibt es ...? Negative: Es gibt keinen/keine/kein.", whenToUse: "Describing a flat, a town, a workplace.",
      examples: [{ de: "In der Wohnung gibt es einen Balkon.", bn: "ফ্ল্যাটে একটি বারান্দা আছে।", en: "There is a balcony in the flat.", kind: 'positive' }, { de: "Es gibt keine Waschmaschine.", bn: "কোনো ওয়াশিং মেশিন নেই।", en: "There is no washing machine.", kind: 'negative' }, { de: "Gibt es einen Keller?", bn: "কোনো বেসমেন্ট আছে?", en: "Is there a cellar?", kind: 'question' }],
      commonMistakes: ["Es gibt ein Balkon (হবে einen)", "Es ist einen Balkon"] }),
  ],
  dialogues: [
    { id: 'd1', title: "নতুন ফ্ল্যাট দেখানো", lines: [{ speaker: "Lena", de: "Deine neue Wohnung ist schön!", bn: "তোমার নতুন ফ্ল্যাটটা সুন্দর!", en: "Your new flat is nice!" }, { speaker: "Nadia", de: "Danke! Es gibt zwei Zimmer, eine Küche und ein Bad.", bn: "ধন্যবাদ! দুটো ঘর, একটা রান্নাঘর আর একটা বাথরুম আছে।", en: "Thanks! There are two rooms, a kitchen and a bathroom." }, { speaker: "Lena", de: "Und einen Balkon?", bn: "আর বারান্দা?", en: "And a balcony?" }, { speaker: "Nadia", de: "Ja, der Balkon ist klein, aber sonnig.", bn: "হ্যাঁ, বারান্দাটা ছোট, কিন্তু রোদেলা।", en: "Yes, the balcony is small but sunny." }] },
    { id: 'd2', title: "ফোনে মায়ের সাথে", lines: [{ speaker: "Mama", de: "Ist die Wohnung warm?", bn: "ফ্ল্যাটটা কি গরম থাকে?", en: "Is the flat warm?" }, { speaker: "Karim", de: "Ja, es gibt eine Heizung in jedem Zimmer.", bn: "হ্যাঁ, প্রতিটি ঘরে হিটার আছে।", en: "Yes, there is heating in every room." }, { speaker: "Mama", de: "Und ist es ruhig?", bn: "আর কি নিরিবিলি?", en: "And is it quiet?" }, { speaker: "Karim", de: "Leider nicht. Die Straße ist sehr laut.", bn: "দুঃখের বিষয়, না। রাস্তাটা খুব কোলাহলপূর্ণ।", en: "Unfortunately not. The street is very loud." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "adjectives", "Correct sentence:", ["Die Küche ist modern.", "Die Küche ist moderne.", "Die Küche modern ist.", "Die modern Küche ist."], 0, "sein-এর পরে বিশেষণে প্রত্যয় নেই।", "No ending after sein."),
    mcq(U, 2, 'grammar', "es gibt", "Complete: Es gibt ___ Balkon.", ["einen", "ein", "eine", "der"], 0, "es gibt + Akkusativ; Balkon পুরুষবাচক: einen।", "es gibt + accusative: einen."),
    mcq(U, 3, 'grammar', "es gibt", "Complete: ___ es eine Waschmaschine?", ["Gibt", "Ist", "Hat", "Gib"], 0, "প্রশ্ন: Gibt es ...?", "Question: Gibt es ...?"),
    mcq(U, 4, 'grammar', "adjectives", "Opposite of \"laut\":", ["ruhig", "hell", "groß", "alt"], 0, "laut (কোলাহল) এর বিপরীত ruhig (নিরিবিলি)।", "The opposite of laut is ruhig."),
    mcq(U, 5, 'vocabulary', "home", "Where do you cook?", ["in der Küche", "im Bad", "im Schlafzimmer", "auf dem Balkon"], 0, "রান্না হয় Küche-তে।", "You cook in the Küche."),
    mcq(U, 6, 'vocabulary', "furniture", "Where do you keep clothes?", ["im Schrank", "im Bett", "auf dem Tisch", "in der Küche"], 0, "কাপড় রাখা হয় Schrank-এ।", "Clothes go in the Schrank."),
    mcq(U, 7, 'reading', "ad", "Read: \"2-Zimmer-Wohnung, 55 m², Küche, Bad mit Dusche, Balkon. Ruhige Lage. Kein Keller.\" What is missing?", ["a cellar", "a balcony", "a shower", "a kitchen"], 0, "Kein Keller = বেসমেন্ট নেই।", "Kein Keller: no cellar."),
    mcq(U, 8, 'reading', "ad", "Same ad: how big is the flat?", ["55 square metres", "2 square metres", "25 square metres", "5 rooms"], 0, "55 m² = ৫৫ বর্গমিটার।", "55 m²."),
  ],
  writing: { id: `${U}-w`, taskBn: "বাংলাদেশে পরিবারকে একটি বার্তায় আপনার নতুন বাসার বর্ণনা দিন: কয়টি ঘর, কী আছে, কেমন।", taskEn: "Write to your family in Bangladesh describing your new flat: how many rooms, what there is, what it is like.", minWords: 35, maxWords: 70, usefulPhrases: ["Meine Wohnung hat ...", "Es gibt ...", "Die Küche ist ...", "Leider ..."], model: "Liebe Mama,\nmeine neue Wohnung ist im dritten Stock. Sie hat zwei Zimmer, eine kleine Küche und ein Bad mit Dusche. Es gibt auch einen Balkon. Das Wohnzimmer ist hell und ruhig. Leider gibt es keinen Aufzug. Die Miete ist nicht billig, aber die Wohnung ist schön.\nDein Karim", checklist: ["es gibt-এর পরে einen/eine ঠিক", "sein-এর পরে বিশেষণে প্রত্যয় নেই", "ভালো ও খারাপ দিক দুটোই লিখেছি"] },
  speaking: { id: `${U}-s`, promptDe: "Beschreiben Sie Ihre Wohnung oder Ihr Zimmer: Wie viele Zimmer? Was gibt es? Was gefällt Ihnen, was nicht?", promptBn: "আপনার বাসা বা ঘরের বর্ণনা দিন: কয়টি ঘর, কী আছে, কী ভালো লাগে, কী লাগে না।", sample: "Meine Wohnung hat drei Zimmer. Es gibt eine Küche, ein Bad und einen Balkon. Das Schlafzimmer ist ruhig, aber die Küche ist zu klein.", checklist: ["ঘরগুলোর নাম আর্টিকেলসহ বলেছি", "es gibt ব্যবহার করেছি", "একটি বিপরীত শব্দজোড়া ব্যবহার করেছি"] },
};
