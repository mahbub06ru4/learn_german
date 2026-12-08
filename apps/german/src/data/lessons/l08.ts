import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l08';
export const l08: Lesson = {
  id: U, unit: 8,
  objectives: ["পরিবারের সদস্যদের নাম বলতে পারব।", "mein, dein, sein, ihr ব্যবহার করে কার কে তা বলতে পারব।", "haben ক্রিয়া দিয়ে ভাইবোন ও সন্তানের কথা বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "die Familie", "die Familien", "ডি ফামিলিয়ে", 'noun', "পরিবার", "family", "family", ["Meine Familie ist groß.", "আমার পরিবার বড়।", "My family is big."]),
    vocab(U, 2, "die Mutter", "die Mütter", "ডি মুটার", 'noun', "মা", "mother", "family", ["Meine Mutter heißt Rokeya.", "আমার মায়ের নাম রোকেয়া।", "My mother's name is Rokeya."]),
    vocab(U, 3, "der Vater", "die Väter", "ডেয়ার ফাটার", 'noun', "বাবা", "father", "family", ["Mein Vater ist Lehrer.", "আমার বাবা শিক্ষক।", "My father is a teacher."]),
    vocab(U, 4, "der Bruder", "die Brüder", "ডেয়ার ব্রুডার", 'noun', "ভাই", "brother", "family", ["Mein Bruder wohnt in Italien.", "আমার ভাই ইতালিতে থাকে।", "My brother lives in Italy."]),
    vocab(U, 5, "die Schwester", "die Schwestern", "ডি শভেস্টার", 'noun', "বোন", "sister", "family", ["Meine Schwester studiert Medizin.", "আমার বোন চিকিৎসাবিজ্ঞান পড়ে।", "My sister studies medicine."]),
    vocab(U, 6, "der Sohn", "die Söhne", "ডেয়ার জোন", 'noun', "ছেলে (সন্তান)", "son", "family", ["Unser Sohn ist sechs.", "আমাদের ছেলের বয়স ছয়।", "Our son is six."]),
    vocab(U, 7, "die Tochter", "die Töchter", "ডি টখটার", 'noun', "মেয়ে (সন্তান)", "daughter", "family", ["Ihre Tochter geht in die Schule.", "তার মেয়ে স্কুলে যায়।", "Her daughter goes to school."]),
    vocab(U, 8, "die Eltern", "(nur Plural)", "ডি এল্টার্ন", 'noun', "বাবা-মা", "parents", "family", ["Meine Eltern leben in Barisal.", "আমার বাবা-মা বরিশালে থাকেন।", "My parents live in Barisal."]),
    vocab(U, 9, "verheiratet", "–", "ফেয়ারহাইরাটেট", 'adjective', "বিবাহিত", "married", "personal data", ["Ich bin verheiratet und habe zwei Kinder.", "আমি বিবাহিত এবং আমার দুটি সন্তান আছে।", "I am married and have two children."]),
    vocab(U, 10, "das Kind", "die Kinder", "ডাস কিন্ট", 'noun', "শিশু, সন্তান", "child", "family", ["Das Kind spielt im Garten.", "শিশুটি বাগানে খেলছে।", "The child is playing in the garden."]),
    vocab(U, 11, "haben", "ich habe, du hast, er hat", "হাবেন", 'verb', "থাকা, আছে", "to have", "family", ["Wir haben zwei Kinder.", "আমাদের দুটি সন্তান আছে।", "We have two children."]),
  ],
  grammar: [
    grammar(U, 1, { name: "haben", form: "ich habe / du hast / er, sie, es hat / wir haben / ihr habt / sie, Sie haben", bn: "haben মানে \"আছে\" বা \"থাকা\"। du hast ও er hat অনিয়মিত। haben-এর পরের বস্তুর আর্টিকেল Akkusativ রূপ নেয়: einen Bruder (পুরুষবাচক)।", en: "haben means to have. du hast and er hat are irregular. The object after haben is in the accusative: einen Bruder.", whenToUse: "Family, possessions, appointments, illness (Ich habe Fieber).",
      examples: [{ de: "Ich habe einen Bruder und eine Schwester.", bn: "আমার একজন ভাই ও একজন বোন আছে।", en: "I have a brother and a sister.", kind: 'positive' }, { de: "Wir haben keine Kinder.", bn: "আমাদের কোনো সন্তান নেই।", en: "We have no children.", kind: 'negative' }, { de: "Hat Ihre Schwester Kinder?", bn: "আপনার বোনের কি সন্তান আছে?", en: "Does your sister have children?", kind: 'question' }],
      commonMistakes: ["du habst (হবে du hast)", "Ich habe ein Bruder (হবে einen Bruder)"] }),
    grammar(U, 2, { name: "Possessivartikel: mein, dein, sein, ihr", form: "mein Vater / meine Mutter / meine Eltern; dein-, sein- (er), ihr- (sie), unser-, Ihr- (Sie)", bn: "\"আমার, তোমার, তার\" বোঝাতে mein, dein ইত্যাদি। স্ত্রীবাচক ও বহুবচন শব্দের আগে শেষে -e যোগ হয়: meine Mutter। পুরুষের জন্য sein (তার), নারীর জন্য ihr (তার)।", en: "mein, dein etc. mean my, your. Add -e before feminine and plural nouns: meine Mutter. sein = his, ihr = her.", whenToUse: "Talking about family and things that belong to someone.",
      examples: [{ de: "Das ist meine Tochter und das ist mein Sohn.", bn: "এ আমার মেয়ে, আর এ আমার ছেলে।", en: "This is my daughter and this is my son.", kind: 'positive' }, { de: "Das ist nicht sein Auto, das ist ihr Auto.", bn: "এটা তার (পুরুষ) গাড়ি নয়, এটা তার (মহিলার) গাড়ি।", en: "That is not his car, that is her car.", kind: 'negative' }, { de: "Wie heißt deine Mutter?", bn: "তোমার মায়ের নাম কী?", en: "What is your mother's name?", kind: 'question' }],
      commonMistakes: ["mein Mutter (হবে meine)", "পুরুষের জিনিসে ihr বলা (হবে sein)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "পারিবারিক ছবি", lines: [{ speaker: "Lena", de: "Wer ist das?", bn: "এ কে?", en: "Who is that?" }, { speaker: "Karim", de: "Das ist mein Vater und das ist meine Mutter.", bn: "এ আমার বাবা, আর এ আমার মা।", en: "This is my father and this is my mother." }, { speaker: "Lena", de: "Und die Frau hier?", bn: "আর এখানের মহিলাটি?", en: "And the woman here?" }, { speaker: "Karim", de: "Das ist meine Schwester. Sie hat zwei Kinder.", bn: "এ আমার বোন। তার দুটি সন্তান আছে।", en: "That is my sister. She has two children." }] },
    { id: 'd2', title: "অফিসে ব্যক্তিগত তথ্য", lines: [{ speaker: "Beamter", de: "Sind Sie verheiratet?", bn: "আপনি কি বিবাহিত?", en: "Are you married?" }, { speaker: "Nadia", de: "Ja. Mein Mann heißt Sohel.", bn: "হ্যাঁ। আমার স্বামীর নাম সোহেল।", en: "Yes. My husband's name is Sohel." }, { speaker: "Beamter", de: "Haben Sie Kinder?", bn: "আপনার কি সন্তান আছে?", en: "Do you have children?" }, { speaker: "Nadia", de: "Ja, wir haben eine Tochter. Sie ist vier Jahre alt.", bn: "হ্যাঁ, আমাদের একটি মেয়ে আছে। তার বয়স চার বছর।", en: "Yes, we have a daughter. She is four years old." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "haben", "Complete: ___ du Geschwister?", ["Hast", "Habst", "Hat", "Haben"], 0, "du-এর সাথে haben-এর রূপ hast।", "With du: hast."),
    mcq(U, 2, 'grammar', "haben", "Complete: Ich habe ___ Bruder.", ["einen", "ein", "eine", "einer"], 0, "Bruder পুরুষবাচক; haben-এর পরে Akkusativ: einen।", "Bruder is masculine; after haben use einen."),
    mcq(U, 3, 'grammar', "possessive", "Complete: Das ist ___ Mutter.", ["meine", "mein", "meinen", "meiner"], 0, "Mutter স্ত্রীবাচক, তাই meine।", "Mutter is feminine, so meine."),
    mcq(U, 4, 'grammar', "possessive", "Karim's sister → \"Das ist ___ Schwester.\"", ["seine", "ihre", "meine", "deine"], 0, "করিম পুরুষ, তাই sein; Schwester স্ত্রীবাচক, তাই seine।", "Karim is male (sein); Schwester is feminine (seine)."),
    mcq(U, 5, 'vocabulary', "family", "What are \"die Eltern\"?", ["parents", "siblings", "children", "grandparents"], 0, "Eltern = বাবা-মা।", "Eltern means parents."),
    mcq(U, 6, 'vocabulary', "family", "What is the plural of \"die Tochter\"?", ["die Töchter", "die Tochtern", "die Tochters", "die Tochter"], 0, "Tochter-এর বহুবচন Töchter (o→ö)।", "The plural is Töchter."),
    mcq(U, 7, 'reading', "text", "Read: \"Ich heiße Sumi. Ich bin verheiratet. Mein Mann arbeitet in Hamburg. Wir haben einen Sohn.\" How many children does Sumi have?", ["one", "two", "none", "three"], 0, "einen Sohn = একটি ছেলে।", "einen Sohn means one son."),
    mcq(U, 8, 'reading', "text", "In the same text, where does Sumi's husband work?", ["in Hamburg", "in Dhaka", "at home", "in a school"], 0, "তার স্বামী হামবুর্গে কাজ করে: Mein Mann arbeitet in Hamburg।", "Mein Mann arbeitet in Hamburg."),
  ],
  writing: { id: `${U}-w`, taskBn: "আপনার পরিবার নিয়ে একটি ছোট লেখা লিখুন: কে কে আছে, তাদের নাম, বয়স বা কাজ।", taskEn: "Write a short text about your family: who is in it, their names, ages or jobs.", minWords: 25, maxWords: 50, usefulPhrases: ["Meine Familie ist ...", "Mein Vater heißt ...", "Ich habe ...", "Meine Schwester ist ..."], model: "Meine Familie ist nicht sehr groß. Mein Vater heißt Abdul und ist Lehrer. Meine Mutter heißt Rokeya. Ich habe einen Bruder und eine Schwester. Mein Bruder ist zweiundzwanzig. Meine Schwester ist verheiratet und hat eine Tochter.", checklist: ["mein/meine সঠিকভাবে ব্যবহার করেছি", "haben-এর পরে einen/eine ঠিক আছে", "কমপক্ষে তিনজনের কথা লিখেছি"] },
  speaking: { id: `${U}-s`, promptDe: "Zeigen Sie ein Familienfoto (oder stellen Sie es sich vor) und erzählen Sie: Wer ist das? Wie heißt er oder sie?", promptBn: "একটি পারিবারিক ছবি দেখিয়ে (বা কল্পনা করে) বলুন: এ কে? তার নাম কী?", sample: "Das ist meine Mutter. Sie heißt Rokeya. Das ist mein Bruder Sohel. Er wohnt in Dhaka und hat einen Sohn.", checklist: ["Das ist ... দিয়ে পরিচয় দিয়েছি", "mein ও meine ঠিক ছিল", "er/sie সঠিক ব্যবহার করেছি"] },
};
