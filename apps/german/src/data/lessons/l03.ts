import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l03';
export const l03: Lesson = {
  id: U, unit: 3,
  objectives: ["জার্মানে দিনের সময় অনুযায়ী শুভেচ্ছা জানাতে পারব।", "du আর Sie-এর পার্থক্য বুঝে সঠিকটি ব্যবহার করতে পারব।", "বিদায় জানাতে ও ধন্যবাদ দিতে পারব।"],
  vocabulary: [
    vocab(U, 1, "Hallo", "–", "হালো", 'phrase', "হ্যালো (অনানুষ্ঠানিক)", "hello", "greetings", ["Hallo, Karim!", "হ্যালো, করিম!", "Hello, Karim!"]),
    vocab(U, 2, "Guten Morgen", "–", "গুটেন মরগেন", 'phrase', "সুপ্রভাত", "good morning", "greetings", ["Guten Morgen, Frau Weber!", "সুপ্রভাত, মিসেস ভেবার!", "Good morning, Ms Weber!"]),
    vocab(U, 3, "Guten Tag", "–", "গুটেন টাক", 'phrase', "শুভ দিন (আনুষ্ঠানিক)", "good day, hello", "greetings", ["Guten Tag, Herr Schmidt.", "শুভ দিন, মিস্টার শমিট।", "Hello, Mr Schmidt."]),
    vocab(U, 4, "Guten Abend", "–", "গুটেন আবেন্ট", 'phrase', "শুভ সন্ধ্যা", "good evening", "greetings", ["Guten Abend, wie geht es Ihnen?", "শুভ সন্ধ্যা, আপনি কেমন আছেন?", "Good evening, how are you?"]),
    vocab(U, 5, "Gute Nacht", "–", "গুটে নাখট", 'phrase', "শুভ রাত্রি (ঘুমানোর আগে)", "good night", "greetings", ["Gute Nacht, Mama!", "শুভ রাত্রি, মা!", "Good night, Mum!"]),
    vocab(U, 6, "Tschüss", "–", "চুস", 'phrase', "বিদায় (অনানুষ্ঠানিক)", "bye", "greetings", ["Tschüss, bis morgen!", "বিদায়, কাল দেখা হবে!", "Bye, see you tomorrow!"]),
    vocab(U, 7, "Auf Wiedersehen", "–", "আউফ ভিডারজেয়েন", 'phrase', "বিদায় (আনুষ্ঠানিক)", "goodbye", "greetings", ["Auf Wiedersehen, Frau Becker.", "বিদায়, মিসেস বেকার।", "Goodbye, Ms Becker."]),
    vocab(U, 8, "danke", "–", "ডাংকে", 'phrase', "ধন্যবাদ", "thank you", "politeness", ["Danke, das ist nett.", "ধন্যবাদ, আপনি খুব ভালো।", "Thanks, that is kind."]),
    vocab(U, 9, "bitte", "–", "বিটে", 'phrase', "দয়া করে / এই নিন", "please / you are welcome", "politeness", ["Ein Wasser, bitte.", "এক গ্লাস পানি, দয়া করে।", "A water, please."]),
    vocab(U, 10, "der Herr", "die Herren", "ডেয়ার হের", 'noun', "জনাব, ভদ্রলোক", "Mr, gentleman", "people", ["Guten Tag, Herr Müller.", "শুভ দিন, মিস্টার মুলার।", "Hello, Mr Müller."]),
    vocab(U, 11, "die Frau", "die Frauen", "ডি ফ্রাউ", 'noun', "মহিলা, মিসেস", "woman, Ms", "people", ["Das ist Frau Klein.", "ইনি মিসেস ক্লাইন।", "This is Ms Klein."]),
  ],
  grammar: [
    grammar(U, 1, { name: "du und Sie", form: "du (বন্ধু, পরিবার, শিশু) / Sie (অপরিচিত, অফিস, বড়দের)", bn: "জার্মানে \"তুমি\" দুই রকম: পরিচিত মানুষকে du, আর অপরিচিত বা আনুষ্ঠানিক ক্ষেত্রে Sie (সবসময় বড় হাতের S)। অফিস, দোকান ও শিক্ষকের সাথে Sie বলুন।", en: "German has two words for \"you\": du for friends, family and children, Sie (always capital S) for strangers and formal situations.", whenToUse: "Use Sie with officials, shop staff, teachers and anyone you do not know. Switch to du only when the other person offers it.",
      examples: [{ de: "Wie heißt du, Anna?", bn: "আনা, তোমার নাম কী?", en: "What is your name, Anna?", kind: 'positive' }, { de: "Ich sage nicht du zu meinem Lehrer.", bn: "আমি আমার শিক্ষককে du বলি না।", en: "I do not say du to my teacher.", kind: 'negative' }, { de: "Wie heißen Sie?", bn: "আপনার নাম কী?", en: "What is your name? (formal)", kind: 'question' }],
      commonMistakes: ["অফিসে কর্মকর্তাকে du বলা", "Sie ছোট হাতের s দিয়ে লেখা"] }),
    grammar(U, 2, { name: "Wie geht's?", form: "Wie geht es dir? (du) / Wie geht es Ihnen? (Sie) – Gut, danke. Und dir/Ihnen?", bn: "কেমন আছেন জিজ্ঞেস করতে Wie geht es dir? (du) বা Wie geht es Ihnen? (Sie) বলুন। উত্তর: Gut, danke. (ভালো, ধন্যবাদ।) এরপর ফিরতি প্রশ্ন করুন: Und dir? / Und Ihnen?", en: "Ask \"How are you?\" with Wie geht es dir? (du) or Wie geht es Ihnen? (Sie). Answer Gut, danke and ask back.", whenToUse: "In greetings with people you know; with strangers a simple Guten Tag is often enough.",
      examples: [{ de: "Mir geht es gut, danke.", bn: "আমি ভালো আছি, ধন্যবাদ।", en: "I am fine, thank you.", kind: 'positive' }, { de: "Mir geht es nicht so gut.", bn: "আমি তেমন ভালো নেই।", en: "I am not so well.", kind: 'negative' }, { de: "Wie geht es Ihnen, Herr Hoque?", bn: "মিস্টার হক, আপনি কেমন আছেন?", en: "How are you, Mr Hoque?", kind: 'question' }],
      commonMistakes: ["Wie geht es Sie? (ভুল, হবে Ihnen)", "উত্তরে Ich bin gut বলা (স্বাভাবিক উত্তর Mir geht es gut)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "সকালে অফিসে", lines: [{ speaker: "Rahim", de: "Guten Morgen, Frau Wagner!", bn: "সুপ্রভাত, মিসেস ভাগনার!", en: "Good morning, Ms Wagner!" }, { speaker: "Frau Wagner", de: "Guten Morgen, Herr Uddin. Wie geht es Ihnen?", bn: "সুপ্রভাত, মিস্টার উদ্দিন। আপনি কেমন আছেন?", en: "Good morning, Mr Uddin. How are you?" }, { speaker: "Rahim", de: "Gut, danke. Und Ihnen?", bn: "ভালো, ধন্যবাদ। আর আপনি?", en: "Fine, thanks. And you?" }, { speaker: "Frau Wagner", de: "Auch gut, danke.", bn: "আমিও ভালো, ধন্যবাদ।", en: "Also fine, thanks." }] },
    { id: 'd2', title: "বন্ধুর সাথে", lines: [{ speaker: "Nadia", de: "Hallo, Tom! Wie geht's?", bn: "হ্যালো, টম! কেমন আছ?", en: "Hi, Tom! How are you?" }, { speaker: "Tom", de: "Super! Und dir?", bn: "খুব ভালো! আর তুমি?", en: "Great! And you?" }, { speaker: "Nadia", de: "Nicht so gut. Ich bin müde.", bn: "তেমন ভালো না। আমি ক্লান্ত।", en: "Not so good. I am tired." }, { speaker: "Tom", de: "Oh, schade. Tschüss, bis morgen!", bn: "ওহ, দুঃখজনক। বিদায়, কাল দেখা হবে!", en: "Oh, too bad. Bye, see you tomorrow!" }] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', "greetings", "It is 8 o'clock in the morning. What do you say?", ["Guten Morgen", "Gute Nacht", "Guten Abend", "Tschüss"], 0, "সকালে বলা হয় Guten Morgen। Gute Nacht শুধু ঘুমানোর আগে।", "In the morning you say Guten Morgen. Gute Nacht is only for bedtime."),
    mcq(U, 2, 'vocabulary', "greetings", "Which goodbye is formal?", ["Auf Wiedersehen", "Tschüss", "Hallo", "Bis dann"], 0, "Auf Wiedersehen আনুষ্ঠানিক বিদায়। Tschüss বন্ধুদের সাথে।", "Auf Wiedersehen is the formal goodbye. Tschüss is informal."),
    mcq(U, 3, 'vocabulary', "politeness", "Someone gives you a coffee. What do you say?", ["Danke!", "Bitte schön, Herr!", "Gute Nacht!", "Auf Wiedersehen!"], 0, "কিছু পেলে ধন্যবাদ দিন: Danke!", "When you receive something, say Danke!"),
    mcq(U, 4, 'grammar', "du-Sie", "You meet an officer at the Bürgeramt. Which question is right?", ["Wie heißen Sie?", "Wie heißt du?", "Wie heißen du?", "Wie heißt Sie?"], 0, "অফিসে অপরিচিতকে Sie বলুন, আর Sie-এর সাথে ক্রিয়া heißen।", "Use Sie with an officer; with Sie the verb form is heißen."),
    mcq(U, 5, 'grammar', "du-Sie", "Complete: Wie geht es ___, Frau Klein?", ["Ihnen", "Sie", "du", "dich"], 0, "Wie geht es-এর পরে আনুষ্ঠানিক রূপ Ihnen, অনানুষ্ঠানিক রূপ dir।", "After Wie geht es the formal form is Ihnen (informal: dir)."),
    mcq(U, 6, 'grammar', "du-Sie", "Which is a natural answer to \"Wie geht es dir?\"", ["Gut, danke.", "Ich heiße gut.", "Guten Tag, danke.", "Bitte, gut."], 0, "স্বাভাবিক উত্তর: Gut, danke. (ভালো, ধন্যবাদ।)", "The natural answer is Gut, danke."),
    mcq(U, 7, 'reading', "dialogue", "Read: \"Guten Abend, Herr Ali. – Guten Abend, Frau Roth. Wie geht es Ihnen? – Danke, gut.\" What time of day is it?", ["evening", "morning", "night, before sleep", "midday"], 0, "Guten Abend মানে শুভ সন্ধ্যা, তাই এখন সন্ধ্যা।", "Guten Abend means it is evening."),
    mcq(U, 8, 'reading', "dialogue", "Read: \"Hallo, Mia! – Hallo, Sami! Wie geht's? – Nicht so gut.\" How is Sami?", ["not so well", "very well", "fine, thanks", "tired but happy"], 0, "Nicht so gut মানে তেমন ভালো না।", "Nicht so gut means not so well."),
  ],
  writing: { id: `${U}-w`, taskBn: "একজন নতুন সহকর্মীকে আনুষ্ঠানিকভাবে শুভেচ্ছা জানিয়ে একটি ছোট বার্তা লিখুন: শুভেচ্ছা, তিনি কেমন আছেন জিজ্ঞেস করুন, বিদায় জানান।", taskEn: "Write a short formal greeting to a new colleague: greet them, ask how they are, say goodbye.", minWords: 12, maxWords: 30, usefulPhrases: ["Guten Tag", "Wie geht es Ihnen?", "Auf Wiedersehen"], model: "Guten Tag, Frau Schneider!\nWie geht es Ihnen? Mir geht es gut, danke.\nAuf Wiedersehen und bis morgen!\nRahim", checklist: ["Sie ব্যবহার করেছি, du নয়", "শুভেচ্ছা দিয়ে শুরু করেছি", "বিদায় দিয়ে শেষ করেছি", "নামের আগে Herr বা Frau লিখেছি"] },
  speaking: { id: `${U}-s`, promptDe: "Begrüßen Sie Ihre Lehrerin am Morgen und fragen Sie, wie es ihr geht.", promptBn: "সকালে আপনার শিক্ষিকাকে শুভেচ্ছা জানান এবং তিনি কেমন আছেন জিজ্ঞেস করুন।", sample: "Guten Morgen, Frau Lehmann! Wie geht es Ihnen?", checklist: ["Guten Morgen বলেছি", "Sie-রূপ Ihnen ব্যবহার করেছি", "প্রশ্নের শেষে কণ্ঠস্বর উঠেছে"] },
};
