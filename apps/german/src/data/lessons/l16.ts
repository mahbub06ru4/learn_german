import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l16';
export const l16: Lesson = {
  id: U, unit: 16,
  objectives: ["কাউকে আমন্ত্রণ জানাতে পারব।", "আমন্ত্রণ গ্রহণ বা ভদ্রভাবে প্রত্যাখ্যান করতে পারব।", "wollen দিয়ে পরিকল্পনা বলতে পারব।"],
  vocabulary: [
    vocab(U, 1, "die Zeit", "die Zeiten", "ডি ৎসাইট", 'noun', "সময়", "time", "plans", ["Hast du am Samstag Zeit?", "শনিবার তোমার সময় আছে?", "Are you free on Saturday?"]),
    vocab(U, 2, "treffen", "ich treffe, du triffst, er trifft", "ট্রেফেন", 'verb', "দেখা করা", "to meet", "plans", ["Wir treffen uns vor dem Kino.", "আমরা সিনেমা হলের সামনে দেখা করব।", "We will meet in front of the cinema."]),
    vocab(U, 3, "die Lust", "–", "ডি লুস্ট", 'noun', "ইচ্ছা", "desire, mood (to do sth)", "plans", ["Hast du Lust auf Kino?", "সিনেমায় যাওয়ার ইচ্ছা আছে?", "Do you feel like going to the cinema?"]),
    vocab(U, 4, "leider", "–", "লাইডার", 'other', "দুঃখজনকভাবে", "unfortunately", "plans", ["Leider habe ich keine Zeit.", "দুঃখিত, আমার সময় নেই।", "Unfortunately I have no time."]),
    vocab(U, 5, "das Kino", "die Kinos", "ডাস কিনো", 'noun', "সিনেমা হল", "cinema", "plans", ["Das Kino ist am Marktplatz.", "সিনেমা হলটি বাজার চত্বরে।", "The cinema is on the market square."]),
    vocab(U, 6, "die Einladung", "die Einladungen", "ডি আইনলাডুং", 'noun', "আমন্ত্রণ", "invitation", "plans", ["Danke für die Einladung!", "আমন্ত্রণের জন্য ধন্যবাদ!", "Thanks for the invitation!"]),
    vocab(U, 7, "wollen", "ich will, du willst, er will", "ভোলেন", 'verb', "চাওয়া (ইচ্ছা)", "to want", "plans", ["Wir wollen am Sonntag grillen.", "আমরা রবিবার বারবিকিউ করতে চাই।", "We want to have a barbecue on Sunday."]),
    vocab(U, 8, "vielleicht", "–", "ফিলাইশট", 'other', "হয়তো", "maybe", "plans", ["Vielleicht komme ich später.", "হয়তো আমি পরে আসব।", "Maybe I will come later."]),
    vocab(U, 9, "die Party", "die Partys", "ডি পার্টি", 'noun', "পার্টি", "party", "plans", ["Die Party ist bei Anna.", "পার্টিটা আনার বাসায়।", "The party is at Anna's."]),
    vocab(U, 10, "einladen", "ich lade ein, du lädst ein", "আইনলাডেন", 'verb', "আমন্ত্রণ জানানো", "to invite", "plans", ["Ich lade dich zum Essen ein.", "আমি তোমাকে খাবারে আমন্ত্রণ জানাচ্ছি।", "I am inviting you for a meal."]),
  ],
  grammar: [
    grammar(U, 1, { name: "wollen", form: "ich will / du willst / er will / wir wollen / ihr wollt / sie, Sie wollen + Infinitiv", bn: "wollen মানে দৃঢ় ইচ্ছা বা পরিকল্পনা। এটিও মডাল ক্রিয়া: দ্বিতীয় স্থানে, মূল ক্রিয়া শেষে। অন্যের কাছে কিছু চাইতে ich will রূঢ় শোনায়; তখন ich möchte বলুন।", en: "wollen expresses a firm wish or plan. Modal: position 2, infinitive at the end. When asking for things, ich möchte is more polite than ich will.", whenToUse: "Plans and intentions; Wollen wir ...? for suggestions.",
      examples: [{ de: "Ich will nächstes Jahr in Deutschland arbeiten.", bn: "আমি আগামী বছর জার্মানিতে কাজ করতে চাই।", en: "I want to work in Germany next year.", kind: 'positive' }, { de: "Sie will heute nicht kochen.", bn: "সে আজ রান্না করতে চায় না।", en: "She does not want to cook today.", kind: 'negative' }, { de: "Wollen wir zusammen essen?", bn: "আমরা কি একসাথে খাব?", en: "Shall we eat together?", kind: 'question' }],
      commonMistakes: ["ich wille (হবে ich will)", "দোকানে Ich will ein Brot বলা"] }),
    grammar(U, 2, { name: "Einladen, zusagen, absagen", form: "Hast du Lust auf ...? / Hast du Zeit? – Ja, gern! / Leider kann ich nicht, ich muss ...", bn: "আমন্ত্রণ: Hast du Lust auf ...? বা Hast du Zeit? হ্যাঁ বলতে: Ja, gern! না বলতে: Leider kann ich nicht + কারণ। শুধু Nein বলা রূঢ় শোনায়।", en: "Invite with Hast du Lust auf ...? Accept with Ja, gern! Decline politely with Leider + a reason; a bare Nein sounds rude.", whenToUse: "Invitations from colleagues, neighbours, friends.",
      examples: [{ de: "Ja, gern! Wann treffen wir uns?", bn: "হ্যাঁ, অবশ্যই! কখন দেখা করব?", en: "Yes, I would love to! When shall we meet?", kind: 'positive' }, { de: "Leider kann ich nicht, ich arbeite am Samstag.", bn: "দুঃখিত, পারব না, শনিবার আমার কাজ আছে।", en: "Sorry, I cannot, I am working on Saturday.", kind: 'negative' }, { de: "Hast du Lust auf einen Kaffee?", bn: "এক কাপ কফি খাওয়ার ইচ্ছা আছে?", en: "Do you fancy a coffee?", kind: 'question' }],
      commonMistakes: ["কারণ ছাড়া শুধু Nein বলা", "Lust ohne auf বলা (Lust auf Kino)"] }),
  ],
  dialogues: [
    { id: 'd1', title: "সিনেমার প্রস্তাব", lines: [{ speaker: "Lena", de: "Hast du am Freitag Zeit? Wollen wir ins Kino gehen?", bn: "শুক্রবার তোমার সময় আছে? সিনেমায় যাবে?", en: "Are you free on Friday? Shall we go to the cinema?" }, { speaker: "Nadia", de: "Am Freitag? Leider nicht, da habe ich Kurs.", bn: "শুক্রবার? দুঃখিত, তখন আমার কোর্স আছে।", en: "On Friday? Unfortunately not, I have class then." }, { speaker: "Lena", de: "Und am Samstag?", bn: "আর শনিবার?", en: "And on Saturday?" }, { speaker: "Nadia", de: "Ja, gern! Um wie viel Uhr?", bn: "হ্যাঁ, অবশ্যই! কয়টায়?", en: "Yes, gladly! What time?" }] },
    { id: 'd2', title: "সহকর্মীর আমন্ত্রণ", lines: [{ speaker: "Kollege", de: "Wir grillen am Sonntag. Ich lade dich ein!", bn: "আমরা রবিবার বারবিকিউ করছি। তোমাকে আমন্ত্রণ জানাচ্ছি!", en: "We are having a barbecue on Sunday. You are invited!" }, { speaker: "Rahim", de: "Danke für die Einladung! Ich komme gern.", bn: "আমন্ত্রণের জন্য ধন্যবাদ! আমি আসব।", en: "Thanks for the invitation! I will gladly come." }, { speaker: "Kollege", de: "Super. Du isst kein Schweinefleisch, richtig?", bn: "দারুণ। তুমি শূকরের মাংস খাও না, তাই না?", en: "Great. You do not eat pork, right?" }, { speaker: "Rahim", de: "Genau. Ich bringe Hähnchen mit.", bn: "ঠিক। আমি মুরগি নিয়ে আসব।", en: "Exactly. I will bring chicken." }] },
  ],
  questions: [
    mcq(U, 1, 'grammar', "wollen", "Complete: Du ___ nach Berlin fahren.", ["willst", "will", "wollst", "wollt"], 0, "du-রূপ willst।", "du form: willst."),
    mcq(U, 2, 'grammar', "wollen", "Which is the polite way to order?", ["Ich möchte einen Tee.", "Ich will einen Tee.", "Tee!", "Gib Tee."], 0, "অনুরোধে möchte ভদ্র।", "möchte is polite."),
    mcq(U, 3, 'grammar', "invitation", "You must decline politely. Which is best?", ["Leider kann ich nicht, ich muss arbeiten.", "Nein.", "Ich will nicht.", "Keine Lust, tschüss."], 0, "ভদ্র প্রত্যাখ্যান: Leider + কারণ।", "Decline with Leider and a reason."),
    mcq(U, 4, 'grammar', "invitation", "Complete: Hast du Lust ___ Kino?", ["auf", "für", "mit", "zu"], 0, "Lust auf + বস্তু।", "Lust auf + thing."),
    mcq(U, 5, 'vocabulary', "plans", "\"leider\" means:", ["unfortunately", "maybe", "of course", "together"], 0, "leider = দুঃখজনকভাবে।", "leider means unfortunately."),
    mcq(U, 6, 'vocabulary', "plans", "\"die Einladung\" is:", ["an invitation", "a party", "a meeting", "a ticket"], 0, "Einladung = আমন্ত্রণ।", "Einladung is an invitation."),
    mcq(U, 7, 'reading', "message", "Read: \"Hallo Karim, ich habe am Samstag Geburtstag! Party um 19 Uhr bei mir. Kannst du kommen? Bitte antworte bis Mittwoch. Jonas\" What does Jonas want?", ["an answer by Wednesday", "a gift on Wednesday", "help at 7 pm", "a phone call"], 0, "Bitte antworte bis Mittwoch = বুধবারের মধ্যে উত্তর দাও।", "He wants an answer by Wednesday."),
    mcq(U, 8, 'reading', "message", "Same message: why is there a party?", ["It is Jonas's birthday.", "Jonas has a new job.", "It is a holiday.", "Jonas is moving."], 0, "ich habe Geburtstag = আমার জন্মদিন।", "It is his birthday."),
  ],
  writing: { id: `${U}-w`, taskBn: "বন্ধু আপনাকে শনিবারের পার্টিতে ডেকেছে, কিন্তু আপনি যেতে পারবেন না। ধন্যবাদ দিন, কারণ বলুন, অন্য একটি দিন প্রস্তাব করুন।", taskEn: "A friend invited you to a party on Saturday but you cannot go. Thank them, give a reason, suggest another day.", minWords: 25, maxWords: 50, usefulPhrases: ["Danke für die Einladung!", "Leider kann ich nicht ...", "Hast du am ... Zeit?"], model: "Lieber Jonas,\nvielen Dank für die Einladung! Leider kann ich am Samstag nicht kommen. Ich muss bis 22 Uhr arbeiten. Hast du am Sonntag Zeit? Dann können wir zusammen Kaffee trinken.\nViele Grüße\nKarim", checklist: ["ধন্যবাদ দিয়েছি", "কারণ লিখেছি", "নতুন প্রস্তাব দিয়েছি", "সম্বোধন ও বিদায় আছে"] },
  speaking: { id: `${U}-s`, promptDe: "Laden Sie einen Freund oder eine Freundin ein: Was, wann, wo? Reagieren Sie dann auf eine Absage.", promptBn: "একজন বন্ধুকে আমন্ত্রণ জানান: কী, কখন, কোথায়? তারপর না-উত্তরের জবাব দিন।", sample: "Hast du am Sonntag Zeit? Wollen wir im Park grillen? Wir treffen uns um drei am Eingang. – Schade! Vielleicht nächste Woche?", checklist: ["প্রশ্ন দিয়ে আমন্ত্রণ জানিয়েছি", "সময় ও স্থান বলেছি", "না-উত্তরে ভদ্রভাবে সাড়া দিয়েছি"] },
};
