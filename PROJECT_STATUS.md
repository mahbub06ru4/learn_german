# German Mastery 180: project status

Last updated: 2026-12-08

## Live

- Site: https://german.skilldev.org, published from `docs/` on `main`. Deploy with `cd apps/german && npm run deploy`.
- DNS: the domain registrar needs a CNAME record `german` → `mahbub06ru4.github.io`. GitHub Pages is set to `main` and `/docs`, with the custom domain `german.skilldev.org`.

## Done

| Area | What | Where |
|---|---|---|
| App | Adapted from the Japanese edition: German fonts and display modes, storage name, routes, navigation | `apps/german/src` |
| Exams | Goethe A1 verified from the official rules PDF. A2 and B1 profiles are marked unverified (timings `null`) | `/exam-format`, `src/data/exam-config` |
| Alphabet | Lessons 1-2: 30 letters (including Ä Ö Ü ß), 16 key sounds, alphabet checks | `/alphabet` |
| Lessons | Lessons 3-60 are written: words with forms and Bangla pronunciation, 2 grammar points, 2 dialogues, 8 questions, a writing task, a speaking task | `src/data/lessons/l03.ts`–`l60.ts` |
| Skills | Writing page (draft saved on the device, word count, checklist, model answer), Speaking page (recorder, nothing uploaded), Listening page (whole dialogues) | `/writing`, `/speaking`, `/listening`, `/reading` |
| Life in Germany | Offices, work, housing and health terms; the note that visa levels differ; official links | `/life` |
| Assessment | Weekly and monthly tests, 20-question practice paper, final-month plan | `/weekly`, `/monthly`, `/exam`, `/final` |
| Docs | Curriculum map, exam structure, licensing, sources | `CURRICULUM_MAP.md`, `apps/german/docs/` |

Checks:
- `npm run validate` reports 0 errors (3 warnings).
- All 121 tests pass.
- The entry JS is 98.8 KB gzip, against a 146 KB budget.

## Not done yet

- **Review:** all content is a draft. A German teacher and a Bangla reviewer must check it.
- **Audio:** there are no recordings. Listen buttons use the device's `de-DE` voice, labelled as synthetic.
- **Exam data:** Goethe A2 and B1 timings and points are unverified. telc and ÖSD are not covered.
- **Netzwerk neu:** the A2 and B1 chapter pointers are pending verification against the books.
- **Later:**
  - Goethe mock-exam simulators for each module.
  - Can-do self-assessment tracking.
  - More listening material (monologues, announcements).
  - A full QA pass on phones.
