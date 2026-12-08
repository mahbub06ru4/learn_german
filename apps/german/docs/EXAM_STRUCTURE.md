# Exam structure (as of 2026-12-08)

## JFT-Basic (verified on the official About and FAQ pages)
- Computer-based test at test centres, monthly as a rule. About 50 questions, 60 minutes, four sections of around 12 questions each:
  1. Script and Vocabulary: word meaning, word usage, kanji reading, kanji meaning and usage.
  2. Conversation and Expression: grammar, expression.
  3. Listening Comprehension: conversations, at shops and public places, announcements and instructions.
  4. Reading Comprehension: short letters and messages; information search on notices and signs.
- Scores 10 to 250 (scaled, by equating). 145-174 = A1, 175-199 = A2.1, 200-250 = A2.2 (A2). Below 145 is shown as "＊". A1 and A2.1 are measured from August 2026; before that only A2.2.
- No per-section time limit. Answers can be reviewed within a section. You cannot go back to a previous section. In Listening you cannot move to the previous or next question to review, and each audio can be played up to two times.
- No minimum per section. No speaking or writing questions. Past papers are not published. Retake allowed at 199 or below, 45 days apart.
- Our simulator copies these rules in `src/data/exam-config/jft-basic.json` (configurable). Our scores are our own and are **not** converted to the 10-250 scale.

## JLPT N5 and N4 (unverified: official site under maintenance)
Taken from the master prompt, to be rechecked on https://www.jlpt.jp/e/guideline/testsections.html:
- N5: Vocabulary 20 min; Grammar and Reading 40 min; Listening 30 min.
- N4: Vocabulary 25 min; Grammar and Reading 55 min; Listening 35 min.
Scoring sections, pass marks and question types are **not recorded** until the official pages can be read. The simulators read these numbers from config files so they can be corrected without code changes.
