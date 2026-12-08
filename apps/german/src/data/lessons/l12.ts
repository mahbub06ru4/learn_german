import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l12';
export const l12: Lesson = {
  id: U, unit: 12,
  objectives: ["সুপারমার্কেটে জিনিস কিনতে পারব।", "দাম জিজ্ঞেস ও বুঝতে পারব।", "বিশেষ্যের বহুবচন রূপ চিনতে পারব।"],
  vocabulary: [
    vocab(U, 1, "kaufen", "ich kaufe, du kaufst", "কাউফেন", 'verb', "কেনা", "to buy", "shopping", ["Ich kaufe Milch und Eier.", "আমি দুধ আর ডিম কিনছি।", "I am buying milk and eggs."]),
    vocab(U, 2, "kosten", "es kostet, sie kosten", "কস্টেন", 'verb', "দাম হওয়া", "to cost", "shopping", ["Was kostet ein Kilo Tomaten?", "এক কেজি টমেটোর দাম কত?", "How much is a kilo of tomatoes?"]),
    vocab(U, 3, "das Ei", "die Eier", "ডাস আই", 'noun', "ডিম", "egg", "food", ["Ich brauche sechs Eier.", "আমার ছয়টা ডিম লাগবে।", "I need six eggs."]),
    vocab(U, 4, "die Milch", "–", "ডি মিলশ", 'noun', "দুধ", "milk", "food", ["Die Milch ist im Kühlregal.", "দুধ ঠান্ডা তাকে আছে।", "The milk is in the fridge section."]),
    vocab(U, 5, "die Tomate", "die Tomaten", "ডি টোমাটে", 'noun', "টমেটো", "tomato", "food", ["Die Tomaten sind heute billig.", "আজ টমেটো সস্তা।", "The tomatoes are cheap today."]),
    vocab(U, 6, "der Apfel", "die Äpfel", "ডেয়ার আপফেল", 'noun', "আপেল", "apple", "food", ["Ein Kilo Äpfel kostet zwei Euro.", "এক কেজি আপেলের দাম দুই ইউরো।", "A kilo of apples costs two euros."]),
    vocab(U, 7, "die Kartoffel", "die Kartoffeln", "ডি কার্টোফেল", 'noun', "আলু", "potato", "food", ["Wir kochen Kartoffeln mit Curry.", "আমরা তরকারি দিয়ে আলু রান্না করি।", "We cook potatoes with curry."]),
    vocab(U, 8, "die Kasse", "die Kassen", "ডি কাসে", 'noun', "ক্যাশ কাউন্টার", "checkout", "shopping", ["Bitte zahlen Sie an der Kasse.", "দয়া করে ক্যাশ কাউন্টারে টাকা দিন।", "Please pay at the checkout."]),
    vocab(U, 9, "teuer", "teurer, am teuersten", "টয়ার", 'adjective', "দামি", "expensive", "shopping", ["Das Fleisch ist sehr teuer.", "মাংসটা খুব দামি।", "The meat is very expensive."]),
    vocab(U, 10, "billig", "billiger, am billigsten", "বিলিশ", 'adjective', "সস্তা", "cheap", "shopping", ["Reis ist hier billig.", "এখানে চাল সস্তা।", "Rice is cheap here."]),
    vocab(U, 11, "brauchen", "ich brauche, du brauchst", "ব্রাউখেন", 'verb', "দরকার হওয়া", "to need", "shopping", ["Brauchen Sie eine Tüte?", "আপনার কি একটা ব্যাগ লাগবে?", "Do you need a bag?"]),
  ],
  grammar: [
    grammar(U, 1, { name: "Plural der Nomen", form: "-e (Tag → Tage), -en/-n (Tomate → Tomaten), -er (Ei → Eier), -s (Auto → Autos), Umlaut (Apfel → Äpfel)", bn: "জার্মান বহুবচনের কয়েকটি ধরন আছে, তবে সব শব্দের জন্য নিশ্চিত নিয়ম নেই। প্রতিটি শব্দ বহুবচনসহ শিখুন। বহুবচনের আর্টিকেল সবসময় die।", en: "German plurals follow several patterns, but there is no rule that works every time. Learn each noun with its plural. The plural article is always die.", whenToUse: "Shopping lists, counting, everyday talk.",
      examples: [{ de: "Ich kaufe drei Äpfel und zwei Kartoffeln.", bn: "আমি তিনটি আপেল ও দুটি আলু কিনছি।", en: "I am buying three apples and two potatoes.", kind: 'positive' }, { de: "Wir haben keine Eier mehr.", bn: "আমাদের আর ডিম নেই।", en: "We have no eggs left.", kind: 'negative' }, { de: "Wo sind die Tomaten?", bn: "টমেটো কোথায়?", en: "Where are the tomatoes?", kind: 'question' }],
      commonMistakes: ["সবসময় -s যোগ করা (die Tomates নয়)", "Apfel-এর বহুবচনে উমলাউট ভুলে যাওয়া"] }),
    grammar(U, 2, { name: "Was kostet ...? / Wie viel kostet ...?", form: "Was kostet der Reis? – Er kostet 3 Euro. / Was kosten die Eier? – Sie kosten ...", bn: "দাম জানতে Was kostet ...? (একবচন) বা Was kosten ...? (বহুবচন)। উত্তরে er/sie/es আর্টিকেল অনুযায়ী। দাম লেখা হয় কমা দিয়ে: 2,50 € (বলা হয় zwei Euro fünfzig)।", en: "Ask Was kostet ...? (singular) or Was kosten ...? (plural). Prices use a comma: 2,50 € is said zwei Euro fünfzig.", whenToUse: "Shops, markets, menus.",
      examples: [{ de: "Die Kartoffeln kosten einen Euro neunzig.", bn: "আলুর দাম এক ইউরো নব্বই।", en: "The potatoes cost one euro ninety.", kind: 'positive' }, { de: "Das kostet nicht viel.", bn: "এটার দাম বেশি না।", en: "That does not cost much.", kind: 'negative' }, { de: "Wie viel kostet ein Kilo Reis?", bn: "এক কেজি চালের দাম কত?", en: "How much does a kilo of rice cost?", kind: 'question' }],
      commonMistakes: ["Was kostet die Eier? (বহুবচনে kosten)", "2.50 লেখা (জার্মানে 2,50)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "সুপারমার্কেটে", lines: [{ speaker: "Karim", de: "Entschuldigung, wo ist der Reis?", bn: "মাফ করবেন, চাল কোথায়?", en: "Excuse me, where is the rice?" }, { speaker: "Mitarbeiterin", de: "Der Reis ist dort, neben den Nudeln.", bn: "চাল ওখানে, নুডলসের পাশে।", en: "The rice is there, next to the pasta." }, { speaker: "Karim", de: "Danke. Und haben Sie Linsen?", bn: "ধন্যবাদ। আর ডাল আছে?", en: "Thanks. And do you have lentils?" }, { speaker: "Mitarbeiterin", de: "Ja, auch dort.", bn: "হ্যাঁ, ওখানেও আছে।", en: "Yes, there too." }] },
    { id: 'd2', title: "ক্যাশ কাউন্টারে", lines: [{ speaker: "Kassierer", de: "Das macht zwölf Euro achtzig.", bn: "মোট বারো ইউরো আশি।", en: "That comes to twelve euros eighty." }, { speaker: "Nadia", de: "Kann ich mit Karte zahlen?", bn: "আমি কি কার্ডে পরিশোধ করতে পারি?", en: "Can I pay by card?" }, { speaker: "Kassierer", de: "Ja, natürlich. Brauchen Sie eine Tüte?", bn: "হ্যাঁ, অবশ্যই। ব্যাগ লাগবে?", en: "Yes, of course. Do you need a bag?" }, { speaker: "Nadia", de: "Nein, danke. Ich habe eine Tasche.", bn: "না, ধন্যবাদ। আমার কাছে ব্যাগ আছে।", en: "No, thanks. I have a bag." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "plural", "Plural of \"der Apfel\":", ["die Äpfel", "die Apfels", "die Apfeln", "die Äpfeln"], 0, "Apfel → Äpfel (উমলাউট)।", "Apfel → Äpfel."),
    mcq(U, 2, 'grammar', "plural", "Plural of \"das Ei\":", ["die Eier", "die Eis", "die Eie", "die Eien"], 0, "Ei-এর বহুবচন Eier (শেষে -er)।", "Ei → Eier."),
    mcq(U, 3, 'grammar', "kosten", "Complete: Was ___ die Tomaten?", ["kosten", "kostet", "kostest", "koste"], 0, "বহুবচন (die Tomaten) → kosten।", "Plural subject → kosten."),
    mcq(U, 4, 'grammar', "plural", "The plural article is always:", ["die", "der", "das", "den"], 0, "বহুবচনে সবসময় die।", "Plural article: die."),
    mcq(U, 5, 'vocabulary', "shopping", "Where do you pay?", ["an der Kasse", "in der Apotheke", "im Regal", "auf der Post"], 0, "Kasse = ক্যাশ কাউন্টার।", "You pay at the Kasse."),
    mcq(U, 6, 'vocabulary', "shopping", "Opposite of \"teuer\":", ["billig", "groß", "lecker", "neu"], 0, "teuer (দামি) এর বিপরীত billig (সস্তা)।", "The opposite of teuer is billig."),
    mcq(U, 7, 'reading', "ad", "Read the ad: \"Angebot! Bananen 1 kg nur 1,29 € (statt 1,79 €)\". What is the price now?", ["1,29 €", "1,79 €", "0,50 €", "12,90 €"], 0, "nur 1,29 € = এখন মাত্র ১.২৯।", "Now only 1,29 €."),
    mcq(U, 8, 'reading', "ad", "Same ad: how much do you save per kilo?", ["0,50 €", "1,29 €", "1,79 €", "0,29 €"], 0, "সাশ্রয়: 1,79 থেকে 1,29 বাদ দিলে 0,50।", "1,79 minus 1,29 is 0,50."),
  ],
  writing: { id: `${U}-w`, taskBn: "পরিবারের জন্য একটি বাজারের তালিকা লিখুন এবং একটি ছোট নোট যোগ করুন: কী কিনবেন, কতগুলো, আর কী লাগবে না।", taskEn: "Write a shopping list for your family with a short note: what you will buy, how many, and what you do not need.", minWords: 20, maxWords: 45, usefulPhrases: ["Ich kaufe ...", "Wir brauchen ...", "Wir haben noch ..."], model: "Einkaufsliste:\n2 kg Reis, 6 Eier, 1 Liter Milch, 1 kg Kartoffeln, 4 Tomaten.\nWir brauchen keine Äpfel, wir haben noch fünf. Ich kaufe auch Linsen für das Dal.", checklist: ["বহুবচন ঠিক আছে", "সংখ্যা ও পরিমাণ লিখেছি", "kein দিয়ে একটি বাক্য আছে"] },
  speaking: { id: `${U}-s`, promptDe: "Sie sind auf dem Markt. Fragen Sie nach dem Preis von Tomaten und Äpfeln und kaufen Sie etwas.", promptBn: "আপনি বাজারে। টমেটো ও আপেলের দাম জিজ্ঞেস করুন এবং কিছু কিনুন।", sample: "Guten Tag! Was kosten die Tomaten? Und was kostet ein Kilo Äpfel? Ich nehme ein Kilo Tomaten, bitte.", checklist: ["kosten/kostet ঠিক", "বহুবচন ঠিক উচ্চারণ করেছি", "পরিমাণ বলেছি"] },
};
