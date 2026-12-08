import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l22';
export const l22: Lesson = {
  id: U, unit: 22,
  objectives: ["পোশাক ও রঙের নাম বলতে পারব।", "gefallen + Dativ দিয়ে পছন্দ বলতে পারব।", "দোকানে মাপ চাইতে ও welcher/dieser ব্যবহার করতে পারব।"],
  vocabulary: [
    vocab(U, 1, "die Jacke", "die Jacken", "ডি ইয়াকে", 'noun', "জ্যাকেট", "jacket", "clothes", ["Die Jacke ist warm.", "জ্যাকেটটা গরম।", "The jacket is warm."]),
    vocab(U, 2, "die Hose", "die Hosen", "ডি হোজে", 'noun', "প্যান্ট", "trousers", "clothes", ["Die Hose ist zu lang.", "প্যান্টটা খুব লম্বা।", "The trousers are too long."]),
    vocab(U, 3, "das Hemd", "die Hemden", "ডাস হেম্ট", 'noun', "শার্ট", "shirt", "clothes", ["Ich trage ein weißes Hemd.", "আমি একটা সাদা শার্ট পরেছি।", "I am wearing a white shirt."]),
    vocab(U, 4, "der Schuh", "die Schuhe", "ডেয়ার শু", 'noun', "জুতা", "shoe", "clothes", ["Die Schuhe sind bequem.", "জুতাগুলো আরামদায়ক।", "The shoes are comfortable."]),
    vocab(U, 5, "die Größe", "die Größen", "ডি গ্র্যোসে", 'noun', "মাপ, সাইজ", "size", "clothes", ["Haben Sie die Hose in Größe 32?", "প্যান্টটা কি ৩২ সাইজে আছে?", "Do you have the trousers in size 32?"]),
    vocab(U, 6, "anprobieren", "ich probiere an", "আনপ্রোবিরেন", 'verb', "পরে দেখা", "to try on", "shopping", ["Kann ich die Jacke anprobieren?", "আমি কি জ্যাকেটটা পরে দেখতে পারি?", "Can I try on the jacket?"]),
    vocab(U, 7, "gefallen", "es gefällt mir, sie gefallen mir", "গেফালেন", 'verb', "ভালো লাগা", "to please, to like", "shopping", ["Das Hemd gefällt mir.", "শার্টটা আমার ভালো লাগে।", "I like the shirt."]),
    vocab(U, 8, "tragen", "ich trage, du trägst", "ট্রাগেন", 'verb', "পরা; বহন করা", "to wear; carry", "clothes", ["Im Winter trage ich einen Mantel.", "শীতে আমি একটা কোট পরি।", "In winter I wear a coat."]),
    vocab(U, 9, "schwarz", "–", "শভার্ৎস", 'adjective', "কালো", "black", "colours", ["Ich suche schwarze Schuhe.", "আমি কালো জুতা খুঁজছি।", "I am looking for black shoes."]),
    vocab(U, 10, "blau", "–", "ব্লাউ", 'adjective', "নীল", "blue", "colours", ["Die blaue Jacke ist schön.", "নীল জ্যাকেটটা সুন্দর।", "The blue jacket is nice."]),
    vocab(U, 11, "die Umkleidekabine", "die Umkleidekabinen", "ডি উমক্লাইডেকাবিনে", 'noun', "পোশাক পরিবর্তনের কক্ষ", "changing room", "shopping", ["Die Umkleidekabine ist dort hinten.", "পোশাক বদলানোর ঘর ওই পেছনে।", "The changing room is at the back."]),
  ],
  grammar: [
    grammar(U, 1, { name: "gefallen + Dativ", form: "mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen + gefällt (Singular) / gefallen (Plural)", bn: "gefallen-এ যে জিনিস ভালো লাগে সেটি কর্তা, আর যার ভালো লাগে সে Dativ-এ: Die Jacke gefällt mir (জ্যাকেটটি আমাকে খুশি করে)। বহুবচন জিনিসে gefallen।", en: "With gefallen the thing liked is the subject and the person is in the dative: Die Jacke gefällt mir. Plural things: gefallen.", whenToUse: "Shopping, giving opinions about clothes, flats, towns.",
      examples: [{ de: "Die Schuhe gefallen ihm sehr.", bn: "জুতাগুলো তার খুব ভালো লাগে।", en: "He likes the shoes a lot.", kind: 'positive' }, { de: "Die Farbe gefällt mir nicht.", bn: "রংটা আমার ভালো লাগে না।", en: "I do not like the colour.", kind: 'negative' }, { de: "Wie gefällt Ihnen das Hemd?", bn: "শার্টটা আপনার কেমন লাগছে?", en: "How do you like the shirt?", kind: 'question' }],
      commonMistakes: ["Ich gefalle die Jacke (উল্টো)", "Die Schuhe gefällt mir (বহুবচনে gefallen)"] }),
    grammar(U, 2, { name: "welcher? / dieser", form: "welcher (m), welche (f, Pl), welches (n); dieser, diese, dieses – Endungen wie der, die, das", bn: "\"কোনটা?\" জিজ্ঞেস করতে welcher, \"এইটা\" বলতে dieser। শেষাংশ আর্টিকেলের মতো: der → welcher/dieser, die → welche/diese, das → welches/dieses।", en: "welcher asks \"which?\", dieser means \"this\". Endings follow der/die/das.", whenToUse: "Choosing between items in a shop.",
      examples: [{ de: "Diese Jacke nehme ich.", bn: "এই জ্যাকেটটা নেব।", en: "I will take this jacket.", kind: 'positive' }, { de: "Dieses Hemd ist nicht billig.", bn: "এই শার্টটা সস্তা নয়।", en: "This shirt is not cheap.", kind: 'negative' }, { de: "Welche Größe haben Sie?", bn: "আপনার সাইজ কত?", en: "What size are you?", kind: 'question' }],
      commonMistakes: ["Welcher Jacke? (Jacke স্ত্রীবাচক: Welche)", "dieses Hose (হবে diese)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "কাপড়ের দোকানে", lines: [{ speaker: "Verkäuferin", de: "Kann ich Ihnen helfen?", bn: "আমি কি আপনাকে সাহায্য করতে পারি?", en: "Can I help you?" }, { speaker: "Sami", de: "Ja, ich suche eine Winterjacke.", bn: "হ্যাঁ, আমি একটা শীতের জ্যাকেট খুঁজছি।", en: "Yes, I am looking for a winter jacket." }, { speaker: "Verkäuferin", de: "Welche Größe haben Sie?", bn: "আপনার সাইজ কত?", en: "What size are you?" }, { speaker: "Sami", de: "M, glaube ich. Kann ich diese hier anprobieren?", bn: "মনে হয় M। আমি কি এটা পরে দেখতে পারি?", en: "M, I think. Can I try this one on?" }] },
    { id: 'd2', title: "পরে দেখার পর", lines: [{ speaker: "Verkäuferin", de: "Und? Wie gefällt Ihnen die Jacke?", bn: "তো? জ্যাকেটটা কেমন লাগছে?", en: "Well? How do you like the jacket?" }, { speaker: "Sami", de: "Sie gefällt mir, aber sie ist zu klein.", bn: "ভালো লাগছে, কিন্তু খুব ছোট।", en: "I like it, but it is too small." }, { speaker: "Verkäuferin", de: "Hier ist sie in L.", bn: "এই যে, L সাইজে।", en: "Here it is in L." }, { speaker: "Sami", de: "Perfekt, die passt. Was kostet sie?", bn: "দারুণ, এটা ঠিক মাপ। দাম কত?", en: "Perfect, it fits. How much is it?" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "gefallen", "Complete: Die Schuhe ___ mir.", ["gefallen", "gefällt", "gefalle", "gefallt"], 0, "বহুবচন কর্তা (die Schuhe) → gefallen।", "Plural subject: gefallen."),
    mcq(U, 2, 'grammar', "gefallen", "\"She likes the shirt\":", ["Das Hemd gefällt ihr.", "Sie gefällt das Hemd.", "Das Hemd gefällt sie.", "Ihr gefallen das Hemd ist."], 0, "জিনিস কর্তা, মানুষ Dativ (ihr)।", "Thing = subject, person = dative."),
    mcq(U, 3, 'grammar', "welcher", "Complete: ___ Jacke möchten Sie?", ["Welche", "Welcher", "Welches", "Welchen"], 0, "Jacke স্ত্রীবাচক: Welche।", "Jacke is feminine: Welche."),
    mcq(U, 4, 'grammar', "dieser", "Complete: ___ Hemd ist schön.", ["Dieses", "Dieser", "Diese", "Diesen"], 0, "Hemd ক্লীব: Dieses।", "Hemd is neuter: Dieses."),
    mcq(U, 5, 'vocabulary', "clothes", "\"anprobieren\" means:", ["to try on", "to buy", "to return", "to wash"], 0, "anprobieren = পরে দেখা।", "anprobieren means to try on."),
    mcq(U, 6, 'vocabulary', "clothes", "\"die Größe\" in a clothes shop is:", ["the size", "the colour", "the price", "the shop"], 0, "Größe = মাপ।", "Größe is the size."),
    mcq(U, 7, 'reading', "notice", "Read: \"Sommerschlussverkauf! Alle Hosen −30 %. Umtausch nur mit Kassenbon.\" What do you need to exchange a product?", ["the receipt", "the bag", "your ID", "the label"], 0, "Kassenbon = রসিদ।", "Kassenbon is the receipt."),
    mcq(U, 8, 'reading', "notice", "Same notice: what is reduced by 30 %?", ["all trousers", "all shoes", "all jackets", "everything"], 0, "Alle Hosen −30 % = সব প্যান্টে ৩০% ছাড়।", "All trousers are 30 % off."),
  ],
  writing: { id: `${U}-w`, taskBn: "অনলাইনে কেনা একটি জ্যাকেট নিয়ে বন্ধুকে বার্তা লিখুন: রং, মাপ, কেমন লাগছে, দাম।", taskEn: "Write to a friend about a jacket you bought online: colour, size, whether you like it, price.", minWords: 30, maxWords: 60, usefulPhrases: ["Ich habe ... gekauft.", "Sie gefällt mir ...", "Die Größe ...", "Sie hat ... gekostet."], model: "Hallo Lena,\nich habe online eine neue Winterjacke gekauft. Sie ist dunkelblau und sehr warm. Die Farbe gefällt mir sehr, aber die Größe M ist ein bisschen zu klein. Ich tausche sie gegen L. Sie hat nur 59 Euro gekostet.\nBis bald!\nSami", checklist: ["gefallen-এর সঠিক রূপ", "Dativ (mir) ঠিক", "রং ও মাপ লিখেছি"] },
  speaking: { id: `${U}-s`, promptDe: "Sie sind im Kleidergeschäft. Fragen Sie nach einer Größe, probieren Sie etwas an und sagen Sie, wie es Ihnen gefällt.", promptBn: "আপনি কাপড়ের দোকানে। একটি মাপ চান, কিছু পরে দেখুন এবং কেমন লাগছে বলুন।", sample: "Entschuldigung, haben Sie diese Hose in Größe 34? Kann ich sie anprobieren? – Sie gefällt mir, aber sie ist zu lang.", checklist: ["সাইজ চেয়েছি", "anprobieren ঠিক বলেছি", "gefällt mir দিয়ে মতামত দিয়েছি"] },
};
