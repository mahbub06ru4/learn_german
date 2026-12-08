import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l26';
export const l26: Lesson = {
  id: U, unit: 26,
  objectives: ["পথ জিজ্ঞেস করতে ও বুঝতে পারব।", "mit, zu, bei, von-এর পরে Dativ ব্যবহার করতে পারব।", "zum ও zur পার্থক্য বুঝতে পারব।"],
  vocabulary: [
    vocab(U, 1, "geradeaus", "–", "গেরাডেআউস", 'other', "সোজা", "straight on", "directions", ["Gehen Sie geradeaus.", "সোজা যান।", "Go straight on."]),
    vocab(U, 2, "links", "–", "লিংক্স", 'other', "বামে", "left", "directions", ["Dann gehen Sie links.", "তারপর বামে যান।", "Then go left."]),
    vocab(U, 3, "rechts", "–", "রেশটস", 'other', "ডানে", "right", "directions", ["Die Post ist rechts.", "ডাকঘর ডানদিকে।", "The post office is on the right."]),
    vocab(U, 4, "die Kreuzung", "die Kreuzungen", "ডি ক্রয়ৎসুং", 'noun', "মোড়, চৌরাস্তা", "crossroads", "directions", ["An der Kreuzung gehen Sie rechts.", "মোড়ে ডানে যান।", "At the crossroads go right."]),
    vocab(U, 5, "die Ampel", "die Ampeln", "ডি আম্পেল", 'noun', "ট্রাফিক বাতি", "traffic light", "directions", ["Bei Rot an der Ampel warten!", "লাল বাতিতে অপেক্ষা করুন!", "Wait at a red light!"]),
    vocab(U, 6, "die Haltestelle", "die Haltestellen", "ডি হাল্টেশটেলে", 'noun', "বাস/ট্রাম স্টপ", "stop (bus, tram)", "transport", ["Die Haltestelle ist vor dem Rathaus.", "স্টপটি টাউন হলের সামনে।", "The stop is in front of the town hall."]),
    vocab(U, 7, "weit", "weiter", "ভাইট", 'adjective', "দূরে", "far", "directions", ["Ist es weit zum Bahnhof?", "স্টেশন কি দূরে?", "Is it far to the station?"]),
    vocab(U, 8, "in der Nähe", "–", "ইন ডেয়ার নেয়ে", 'phrase', "কাছাকাছি", "nearby", "directions", ["Gibt es hier in der Nähe eine Bank?", "কাছাকাছি কোনো ব্যাংক আছে?", "Is there a bank nearby?"]),
    vocab(U, 9, "das Rathaus", "die Rathäuser", "ডাস রাটহাউস", 'noun', "টাউন হল", "town hall", "town", ["Das Rathaus ist am Marktplatz.", "টাউন হল বাজার চত্বরে।", "The town hall is on the market square."]),
    vocab(U, 10, "die Straße", "die Straßen", "ডি শট্রাসে", 'noun', "রাস্তা", "street", "directions", ["Gehen Sie die Straße entlang.", "রাস্তা ধরে এগিয়ে যান।", "Go along the street."]),
  ],
  grammar: [
    grammar(U, 1, { name: "Präpositionen mit Dativ", form: "mit, zu, bei, von, aus, nach, seit + Dativ: der → dem, die → der, das → dem, Plural → den (+n)", bn: "কিছু preposition-এর পরে সবসময় Dativ: mit, zu, bei, von, aus, nach, seit। পুরুষবাচক ও ক্লীবে dem, স্ত্রীবাচকে der, বহুবচনে den।", en: "Some prepositions always take the dative: mit, zu, bei, von, aus, nach, seit. Masculine/neuter → dem, feminine → der, plural → den.", whenToUse: "Directions, transport (mit dem Bus), places (beim Arzt).",
      examples: [{ de: "Ich fahre mit dem Bus zur Arbeit.", bn: "আমি বাসে কাজে যাই।", en: "I go to work by bus.", kind: 'positive' }, { de: "Ich komme nicht vom Bahnhof, ich komme von der Arbeit.", bn: "আমি স্টেশন থেকে নয়, কাজ থেকে আসছি।", en: "I am not coming from the station, I am coming from work.", kind: 'negative' }, { de: "Wohnst du bei deinen Eltern?", bn: "তুমি কি বাবা-মায়ের সাথে থাকো?", en: "Do you live with your parents?", kind: 'question' }],
      commonMistakes: ["mit der Bus (হবে mit dem Bus)", "zu die Post (হবে zur Post)"] }),
    grammar(U, 2, { name: "zum / zur, beim, vom", form: "zu + dem = zum (der/das), zu + der = zur (die); bei + dem = beim; von + dem = vom", bn: "কথ্য ও লেখ্য দুই ভাষাতেই preposition ও আর্টিকেল মিলে ছোট রূপ হয়: zum Bahnhof (der), zur Post (die), beim Arzt, vom Markt।", en: "Prepositions merge with the article: zum Bahnhof (der), zur Post (die), beim Arzt, vom Markt.", whenToUse: "Asking the way and saying where you are going.",
      examples: [{ de: "Wie komme ich zum Rathaus?", bn: "টাউন হলে কীভাবে যাব?", en: "How do I get to the town hall?", kind: 'positive' }, { de: "Ich war heute nicht beim Arzt.", bn: "আজ আমি ডাক্তারের কাছে যাইনি।", en: "I did not go to the doctor today.", kind: 'negative' }, { de: "Ist das der Weg zur Haltestelle?", bn: "এটা কি স্টপে যাওয়ার পথ?", en: "Is this the way to the stop?", kind: 'question' }],
      commonMistakes: ["zu der Bahnhof (হবে zum Bahnhof)", "zum Post (Post স্ত্রীবাচক: zur)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "পথ জিজ্ঞেস", lines: [{ speaker: "Nadia", de: "Entschuldigung, wie komme ich zum Bahnhof?", bn: "মাফ করবেন, স্টেশনে কীভাবে যাব?", en: "Excuse me, how do I get to the station?" }, { speaker: "Mann", de: "Gehen Sie hier geradeaus bis zur Ampel. Dann links.", bn: "এখান থেকে সোজা বাতি পর্যন্ত যান। তারপর বামে।", en: "Go straight on here to the traffic lights. Then left." }, { speaker: "Nadia", de: "Ist es weit?", bn: "দূরে কি?", en: "Is it far?" }, { speaker: "Mann", de: "Nein, nur fünf Minuten zu Fuß.", bn: "না, হেঁটে মাত্র পাঁচ মিনিট।", en: "No, only five minutes on foot." }] },
    { id: 'd2', title: "বাস ধরতে", lines: [{ speaker: "Karim", de: "Fährt hier ein Bus zur Uniklinik?", bn: "এখান থেকে কি বিশ্ববিদ্যালয় হাসপাতালে বাস যায়?", en: "Is there a bus from here to the university hospital?" }, { speaker: "Frau", de: "Ja, die Linie 7. Die Haltestelle ist da drüben, beim Supermarkt.", bn: "হ্যাঁ, ৭ নম্বর লাইন। স্টপটা ওপারে, সুপারমার্কেটের পাশে।", en: "Yes, line 7. The stop is over there, by the supermarket." }, { speaker: "Karim", de: "Und wo muss ich aussteigen?", bn: "আর কোথায় নামতে হবে?", en: "And where do I get off?" }, { speaker: "Frau", de: "Die vierte Haltestelle. Fragen Sie den Fahrer.", bn: "চতুর্থ স্টপে। চালককে জিজ্ঞেস করুন।", en: "The fourth stop. Ask the driver." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "dative", "Complete: Ich fahre mit ___ Zug.", ["dem", "der", "den", "das"], 0, "Zug পুরুষবাচক; mit + Dativ: dem।", "mit + dative, masculine: dem."),
    mcq(U, 2, 'grammar', "zum-zur", "Complete: Wie komme ich ___ Post?", ["zur", "zum", "zu den", "zu das"], 0, "Post স্ত্রীবাচক: zu + der = zur।", "Post is feminine: zur."),
    mcq(U, 3, 'grammar', "zum-zur", "Complete: Ich gehe ___ Arzt.", ["zum", "zur", "zu die", "bei"], 0, "Arzt পুরুষবাচক: zum।", "Arzt is masculine: zum."),
    mcq(U, 4, 'grammar', "dative", "Complete: Er wohnt ___ seiner Schwester.", ["bei", "mit", "zu", "nach"], 0, "কারো বাসায় থাকা: bei।", "Living at someone's: bei."),
    mcq(U, 5, 'vocabulary', "directions", "\"geradeaus\" means:", ["straight on", "turn around", "left", "opposite"], 0, "geradeaus = সোজা।", "geradeaus means straight on."),
    mcq(U, 6, 'vocabulary', "directions", "\"die Haltestelle\" is:", ["a bus or tram stop", "a car park", "a crossing", "a petrol station"], 0, "Haltestelle = বাস/ট্রাম স্টপ।", "Haltestelle is a stop."),
    mcq(U, 7, 'reading', "directions", "Read: \"Vom Bahnhof gehen Sie geradeaus bis zur Kreuzung. Dort rechts. Das Jobcenter ist das zweite Haus links.\" Where do you turn right?", ["at the crossroads", "at the station", "at the second house", "at the traffic lights"], 0, "Dort rechts = মোড়ে ডানে।", "Right at the crossroads."),
    mcq(U, 8, 'reading', "directions", "Same text: which side is the Jobcenter on?", ["left", "right", "straight ahead", "opposite the station"], 0, "das zweite Haus links = বামের দ্বিতীয় বাড়ি।", "The second house on the left."),
  ],
  writing: { id: `${U}-w`, taskBn: "একজন বন্ধু প্রথমবার আপনার বাসায় আসবে। স্টেশন থেকে আপনার বাসার পথ লিখুন।", taskEn: "A friend is visiting you for the first time. Write directions from the station to your flat.", minWords: 35, maxWords: 70, usefulPhrases: ["Vom Bahnhof ...", "Fahr mit dem Bus ...", "Steig ... aus.", "Geh geradeaus / links / rechts."], model: "Hallo Lena,\nvom Bahnhof nimmst du den Bus Nummer 12. Steig an der Haltestelle Rathaus aus. Dann geh geradeaus bis zur Ampel und dort links. Meine Wohnung ist in der Bergstraße 9, im zweiten Stock. Ruf mich an, wenn du da bist!\nNadia", checklist: ["Dativ (mit dem, zur) ঠিক", "বাম/ডান/সোজা ব্যবহার করেছি", "ঠিকানা দিয়েছি"] },
  speaking: { id: `${U}-s`, promptDe: "Ein Tourist fragt Sie nach dem Weg zum Bahnhof. Erklären Sie den Weg.", promptBn: "একজন পর্যটক আপনাকে স্টেশনের পথ জিজ্ঞেস করছে। পথ বুঝিয়ে দিন।", sample: "Gehen Sie hier geradeaus bis zur Kreuzung. Dann gehen Sie rechts. Nach zweihundert Metern sehen Sie den Bahnhof links. Es ist nicht weit.", checklist: ["Sie-আদেশ ব্যবহার করেছি", "zur/zum ঠিক", "কমপক্ষে তিনটি নির্দেশনা দিয়েছি"] },
};
