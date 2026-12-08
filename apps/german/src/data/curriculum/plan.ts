// German Mastery 180: our own 60-lesson plan (docs/CURRICULUM_MAP.md). Lessons 1-2 are taught on the Alphabet page.
// Lessons 3-6 are A0, 7-24 A1, 25-44 A2 and 45-60 B1. Month 6 is B1 consolidation and mock tests.
// Themes follow the usual order of an A1-B1 course. The "netzwerk" field is a rough pointer to the matching part of
// Netzwerk neu (Klett); chapter numbers are pending verification and nothing from the book is copied.
// Titles, Can-do goals and grammar lists are ours and are drafts.

export type Level = 'A0' | 'A1' | 'A2' | 'B1';
export interface PlanLesson {
  n: number; titleDe: string; titleEn: string; theme: string;
  month: number; level: Level;
  /** Our own Can-do goal. */
  canDo: string;
  /** Rough Netzwerk neu pointer (pending verification) or null. */
  netzwerk: string | null;
  grammar: string[];
}

export const PLAN_SOURCE = 'SkillDev Academy original plan; theme order of a typical A1-B1 course, Netzwerk neu pointers pending verification';

const P = (n: number, titleDe: string, titleEn: string, theme: string, level: Level, netzwerk: string | null, canDo: string, grammar: string[]): PlanLesson => ({
  n, titleDe, titleEn, theme, month: Math.ceil(n / 12), level, netzwerk, canDo, grammar,
});

export const PLAN: PlanLesson[] = [
  P(1, 'Das Alphabet', 'The alphabet and spelling', 'Alphabet', 'A0', null, 'I can say the German alphabet and spell my name.', ['Letter names', 'Spelling with buchstabieren']),
  P(2, 'Umlaute und Laute', 'Umlauts, ß and key sounds', 'Alphabet', 'A0', null, 'I can read ä, ö, ü, ß, ei, ie, ch and sch aloud.', ['ä ö ü ß', 'ei / ie, ch / sch, sp / st']),
  P(3, 'Hallo! Guten Tag!', 'Greetings and goodbyes', 'Starting German', 'A0', 'A1 Kap. 1', 'I can greet people formally and informally and say goodbye.', ['du and Sie', 'Greetings by time of day']),
  P(4, 'Ich heiße Rahim', 'Name, country and language', 'Starting German', 'A0', 'A1 Kap. 1', 'I can say my name, where I come from and which languages I speak.', ['sein and heißen', 'W-Fragen: Wie? Woher?']),
  P(5, 'Zahlen von 0 bis 100', 'Numbers, age and phone numbers', 'Starting German', 'A0', 'A1 Kap. 2', 'I can say numbers, my age and my phone number.', ['Numbers 0-100', 'Wie alt bist du?']),
  P(6, 'Im Deutschkurs', 'Classroom German', 'Starting German', 'A0', 'A1 Kap. 1', 'I can use and understand basic classroom phrases.', ['Imperative with Sie', 'Ja/Nein-Fragen']),
  P(7, 'Woher kommst du?', 'Countries and verbs', 'About me', 'A1', 'A1 Kap. 1', 'I can ask people about their country, city and languages.', ['Present tense of regular verbs', 'Verb in position 2']),
  P(8, 'Meine Familie', 'My family', 'About me', 'A1', 'A1 Kap. 5', 'I can talk about my family members.', ['mein / dein / sein / ihr', 'haben']),
  P(9, 'Was sind Sie von Beruf?', 'Jobs and work', 'About me', 'A1', 'A1 Kap. 2', 'I can say what job I do and where I work.', ['Job names: masculine and feminine', 'arbeiten als / bei']),
  P(10, 'In der Stadt', 'Places in town', 'Town', 'A1', 'A1 Kap. 3', 'I can name places in a town and say what is there.', ['der / die / das', 'ein / kein']),
  P(11, 'Guten Appetit!', 'Food and drink', 'Food', 'A1', 'A1 Kap. 4', 'I can say what I like to eat and drink and order in a café.', ['Akkusativ: einen / keinen', 'möchten']),
  P(12, 'Im Supermarkt', 'Shopping and prices', 'Food', 'A1', 'A1 Kap. 4', 'I can buy food, ask prices and understand amounts.', ['Plural of nouns', 'Wie viel kostet...?']),
  P(13, 'Mein Tag', 'Time and daily routine', 'Daily life', 'A1', 'A1 Kap. 5', 'I can tell the time and describe my day.', ['Separable verbs', 'Time: um, von... bis']),
  P(14, 'Termine', 'Days, dates and appointments', 'Daily life', 'A1', 'A1 Kap. 5', 'I can make an appointment and say days and times.', ['am / um / im', 'Ordinal numbers for dates']),
  P(15, 'Meine Hobbys', 'Free time and hobbies', 'Free time', 'A1', 'A1 Kap. 6', 'I can talk about my hobbies and what I can do.', ['gern / lieber', 'können']),
  P(16, 'Hast du Zeit?', 'Invitations and plans', 'Free time', 'A1', 'A1 Kap. 6', 'I can invite someone, accept or say no politely.', ['wollen', 'Wann treffen wir uns?']),
  P(17, 'Mein Arbeitstag', 'Talking about the past (haben)', 'Work', 'A1', 'A1 Kap. 7', 'I can say what I did yesterday at work.', ['Perfekt with haben', 'Partizip II: ge-...-t']),
  P(18, 'Am Wochenende', 'Talking about the past (sein)', 'Work', 'A1', 'A1 Kap. 7', 'I can talk about my weekend.', ['Perfekt with sein', 'Irregular Partizip II']),
  P(19, 'Beim Arzt', 'Body and health', 'Health', 'A1', 'A1 Kap. 8', 'I can say what hurts and understand simple advice.', ['müssen', 'Imperativ (du / ihr / Sie)']),
  P(20, 'Meine Wohnung', 'Rooms and furniture', 'Home', 'A1', 'A1 Kap. 9', 'I can describe my flat and the rooms in it.', ['Adjectives after sein', 'es gibt']),
  P(21, 'Wohnung gesucht', 'Reading flat adverts', 'Home', 'A1', 'A1 Kap. 9', 'I can understand a short flat advert and ask about it.', ['Abbreviations in adverts', 'Fragen mit Wie viel / Wie groß']),
  P(22, 'Die Jacke gefällt mir', 'Clothes and colours', 'Shopping', 'A1', 'A1 Kap. 11', 'I can say what I like to wear and ask for a size.', ['gefallen + Dativ', 'welcher / dieser']),
  P(23, 'Das Wetter', 'Weather and seasons', 'Travel', 'A1', 'A1 Kap. 12', 'I can talk about the weather and the seasons.', ['Es regnet / es ist kalt', 'Months and seasons with im']),
  P(24, 'Ab in den Urlaub!', 'Holidays', 'Travel', 'A1', 'A1 Kap. 12', 'I can say where I was on holiday and what it was like.', ['war / hatte (Präteritum)', 'in / nach / an + place']),
  P(25, 'Beim Bürgeramt', 'Registration and forms', 'Life in Germany', 'A2', 'A2 (pending)', 'I can register my address and fill in a simple form.', ['Formal questions with Sie', 'Dates and personal data']),
  P(26, 'Wie komme ich zum Bahnhof?', 'Directions', 'Town', 'A2', 'A2 (pending)', 'I can ask for and give directions.', ['Dativ prepositions: mit, zu, bei, von', 'zum / zur']),
  P(27, 'Mit Bus und Bahn', 'Public transport', 'Town', 'A2', 'A2 (pending)', 'I can buy a ticket and understand delays.', ['Dativ articles', 'Time words: früher, später, pünktlich']),
  P(28, 'Die Hausordnung', 'Neighbours and house rules', 'Home', 'A2', 'A2 (pending)', 'I can understand house rules and talk to neighbours.', ['dürfen', 'sollen']),
  P(29, 'Der Umzug', 'Moving house', 'Home', 'A2', 'A2 (pending)', 'I can say where things are and where I put them.', ['Wechselpräpositionen: wo? / wohin?', 'stellen / stehen, legen / liegen']),
  P(30, 'Ich suche Arbeit', 'Looking for a job', 'Work', 'A2', 'A2 (pending)', 'I can read a job advert and say why a job interests me.', ['weil', 'Nebensatz: verb at the end']),
  P(31, 'Mein Lebenslauf', 'CV and applications', 'Work', 'A2', 'A2 (pending)', 'I can talk about my education and work experience.', ['dass', 'Perfekt in a CV conversation']),
  P(32, 'Unter Kollegen', 'At the workplace', 'Work', 'A2', 'A2 (pending)', 'I can talk with colleagues about tasks and breaks.', ['Reflexive verbs', 'sich + Akkusativ']),
  P(33, 'Ich brauche einen Termin', 'At the doctor and pharmacy', 'Health', 'A2', 'A2 (pending)', 'I can make a doctor\'s appointment and describe symptoms.', ['wenn', 'seit + Dativ']),
  P(34, 'Ich bin krank', 'Sick notes and insurance', 'Health', 'A2', 'A2 (pending)', 'I can call in sick and talk about my health insurance.', ['Polite requests: Könnten Sie...?', 'würde gern']),
  P(35, 'Umtausch und Reklamation', 'Returning a product', 'Shopping', 'A2', 'A2 (pending)', 'I can return or exchange a faulty product.', ['Adjective endings after der/die/das', 'Akkusativ adjective endings']),
  P(36, 'Feste feiern', 'Celebrations', 'Culture', 'A2', 'A2 (pending)', 'I can talk about festivals and give good wishes.', ['Verbs with Dativ: schenken, gratulieren', 'Dates: am ersten Mai']),
  P(37, 'Auf der Bank', 'Bank and money', 'Life in Germany', 'A2', 'A2 (pending)', 'I can open a bank account and compare offers.', ['Komparativ', 'als / so... wie']),
  P(38, 'Handy und Internet', 'Phone and internet contracts', 'Life in Germany', 'A2', 'A2 (pending)', 'I can ask about a phone contract and cancel it.', ['ob (indirect yes/no questions)', 'W-word indirect questions']),
  P(39, 'Medien im Alltag', 'Media', 'Culture', 'A2', 'A2 (pending)', 'I can say how I use media and compare them.', ['Superlativ', 'Adjective endings after ein / kein']),
  P(40, 'Schule und Ausbildung', 'School and vocational training', 'Education', 'A2', 'A2 (pending)', 'I can talk about my schooling and the German training system.', ['Modal verbs in Präteritum', 'musste / konnte / wollte']),
  P(41, 'Freunde und Familie', 'Relationships', 'People', 'A2', 'A2 (pending)', 'I can describe relationships and family events.', ['Possessive articles in Dativ', 'von + Dativ for belonging']),
  P(42, 'Sport und Fitness', 'Sport and staying healthy', 'Health', 'A2', 'A2 (pending)', 'I can talk about sport and give health advice.', ['deshalb', 'sollte (advice)']),
  P(43, 'Mülltrennung', 'Recycling and environment', 'Life in Germany', 'A2', 'A2 (pending)', 'I can sort rubbish correctly and understand environment tips.', ['man', 'Imperative in instructions']),
  P(44, 'Eine Reise planen', 'Planning a trip', 'Travel', 'A2', 'A2 (pending)', 'I can book a hotel and make a polite complaint.', ['zu + Infinitiv', 'Wenn..., dann...']),
  P(45, 'Die Heizung ist kaputt', 'Problems with the flat', 'Home', 'B1', 'B1 (pending)', 'I can report a problem to my landlord and ask for a repair.', ['Passiv Präsens', 'von + Dativ in Passiv']),
  P(46, 'Post vom Amt', 'Official letters', 'Life in Germany', 'B1', 'B1 (pending)', 'I can understand the main points of an official letter.', ['Passiv with Modalverben', 'Nominal style: die Abgabe, der Antrag']),
  P(47, 'Das Vorstellungsgespräch', 'Job interview', 'Work', 'B1', 'B1 (pending)', 'I can answer typical interview questions.', ['Konjunktiv II: wäre / hätte', 'Indirect questions in interviews']),
  P(48, 'Der Arbeitsvertrag', 'Work contract', 'Work', 'B1', 'B1 (pending)', 'I can understand the main points of a work contract.', ['Relativsätze (Nominativ, Akkusativ)', 'Relative pronouns der / die / das']),
  P(49, 'Meine Meinung', 'Giving opinions', 'Discussion', 'B1', 'B1 (pending)', 'I can give my opinion and reasons.', ['obwohl', 'Ich finde, dass... / Meiner Meinung nach']),
  P(50, 'Pro und Contra', 'Discussing pros and cons', 'Discussion', 'B1', 'B1 (pending)', 'I can compare advantages and disadvantages.', ['trotzdem', 'zwar... aber']),
  P(51, 'Das Gesundheitssystem', 'The health system', 'Health', 'B1', 'B1 (pending)', 'I can explain how to see a specialist and use health services.', ['Relativsätze (Dativ)', 'um... zu']),
  P(52, 'Erinnerungen', 'Life story and memories', 'People', 'B1', 'B1 (pending)', 'I can tell a short story about my past.', ['Präteritum in stories', 'als / wenn (past)']),
  P(53, 'Ankommen in Deutschland', 'Arriving and settling in', 'Life in Germany', 'B1', 'B1 (pending)', 'I can describe the order of events when I arrived.', ['Plusquamperfekt', 'nachdem']),
  P(54, 'Nachrichten', 'Understanding the news', 'Culture', 'B1', 'B1 (pending)', 'I can understand short news reports.', ['Genitiv', 'wegen / trotz / während']),
  P(55, 'Wir planen ein Fest', 'Planning together', 'Discussion', 'B1', 'B1 (pending)', 'I can plan something with someone and make suggestions.', ['damit', 'Wie wäre es mit...?']),
  P(56, 'Eine Präsentation', 'Giving a short presentation', 'Discussion', 'B1', 'B1 (pending)', 'I can give a short structured presentation.', ['Redemittel: Zuerst / Danach / Zum Schluss', 'Verbs with prepositions']),
  P(57, 'Eine Beschwerde schreiben', 'Formal complaints', 'Life in Germany', 'B1', 'B1 (pending)', 'I can write a formal complaint email.', ['je... desto', 'Formal email phrases']),
  P(58, 'Ehrenamt und Vereine', 'Volunteering and clubs', 'People', 'B1', 'B1 (pending)', 'I can talk about clubs and volunteering.', ['lassen', 'Pronominal adverbs: worauf / darauf']),
  P(59, 'Leben in Deutschland', 'Rights and duties', 'Life in Germany', 'B1', 'B1 (pending)', 'I can talk about basic rights, duties and rules in Germany.', ['Futur I', 'nicht nur... sondern auch']),
  P(60, 'Meine Zukunft', 'Future plans', 'My life', 'B1', 'B1 (pending)', 'I can talk about my plans and wishes for the future.', ['Konjunktiv II: Wünsche', 'werden + Infinitiv']),
];

export const planLesson = (n: number) => PLAN.find((l) => l.n === n);

/** In each 30-day month, days 7, 14, 21, 28 are weekly revision and day 30 is the monthly assessment: 25 teaching days a month. */
export const TEACHING_DAYS: number[] = Array.from({ length: 180 }, (_, i) => i + 1).filter((d) => ![7, 14, 21, 28, 0].includes(d % 30));
/** First plan day of lesson n: 12 lessons a month (months 1-5), two teaching days each; the 25th teaching day is a practice/mock day. */
export function lessonDay(n: number): number {
  const m = Math.ceil(n / 12);
  return TEACHING_DAYS[(m - 1) * 25 + 2 * ((n - 1) % 12)];
}
