import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l23';
export const l23: Lesson = {
  id: U, unit: 23,
  objectives: ["আবহাওয়ার বর্ণনা দিতে পারব।", "মাস ও ঋতুর নাম বলতে পারব।", "আবহাওয়ার পূর্বাভাস বুঝতে পারব।"],
  vocabulary: [
    vocab(U, 1, "das Wetter", "–", "ডাস ভেটার", 'noun', "আবহাওয়া", "weather", "weather", ["Wie ist das Wetter heute?", "আজ আবহাওয়া কেমন?", "What is the weather like today?"]),
    vocab(U, 2, "regnen", "es regnet", "রেগনেন", 'verb', "বৃষ্টি হওয়া", "to rain", "weather", ["Es regnet seit Stunden.", "কয়েক ঘণ্টা ধরে বৃষ্টি হচ্ছে।", "It has been raining for hours."]),
    vocab(U, 3, "schneien", "es schneit", "শনাইয়েন", 'verb', "তুষার পড়া", "to snow", "weather", ["Im Dezember schneit es oft.", "ডিসেম্বরে প্রায়ই তুষার পড়ে।", "It often snows in December."]),
    vocab(U, 4, "die Sonne", "die Sonnen", "ডি জনে", 'noun', "সূর্য", "sun", "weather", ["Heute scheint die Sonne.", "আজ রোদ উঠেছে।", "The sun is shining today."]),
    vocab(U, 5, "der Wind", "die Winde", "ডেয়ার ভিন্ট", 'noun', "বাতাস", "wind", "weather", ["Der Wind ist sehr stark.", "বাতাস খুব জোরালো।", "The wind is very strong."]),
    vocab(U, 6, "kalt", "kälter", "কাল্ট", 'adjective', "ঠান্ডা", "cold", "weather", ["Im Winter ist es kalt.", "শীতে ঠান্ডা থাকে।", "It is cold in winter."]),
    vocab(U, 7, "warm", "wärmer", "ভার্ম", 'adjective', "উষ্ণ", "warm", "weather", ["Morgen wird es warm.", "কাল গরম হবে।", "It will be warm tomorrow."]),
    vocab(U, 8, "der Sommer", "die Sommer", "ডেয়ার জমার", 'noun', "গ্রীষ্মকাল", "summer", "seasons", ["Im Sommer ist es lange hell.", "গ্রীষ্মে অনেকক্ষণ আলো থাকে।", "In summer it stays light for a long time."]),
    vocab(U, 9, "der Winter", "die Winter", "ডেয়ার ভিন্টার", 'noun', "শীতকাল", "winter", "seasons", ["Der Winter in Deutschland ist lang.", "জার্মানির শীত লম্বা।", "Winter in Germany is long."]),
    vocab(U, 10, "der Grad", "die Grad", "ডেয়ার গ্রাট", 'noun', "ডিগ্রি", "degree", "weather", ["Es sind minus fünf Grad.", "মাইনাস পাঁচ ডিগ্রি।", "It is minus five degrees."]),
    vocab(U, 11, "bewölkt", "–", "বেভ্যোলক্ট", 'adjective', "মেঘলা", "cloudy", "weather", ["Der Himmel ist bewölkt.", "আকাশ মেঘলা।", "The sky is cloudy."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Wetter mit es", form: "Es regnet. Es schneit. Es ist kalt / warm / sonnig. Es sind 20 Grad.", bn: "আবহাওয়ার বাক্যে কর্তা সবসময় es (এর কোনো আসল অর্থ নেই): Es regnet (বৃষ্টি হচ্ছে)। তাপমাত্রা: Es sind 20 Grad (বহুবচন sind)।", en: "Weather sentences always use es as the subject: Es regnet. For temperature: Es sind 20 Grad.", whenToUse: "Small talk, weather forecasts, planning outings.",
      examples: [{ de: "Heute ist es sonnig und warm.", bn: "আজ রোদেলা আর উষ্ণ।", en: "Today it is sunny and warm.", kind: 'positive' }, { de: "Es regnet heute nicht.", bn: "আজ বৃষ্টি হচ্ছে না।", en: "It is not raining today.", kind: 'negative' }, { de: "Wie viel Grad sind es?", bn: "কত ডিগ্রি?", en: "How many degrees is it?", kind: 'question' }],
      commonMistakes: ["Regnet. (es বাদ পড়েছে)", "Es ist 20 Grad (স্বাভাবিক রূপ Es sind)"] }),
    grammar(U, 2, { name: "Monate und Jahreszeiten mit im", form: "im Januar, im Februar ... im Dezember; im Frühling, im Sommer, im Herbst, im Winter", bn: "মাস ও ঋতুর আগে im (in + dem)। সব মাস ও ঋতু পুরুষবাচক: der Mai, der Sommer।", en: "Months and seasons take im. All months and seasons are masculine.", whenToUse: "Talking about weather, holidays, birthdays and plans.",
      examples: [{ de: "Im Herbst ist es oft windig.", bn: "শরতে প্রায়ই বাতাস থাকে।", en: "In autumn it is often windy.", kind: 'positive' }, { de: "Im Juli schneit es nicht.", bn: "জুলাইয়ে তুষার পড়ে না।", en: "It does not snow in July.", kind: 'negative' }, { de: "Regnet es im April viel?", bn: "এপ্রিলে কি অনেক বৃষ্টি হয়?", en: "Does it rain a lot in April?", kind: 'question' }],
      commonMistakes: ["in Juli (হবে im Juli)", "am Sommer (হবে im Sommer)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "আবহাওয়া নিয়ে কথা", lines: [{ speaker: "Frau Klein", de: "Furchtbar, dieser Regen!", bn: "এই বৃষ্টি, ভয়ানক!", en: "Terrible, this rain!" }, { speaker: "Nadia", de: "Ja, und so kalt! In Dhaka sind es jetzt 30 Grad.", bn: "হ্যাঁ, আর এত ঠান্ডা! ঢাকায় এখন ৩০ ডিগ্রি।", en: "Yes, and so cold! It is 30 degrees in Dhaka now." }, { speaker: "Frau Klein", de: "Oh, das ist heiß! Gibt es in Bangladesch auch Winter?", bn: "ও, সেটা তো গরম! বাংলাদেশেও কি শীত আছে?", en: "Oh, that is hot! Is there winter in Bangladesh too?" }, { speaker: "Nadia", de: "Ja, im Dezember und Januar. Aber es schneit nie.", bn: "হ্যাঁ, ডিসেম্বর আর জানুয়ারিতে। কিন্তু কখনো তুষার পড়ে না।", en: "Yes, in December and January. But it never snows." }] },
    { id: 'd2', title: "পূর্বাভাস", lines: [{ speaker: "Radio", de: "Morgen ist es im Norden bewölkt, im Süden scheint die Sonne. Die Temperaturen liegen bei 15 Grad.", bn: "কাল উত্তরে মেঘলা, দক্ষিণে রোদ। তাপমাত্রা প্রায় ১৫ ডিগ্রি।", en: "Tomorrow it is cloudy in the north, sunny in the south. Temperatures around 15 degrees." }, { speaker: "Karim", de: "Wir wohnen im Süden. Wollen wir morgen in den Park gehen?", bn: "আমরা দক্ষিণে থাকি। কাল কি পার্কে যাব?", en: "We live in the south. Shall we go to the park tomorrow?" }, { speaker: "Sumi", de: "Gute Idee! Aber nimm eine Jacke mit.", bn: "ভালো বুদ্ধি! কিন্তু একটা জ্যাকেট নিয়ে নাও।", en: "Good idea! But take a jacket." }, { speaker: "Karim", de: "Klar, 15 Grad ist für mich kalt!", bn: "অবশ্যই, ১৫ ডিগ্রি আমার কাছে ঠান্ডা!", en: "Sure, 15 degrees is cold for me!" }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "weather", "Correct sentence:", ["Es regnet.", "Regnet.", "Er regnet.", "Das Wetter regnet."], 0, "আবহাওয়ায় কর্তা es।", "Weather uses es."),
    mcq(U, 2, 'grammar', "weather", "Complete: ___ sind 25 Grad.", ["Es", "Das", "Er", "Sie"], 0, "তাপমাত্রা: Es sind ... Grad।", "Temperature: Es sind ... Grad."),
    mcq(U, 3, 'grammar', "months", "Complete: ___ August ist es heiß.", ["Im", "Am", "Um", "In"], 0, "মাসের আগে im।", "im with months."),
    mcq(U, 4, 'grammar', "months", "Which article do all months have?", ["der", "die", "das", "none"], 0, "সব মাস পুরুষবাচক: der।", "All months are masculine."),
    mcq(U, 5, 'vocabulary', "weather", "\"bewölkt\" means:", ["cloudy", "windy", "sunny", "foggy"], 0, "bewölkt = মেঘলা।", "bewölkt means cloudy."),
    mcq(U, 6, 'vocabulary', "weather", "\"Es schneit\" means:", ["It is snowing.", "It is raining.", "It is shining.", "It is windy."], 0, "schneien = তুষার পড়া।", "schneien means to snow."),
    mcq(U, 7, 'reading', "forecast", "Read: \"Montag: Regen, 8 Grad. Dienstag: Sonne und Wolken, 12 Grad. Mittwoch: Sonne, 16 Grad.\" Which day is warmest?", ["Wednesday", "Monday", "Tuesday", "all the same"], 0, "Mittwoch: ১৬ ডিগ্রি, সবচেয়ে বেশি।", "Wednesday has 16 degrees."),
    mcq(U, 8, 'reading', "forecast", "Same forecast: when should you take an umbrella?", ["Monday", "Tuesday", "Wednesday", "never"], 0, "Montag: Regen = সোমবার বৃষ্টি।", "Monday: rain."),
  ],
  writing: { id: `${U}-w`, taskBn: "বাংলাদেশের এক বন্ধুকে জার্মানির আবহাওয়া নিয়ে লিখুন এবং বাংলাদেশের সাথে তুলনা করুন।", taskEn: "Write to a friend in Bangladesh about the weather in Germany and compare it with Bangladesh.", minWords: 35, maxWords: 70, usefulPhrases: ["Hier in Deutschland ist es ...", "Im Winter ...", "In Bangladesch ...", "Es regnet ..."], model: "Hallo Rafi,\nhier in Deutschland ist es jetzt Herbst. Es ist oft bewölkt und es regnet viel. Heute sind es nur 9 Grad! Im Winter schneit es manchmal. In Bangladesch ist es im Oktober noch warm, oder? Ich vermisse die Sonne.\nViele Grüße\nKarim", checklist: ["es দিয়ে আবহাওয়ার বাক্য", "im + মাস/ঋতু ঠিক", "তুলনা আছে"] },
  speaking: { id: `${U}-s`, promptDe: "Beschreiben Sie das Wetter heute und sagen Sie, welche Jahreszeit Sie am liebsten haben und warum.", promptBn: "আজকের আবহাওয়া বলুন এবং কোন ঋতু আপনার সবচেয়ে প্রিয় ও কেন বলুন।", sample: "Heute ist es kalt und bewölkt. Es sind sieben Grad. Am liebsten habe ich den Sommer, denn dann scheint die Sonne und es ist warm.", checklist: ["es ব্যবহার করেছি", "তাপমাত্রা বলেছি", "am liebsten দিয়ে পছন্দ বলেছি"] },
};
