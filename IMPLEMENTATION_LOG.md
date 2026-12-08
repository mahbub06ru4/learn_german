# Implementation log

## 2026-12-07

- Created the repo, with the shared packages and the audio/voice standard.

## 2026-12-08

**App setup**
- Copied the Japanese Mastery 180 app into `apps/german` and adapted it:
  - Removed the kana, JLPT, JFT, workplace and picture modules.
  - Added the Alphabet, Writing, Speaking, Listening and Life in Germany pages.
  - Changed the display modes to German.
- Set up the Goethe exam profiles. A1 was verified from the official rules PDF. A2 and B1 are marked unverified.

**Content tooling**
- Wrote the German content validator. It checks:
  - which characters German fields may use;
  - that Bangla explanations contain Bangla letters;
  - that example sentences contain the word (it handles separable verbs, irregular forms and umlauts);
  - that each lesson has a writing task and a speaking task.

**Lessons**
- Wrote lessons 3-60 in batches of 6 (A0 3-6, A1 7-24, A2 25-44, B1 45-60). Validation: 0 errors.

**Final pass**
- Removed the leftover Japanese text from the page copy and the logo.
- Wrote the docs: `PROJECT_STATUS.md`, `CURRICULUM_MAP.md`, `apps/german/docs/EXAM_STRUCTURE.md`, the licensing doc and the sources doc.
- Tests pass (121), the build succeeds, the budget is OK. Deployed to `docs/` with the CNAME `german.skilldev.org`.
