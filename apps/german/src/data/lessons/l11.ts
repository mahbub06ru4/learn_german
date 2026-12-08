import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l11';
export const l11: Lesson = {
  id: U, unit: 11,
  objectives: ["খাবার ও পানীয়ের নাম বলতে পারব।", "ক্যাফেতে möchten দিয়ে অর্ডার দিতে পারব।", "Akkusativ-এ einen/keinen ব্যবহার করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "das Brot", "die Brote", "ডাস ব্রোট", 'noun', "রুটি", "bread", "food", ["Ich esse Brot zum Frühstück.", "আমি নাস্তায় রুটি খাই।", "I eat bread for breakfast."]),
    vocab(U, 2, "der Reis", "–", "ডেয়ার রাইস", 'noun', "ভাত, চাল", "rice", "food", ["Wir essen jeden Tag Reis.", "আমরা প্রতিদিন ভাত খাই।", "We eat rice every day."]),
    vocab(U, 3, "das Hähnchen", "die Hähnchen", "ডাস হেনশেন", 'noun', "মুরগির মাংস", "chicken", "food", ["Das Hähnchen mit Reis ist lecker.", "ভাতের সাথে মুরগিটা মজার।", "The chicken with rice is tasty."]),
    vocab(U, 4, "der Tee", "die Tees", "ডেয়ার টে", 'noun', "চা", "tea", "drinks", ["Ich trinke gern Tee mit Milch.", "আমি দুধ চা খেতে পছন্দ করি।", "I like drinking tea with milk."]),
    vocab(U, 5, "der Kaffee", "die Kaffees", "ডেয়ার কাফে", 'noun', "কফি", "coffee", "drinks", ["Einen Kaffee, bitte.", "একটা কফি, দয়া করে।", "A coffee, please."]),
    vocab(U, 6, "das Wasser", "–", "ডাস ভাসার", 'noun', "পানি", "water", "drinks", ["Ein Glas Wasser, bitte.", "এক গ্লাস পানি, দয়া করে।", "A glass of water, please."]),
    vocab(U, 7, "das Schweinefleisch", "–", "ডাস শভাইনেফ্লাইশ", 'noun', "শূকরের মাংস", "pork", "food", ["Ich esse kein Schweinefleisch.", "আমি শূকরের মাংস খাই না।", "I do not eat pork."]),
    vocab(U, 8, "essen", "ich esse, du isst, er isst", "এসেন", 'verb', "খাওয়া", "to eat", "food", ["Wir essen um sieben Uhr zu Abend.", "আমরা সাতটায় রাতের খাবার খাই।", "We have dinner at seven."]),
    vocab(U, 9, "trinken", "ich trinke, du trinkst", "ট্রিংকেন", 'verb', "পান করা", "to drink", "drinks", ["Trinken Sie einen Tee?", "আপনি কি চা খাবেন?", "Will you have a tea?"]),
    vocab(U, 10, "möchten", "ich möchte, du möchtest, er möchte", "ম্যোশটেন", 'verb', "চাওয়া (ভদ্রভাবে)", "would like", "politeness", ["Ich möchte einen Saft.", "আমি একটা জুস চাই।", "I would like a juice."]),
    vocab(U, 11, "lecker", "–", "লেকার", 'adjective', "সুস্বাদু", "tasty", "description", ["Die Suppe ist lecker!", "স্যুপটা মজার!", "The soup is tasty!"]),
  ],
  grammar: [
    grammar(U, 1, { name: "Akkusativ: einen / keinen", form: "der → den / einen / keinen; die, das bleiben gleich", bn: "কর্ম (যা খাওয়া, কেনা বা চাওয়া হয়) Akkusativ-এ থাকে। শুধু পুরুষবাচক শব্দে আর্টিকেল বদলায়: der → den, ein → einen, kein → keinen। die ও das একই থাকে।", en: "The object (what you eat, buy, want) is in the accusative. Only masculine articles change: der → den, ein → einen, kein → keinen.", whenToUse: "After verbs like essen, trinken, möchten, haben, kaufen and after es gibt.",
      examples: [{ de: "Ich trinke einen Tee und esse ein Brot.", bn: "আমি একটা চা খাচ্ছি আর একটা রুটি খাচ্ছি।", en: "I drink a tea and eat a bread roll.", kind: 'positive' }, { de: "Wir essen keinen Fisch heute.", bn: "আজ আমরা মাছ খাচ্ছি না।", en: "We are not eating fish today.", kind: 'negative' }, { de: "Möchtest du einen Kaffee?", bn: "তুমি কি একটা কফি খাবে?", en: "Would you like a coffee?", kind: 'question' }],
      commonMistakes: ["Ich möchte ein Kaffee (হবে einen)", "die বা das-কে বদলে ফেলা"] }),
    grammar(U, 2, { name: "möchten", form: "ich möchte / du möchtest / er, sie möchte / wir möchten / ihr möchtet / sie, Sie möchten", bn: "möchten মানে ভদ্রভাবে \"চাই\"। দোকান ও রেস্তোরাঁয় ich will-এর চেয়ে ich möchte অনেক ভদ্র। er/sie-রূপে শেষে -t নেই: er möchte।", en: "möchten means \"would like\" and is the polite way to ask for things. Note er möchte (no -t).", whenToUse: "Ordering food, shopping, polite requests.",
      examples: [{ de: "Sie möchte ein Wasser ohne Kohlensäure.", bn: "সে গ্যাস ছাড়া পানি চায়।", en: "She would like still water.", kind: 'positive' }, { de: "Ich möchte kein Fleisch, danke.", bn: "আমি মাংস চাই না, ধন্যবাদ।", en: "I do not want meat, thanks.", kind: 'negative' }, { de: "Was möchten Sie trinken?", bn: "আপনি কী পান করবেন?", en: "What would you like to drink?", kind: 'question' }],
      commonMistakes: ["er möchtet (হবে er möchte)", "দোকানে Ich will ... বলা (রূঢ় শোনায়)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "ক্যাফেতে", lines: [{ speaker: "Kellnerin", de: "Guten Tag! Was möchten Sie?", bn: "শুভ দিন! আপনি কী চান?", en: "Hello! What would you like?" }, { speaker: "Nadia", de: "Ich möchte einen Tee mit Milch, bitte.", bn: "আমি একটা দুধ চা চাই, দয়া করে।", en: "I would like a tea with milk, please." }, { speaker: "Kellnerin", de: "Und etwas zu essen?", bn: "আর কিছু খাবেন?", en: "And something to eat?" }, { speaker: "Nadia", de: "Ja, einen Kuchen, bitte. Was kostet das?", bn: "হ্যাঁ, একটা কেক, দয়া করে। দাম কত?", en: "Yes, a cake, please. How much is that?" }] },
    { id: 'd2', title: "খাবারের নিষেধ", lines: [{ speaker: "Kollege", de: "Möchtest du ein Wurstbrot?", bn: "তুমি কি একটা সসেজ-রুটি খাবে?", en: "Would you like a sausage sandwich?" }, { speaker: "Rahim", de: "Nein, danke. Ich esse kein Schweinefleisch.", bn: "না, ধন্যবাদ। আমি শূকরের মাংস খাই না।", en: "No, thanks. I do not eat pork." }, { speaker: "Kollege", de: "Kein Problem. Das Käsebrot ist ohne Fleisch.", bn: "সমস্যা নেই। পনিরের রুটিতে মাংস নেই।", en: "No problem. The cheese sandwich has no meat." }, { speaker: "Rahim", de: "Super, das nehme ich gern.", bn: "দারুণ, ওটা নেব।", en: "Great, I will take that." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "accusative", "Complete: Ich möchte ___ Kaffee.", ["einen", "ein", "eine", "einem"], 0, "Kaffee পুরুষবাচক; Akkusativ-এ einen।", "Kaffee is masculine: einen."),
    mcq(U, 2, 'grammar', "accusative", "Complete: Er isst ___ Brot.", ["ein", "einen", "eine", "einer"], 0, "Brot ক্লীব; Akkusativ-এ বদলায় না: ein।", "Brot is neuter: ein stays."),
    mcq(U, 3, 'grammar', "möchten", "Complete: Sie (she) ___ ein Wasser.", ["möchte", "möchtet", "möchten", "möchtest"], 0, "er/sie-রূপ: möchte (শেষে t নেই)।", "er/sie form: möchte."),
    mcq(U, 4, 'grammar', "accusative", "Complete: Ich esse ___ Fisch.", ["keinen", "kein", "keine", "nicht"], 0, "Fisch পুরুষবাচক; অস্বীকারে keinen।", "Fisch is masculine: keinen."),
    mcq(U, 5, 'vocabulary', "food", "\"Ich esse kein Schweinefleisch\" means:", ["I do not eat pork.", "I do not eat chicken.", "I do not eat beef.", "I do not eat fish."], 0, "Schweinefleisch = শূকরের মাংস।", "Schweinefleisch is pork."),
    mcq(U, 6, 'vocabulary', "food", "What is \"lecker\"?", ["tasty", "expensive", "cold", "hungry"], 0, "lecker = সুস্বাদু।", "lecker means tasty."),
    mcq(U, 7, 'reading', "menu", "Read the menu: \"Tagessuppe 4,50 € – Hähnchen mit Reis 9,90 € – Salat 6,00 €\". How much is the chicken with rice?", ["9,90 €", "4,50 €", "6,00 €", "10,90 €"], 0, "ভাতসহ মুরগির দাম 9,90 €।", "The chicken with rice costs 9,90 €."),
    mcq(U, 8, 'reading', "menu", "Same menu. Which dish is the cheapest?", ["Tagessuppe", "Salat", "Hähnchen mit Reis", "They cost the same."], 0, "সবচেয়ে কম দাম Tagessuppe (৪.৫০)।", "The soup is cheapest at 4,50 €."),
  ],
  writing: { id: `${U}-w`, taskBn: "একজন জার্মান সহকর্মী আপনাকে দাওয়াত দিয়েছেন। একটি বার্তায় লিখুন আপনি কী খান, কী পান করেন আর কী খান না।", taskEn: "A German colleague has invited you. Write a message saying what you eat and drink and what you do not eat.", minWords: 20, maxWords: 45, usefulPhrases: ["Ich esse gern ...", "Ich trinke ...", "Ich esse kein/keinen ...", "Vielen Dank für die Einladung!"], model: "Liebe Anna,\nvielen Dank für die Einladung! Ich esse gern Reis und Hähnchen. Ich trinke Tee oder Wasser. Ich esse kein Schweinefleisch und trinke keinen Alkohol.\nBis Samstag!\nNadia", checklist: ["কী খান আর কী খান না দুটোই লিখেছি", "kein/keinen সঠিক", "ধন্যবাদ দিয়েছি"] },
  speaking: { id: `${U}-s`, promptDe: "Sie sind in einem Café. Bestellen Sie ein Getränk und etwas zu essen und fragen Sie nach dem Preis.", promptBn: "আপনি একটি ক্যাফেতে। একটি পানীয় ও কিছু খাবার অর্ডার দিন এবং দাম জিজ্ঞেস করুন।", sample: "Guten Tag! Ich möchte einen Kaffee und ein Stück Kuchen, bitte. Was kostet das?", checklist: ["Ich möchte ব্যবহার করেছি", "einen/ein ঠিক", "bitte বলেছি", "দাম জিজ্ঞেস করেছি"] },
};
