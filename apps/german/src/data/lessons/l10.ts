import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l10';
export const l10: Lesson = {
  id: U, unit: 10,
  objectives: ["শহরের জায়গাগুলোর নাম বলতে পারব।", "der, die, das ব্যবহার করতে পারব।", "ein ও kein দিয়ে আছে/নেই বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "der Bahnhof", "die Bahnhöfe", "ডেয়ার বানহোফ", 'noun', "রেলস্টেশন", "train station", "town", ["Der Bahnhof ist im Zentrum.", "রেলস্টেশন শহরের কেন্দ্রে।", "The station is in the centre."]),
    vocab(U, 2, "die Apotheke", "die Apotheken", "ডি আপোটেকে", 'noun', "ফার্মেসি", "pharmacy", "town", ["Die Apotheke ist neben der Bank.", "ফার্মেসি ব্যাংকের পাশে।", "The pharmacy is next to the bank."]),
    vocab(U, 3, "das Krankenhaus", "die Krankenhäuser", "ডাস ক্রাংকেনহাউস", 'noun', "হাসপাতাল", "hospital", "town", ["Das Krankenhaus ist sehr groß.", "হাসপাতালটি অনেক বড়।", "The hospital is very big."]),
    vocab(U, 4, "die Bank", "die Banken", "ডি বাংক", 'noun', "ব্যাংক", "bank", "town", ["Die Bank öffnet um neun Uhr.", "ব্যাংক নয়টায় খোলে।", "The bank opens at nine o'clock."]),
    vocab(U, 5, "der Supermarkt", "die Supermärkte", "ডেয়ার জুপারমার্কট", 'noun', "সুপারমার্কেট", "supermarket", "town", ["Der Supermarkt ist bis 22 Uhr offen.", "সুপারমার্কেট রাত দশটা পর্যন্ত খোলা।", "The supermarket is open until 10 pm."]),
    vocab(U, 6, "die Schule", "die Schulen", "ডি শুলে", 'noun', "স্কুল", "school", "town", ["Die Schule ist nicht weit.", "স্কুল বেশি দূরে নয়।", "The school is not far."]),
    vocab(U, 7, "der Park", "die Parks", "ডেয়ার পার্ক", 'noun', "পার্ক", "park", "town", ["Im Park spielen Kinder.", "পার্কে শিশুরা খেলছে।", "Children play in the park."]),
    vocab(U, 8, "die Moschee", "die Moscheen", "ডি মোশে", 'noun', "মসজিদ", "mosque", "town", ["Die Moschee ist in der Bahnhofstraße.", "মসজিদটি বানহোফস্ট্রাসেতে।", "The mosque is on Bahnhofstraße."]),
    vocab(U, 9, "die Post", "–", "ডি পস্ট", 'noun', "ডাকঘর", "post office", "town", ["Ist hier eine Post in der Nähe?", "কাছে কোনো ডাকঘর আছে?", "Is there a post office nearby?"]),
    vocab(U, 10, "groß", "größer, am größten", "গ্রোস", 'adjective', "বড়", "big", "description", ["Berlin ist eine große Stadt.", "বার্লিন একটি বড় শহর।", "Berlin is a big city."]),
    vocab(U, 11, "klein", "kleiner, am kleinsten", "ক্লাইন", 'adjective', "ছোট", "small", "description", ["Unser Dorf ist klein.", "আমাদের গ্রামটি ছোট।", "Our village is small."]),
  ],
  grammar: [
    grammar(U, 1, { name: "der, die, das", form: "der (maskulin) / die (feminin) / das (neutral) / die (Plural)", bn: "জার্মানে প্রতিটি বিশেষ্যের লিঙ্গ আছে, যা সবসময় অর্থের সাথে মেলে না। তাই প্রতিটি শব্দ আর্টিকেলসহ মুখস্থ করুন: der Bahnhof, die Bank, das Krankenhaus। বহুবচনে সবসময় die।", en: "Every German noun has a gender, which often does not match its meaning. Learn every noun with its article. The plural article is always die.", whenToUse: "Every time you use a noun.",
      examples: [{ de: "Das Krankenhaus ist neu.", bn: "হাসপাতালটি নতুন।", en: "The hospital is new.", kind: 'positive' }, { de: "Der Park ist nicht groß.", bn: "পার্কটি বড় নয়।", en: "The park is not big.", kind: 'negative' }, { de: "Ist die Apotheke offen?", bn: "ফার্মেসি কি খোলা?", en: "Is the pharmacy open?", kind: 'question' }],
      commonMistakes: ["লিঙ্গ অনুমান করা, মুখস্থ না করা", "বহুবচনে der বা das বলা"] }),
    grammar(U, 2, { name: "ein / kein", form: "ein (der, das) / eine (die); kein / keine / Plural: keine", bn: "ein মানে \"একটি\", kein মানে \"কোনো ... নেই\"। বিশেষ্য অস্বীকার করতে nicht নয়, kein ব্যবহার হয়: Hier ist keine Bank।", en: "ein means a/an; kein means no/not a. Negate a noun with kein, not nicht.", whenToUse: "Saying what there is and is not in a place.",
      examples: [{ de: "Hier gibt es eine Moschee.", bn: "এখানে একটি মসজিদ আছে।", en: "There is a mosque here.", kind: 'positive' }, { de: "Das ist kein Hotel, das ist ein Krankenhaus.", bn: "এটা হোটেল নয়, এটা হাসপাতাল।", en: "That is not a hotel, it is a hospital.", kind: 'negative' }, { de: "Gibt es hier keine Post?", bn: "এখানে কি কোনো ডাকঘর নেই?", en: "Is there no post office here?", kind: 'question' }],
      commonMistakes: ["Hier ist nicht eine Bank (হবে keine Bank)", "ein Apotheke (হবে eine)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "নতুন শহরে", lines: [{ speaker: "Rahim", de: "Entschuldigung, gibt es hier eine Apotheke?", bn: "মাফ করবেন, এখানে কি কোনো ফার্মেসি আছে?", en: "Excuse me, is there a pharmacy here?" }, { speaker: "Frau", de: "Ja, die Apotheke ist dort, neben dem Supermarkt.", bn: "হ্যাঁ, ফার্মেসি ওখানে, সুপারমার্কেটের পাশে।", en: "Yes, the pharmacy is there, next to the supermarket." }, { speaker: "Rahim", de: "Und eine Bank?", bn: "আর ব্যাংক?", en: "And a bank?" }, { speaker: "Frau", de: "Nein, hier ist keine Bank. Die Bank ist am Bahnhof.", bn: "না, এখানে কোনো ব্যাংক নেই। ব্যাংক স্টেশনের কাছে।", en: "No, there is no bank here. The bank is at the station." }] },
    { id: 'd2', title: "ফোনে শহরের বর্ণনা", lines: [{ speaker: "Mama", de: "Wie ist die Stadt?", bn: "শহরটা কেমন?", en: "What is the town like?" }, { speaker: "Nadia", de: "Klein, aber schön. Es gibt einen Park und eine Moschee.", bn: "ছোট, কিন্তু সুন্দর। একটি পার্ক আর একটি মসজিদ আছে।", en: "Small but nice. There is a park and a mosque." }, { speaker: "Mama", de: "Gibt es auch ein Krankenhaus?", bn: "হাসপাতালও আছে?", en: "Is there a hospital too?" }, { speaker: "Nadia", de: "Ja, das Krankenhaus ist sehr gut.", bn: "হ্যাঁ, হাসপাতালটা খুব ভালো।", en: "Yes, the hospital is very good." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "articles", "Which article? ___ Bahnhof", ["der", "die", "das", "den"], 0, "Bahnhof পুরুষবাচক: der Bahnhof।", "Bahnhof is masculine."),
    mcq(U, 2, 'grammar', "articles", "Which article? ___ Krankenhaus", ["das", "der", "die", "dem"], 0, "Krankenhaus ক্লীব: das।", "Krankenhaus is neuter."),
    mcq(U, 3, 'grammar', "kein", "Complete: Hier ist ___ Apotheke.", ["keine", "kein", "nicht", "nicht eine"], 0, "Apotheke স্ত্রীবাচক; অস্বীকারে keine।", "Apotheke is feminine: keine."),
    mcq(U, 4, 'grammar', "ein", "Complete: Es gibt ___ Park.", ["einen", "eine", "ein", "einer"], 0, "es gibt-এর পরে Akkusativ; Park পুরুষবাচক: einen।", "After es gibt use the accusative: einen."),
    mcq(U, 5, 'vocabulary', "town", "Where do you buy medicine?", ["die Apotheke", "die Post", "die Bank", "der Bahnhof"], 0, "ওষুধ কেনা হয় Apotheke-তে।", "You buy medicine at the Apotheke."),
    mcq(U, 6, 'vocabulary', "town", "What is the plural article of all nouns?", ["die", "der", "das", "den"], 0, "বহুবচনে সবসময় die।", "The plural article is always die."),
    mcq(U, 7, 'reading', "notice", "Read: \"Apotheke am Markt – Mo–Fr 8–19 Uhr, Sa 8–13 Uhr. Sonntag geschlossen.\" Is it open on Sunday?", ["No", "Yes, 8–13", "Yes, 8–19", "Only in the evening"], 0, "Sonntag geschlossen = রবিবার বন্ধ।", "Sonntag geschlossen means closed on Sunday."),
    mcq(U, 8, 'reading', "notice", "Same notice: when does it close on Saturday?", ["13 Uhr", "19 Uhr", "8 Uhr", "12 Uhr"], 0, "Sa 8–13 Uhr: শনিবার ১৩টায় বন্ধ।", "On Saturday it closes at 13:00."),
  ],
  writing: { id: `${U}-w`, taskBn: "বাংলাদেশে বন্ধুকে একটি বার্তায় আপনার নতুন এলাকার বর্ণনা দিন: কী কী আছে আর কী নেই।", taskEn: "Write a message to a friend describing your new area: what there is and what there is not.", minWords: 25, maxWords: 50, usefulPhrases: ["Hier gibt es ...", "Es gibt keine/keinen ...", "Die ... ist groß/klein."], model: "Hallo Sohel,\nmeine Straße ist ruhig. Hier gibt es einen Supermarkt und eine Apotheke. Der Bahnhof ist nicht weit. Es gibt keine Moschee, aber die Moschee in der Stadt ist schön. Viele Grüße, Karim", checklist: ["কমপক্ষে তিনটি জায়গার নাম আছে", "es gibt-এর পরে einen/eine ঠিক", "kein দিয়ে একটি বাক্য আছে"] },
  speaking: { id: `${U}-s`, promptDe: "Beschreiben Sie Ihre Stadt oder Ihr Viertel: Was gibt es dort? Was gibt es nicht?", promptBn: "আপনার শহর বা এলাকার বর্ণনা দিন: কী আছে, কী নেই।", sample: "In meiner Stadt gibt es einen Bahnhof, einen Park und viele Geschäfte. Es gibt kein Kino, aber es gibt eine schöne Moschee.", checklist: ["আর্টিকেলসহ জায়গার নাম বলেছি", "kein ব্যবহার করেছি", "বড়/ছোট দিয়ে বর্ণনা দিয়েছি"] },
};
