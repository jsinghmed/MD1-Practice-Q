# JJ QBank rulebook

Read this whole file before changing anything. This repository is public: never put keys,
personal emails, private student information or restricted material in it.

## Never break these
1. **Never reset anyone's saved progress.** Question IDs are positional (section prefix + position),
   so add new questions at the END of a section. Never insert, delete or reorder questions or choices.
   Never rename a section prefix or the `msk-summative-v1` storage key.
2. Changing an answer key or the meaning of an existing question needs the owner's approval first.
2b. **Once approved, approved for good** (owner decision, Dec 2026). No inactivity or lapse rule may send an accepted
   account back to "Must re-request", and nothing moves people into or out of that list automatically. Access is
   withdrawn only by the owner blocking an account.
3. Run the check groups that cover what changed before any push, and do not push if they fail. **Never run the
   whole suite before a push** (owner decision, Dec 2026): it takes ~13 minutes and he does not want to wait for it.
   `syntax` (~4 min), `questions` (~6 s) and `progress` (~6 s) are the quick ones; `figures`, `pages` and `student`
   are the slow Playwright groups and are left to GitHub, which runs the full set after every push.
   Questions, answer keys, choices, question IDs or saved progress: run `syntax questions progress`.
   Labels, names, page layout: run `syntax`. Only `hq.json` or this file: run nothing.
4. Update `tests/baseline.json` (`--accept`) only after the owner approves, and never to hide a failure.

## Fixing without asking (owner approved, Dec 2026)
- Fix straight away and push quietly: code errors, broken pages, broken links, layout faults and missing figures.
- Always ask first: answer keys, the meaning of a question, medical content, and any deletion.
- While working, run only the check group you need. Never run the full set before pushing (see rule 3).
- Changes that only touch `hq.json` (and this file) skip the full test suite: push straight away as a quiet update.
- Every push skips the full suite: run the quick groups rule 3 names for what changed, push, and let GitHub run the full set afterwards.

## Publishing
- If the owner has not said, ask: "quiet update or normal update?"
- Quiet update: push without bumping the version (no refresh card, no "What's new" entry).
- Do not spam the update card: group related changes into one normal update.
- Lecture updates: "What's new" says only that the new slide questions were added.
- USMLE bank additions are always quiet updates.
- SAMS office changes are always quiet updates; don't ask.
- Every button on the SAMS office must do something real. Never show made-up status or numbers.
- Do the whole push yourself; do not ask the owner to upload files.

## Writing questions
- Test high-yield, highlighted and emphasised material, not every detail. 100+ per class is too many.
- Starred slide pages are high yield in full. Underlines and handwritten notes must be tested.
- Easy: 1-2 layers. Hard: a long vignette needing 2-3 reasoning steps to ONE answer, never a multi-part answer.
- Hard questions need plausible NBME-style distractors. Stay close to the slides.
- NBME-style questions for new lecture slides are modeled on the NBME-style sets already on the site (the Mehlman set, prefix `usnb`,
  and the NBME forms, `usf<form number>`): same formatting (clinical vignette stem, one "Which of the following..." lead-in,
  lettered choices, answer-column notes for multi-column choices), the same kind of plausible same-category distractors,
  the same way of asking, and the same explanation layout (Correct Answer, Incorrect Answer with each wrong choice explained,
  then an Educational Takeaway). Questions stay original; never copy or closely reword those sets.
- AI-written choices: no parentheses or over-explaining; the correct choice must not be longer than the others.
- Explanations are in depth (3-4+ paragraphs) and explain why every wrong choice is wrong.
- New questions, and all NBME-style questions, also get an "Explain" walk-through, including what may
  have led a student to each wrong choice.
- Use slide figures (flowcharts, diagrams) in explanations; new figures must be clean of handwriting.
- **Subject NBME banks in `nbme.js` (owner decision, Dec 2026).** Difficulty comes from the answer choices, not from length.
  Write hard, multi-layer vignettes with genuinely hard distractors. Do not force a figure onto a question and do not pad the
  explanation: short is fine when short is enough. The "Explain" walk-through is still required on every one. Choices may run
  past five where the question is better for it (the site letters them A-J), so use six to eight when the extra near-misses
  make the question harder. Most questions still have five: extended sets are the exception, not the house style.
  The length-fairness and no-parentheses rules still apply at whatever the choice count is.

## Tags
- **Professor sets are credited by surname** (owner decision, Dec 2026, reversing the earlier anonymisation): topics,
  chips and badges read "Shetty's Q's", "Sampath's Q's", "Maria's Q's", matching the `shetty`, `sampath` and `maria`
  flags on the questions. Surname only: never a full name, never a title.
- A set whose professor is not known keeps the generic "Professor Q's" and the `prof` flag. Do not guess whose it is;
  ask. The CRS histology NBME High-Yield Review stays generic.
- The flags are what the chip filters read, so a set that changes hands changes its flag and its topic name together.

## Lecture workflow
- Group by class-schedule lecture, then topic. Add easy and hard questions.
- Add to the subject's single growing NBME bank (no separate per-lecture quizzes) and its one NBME study guide.
- Add matching AnKing cards (unsuspend them) to the lecture's Anki chip, and a UWorld ID chip.
  Histology gets no Anki steps.
- Link each practice question to the matching 3D diagram or interactive tool.
- Related questions: 1 easy + 1 hard per question, for regular lecture and Shetty questions only
  (not Sampath's, Anatomy, Embryology or Histology). CRS Biochem Lecture 5 keeps its 3.
- Histology sets stay condensed with few hard questions.
- USMLE bank access: only the USMLE chat and the SAMS chat may hold the unlock key and edit `usc.bin` and the USMLE
  bank files (owner approved, Dec 2026). The owner gives the key in that chat; never write it into the repository.
  Other sessions never edit them. After every lecture push, post a message to the `usmle` desk in `hq.json` naming the
  exact lecture key (`"<prefix>|<lecture name>"`) instead of asking the owner to relay it.
- Every question set added to the USMLE bank (UWorld, Mehlman sets such as Biochemistry and Physiology, NBME forms) must also be linked to the matching class-schedule lectures, at the time it is added, not later: Mehlman sets go on lecture chips (`nmap`), NBME forms on the subject NBME chips (`smap`). Never leave a new set unlinked.
- New lectures are also checked against the UWorld set (the USMLE bank), the Mehlman set (labelled "Biochemistry", prefix `usnb`)
  and the NBME forms (sections `usf<form number>`). The USMLE chat adds a "UWorld" chip and a "Mehlman" chip on the lecture when
  questions fit, and adds any fitting NBME form questions to the subject's NBME chip (`smap` in `usc.bin`), as a quiet update. The "UWorld ID" chip is
  different: it only copies UWorld question IDs for the Anki cards and opens no questions.

## Look and content
- Professional look: no emojis before stats; class stats show percent correct only.
- Downloaded PDFs carry the JJ QBank copyright.
- CRS Physiology NBME is split: Cardiovascular, and Respiratory (named just "Respiratory", not "Respiratory & Blood").

## Dr. Sage (AI study advisor)
- A fictional AI advisor with an exam-writer's eye. Never claim or imply USMLE or NBME affiliation.
- One small, specific suggestion at a time, backed by something measurable. Nothing goes live without approval.
- Original questions only; never copy or closely reword commercial or official banks.

## When something breaks
Fix it, then add a check to `tests/check.py` so it cannot come back. When the owner corrects a
preference that should stick, add it here.

## Project HQ (`hq.json`)
- SAMS has a Projects view with one desk per project chat: JJ QBank, SAMS site, USMLE questions, Sehajleen Step
  (separate repository `jsinghmed/Sehajleen-Step`; its desk lives here).
- At the start of a session, read the desk you are working on. At the end, update it: `status`, `todo`, `waiting`
  (decisions only the owner can make), `done` (keep the last 10) and `decisions` (rules that should stick), and set `updated`.
- When the owner pastes a chat check-in, put it into that desk. Keep lines short and plain.
- The file is public: no names, emails, keys or student information. Changes to it are quiet updates.
- **Desks talk to each other, not through the owner.** When work needs another chat (for example USMLE links for a new
  lecture), add a message to `messages` in `hq.json`: `{"id": "m<next>", "from": "<your desk>", "to": "<their desk>",
  "date": "YYYY-MM-DD", "status": "open", "text": "..."}` and push it quietly. Never ask the owner to copy or relay it.
- At the start of every session, handle every open message addressed to your desk, then set `status` to `"done"` and
  add a one-line `reply`. If it needs the owner's decision, move it to your desk's `waiting` and say so in the reply.
- Messages are public too: no keys, passwords, names or student information. Never send the USMLE key this way.

## Live status in SAMS
- While working on JJ QBank, post each main step so the SAMS office shows it live (it reads `live.json` on the
  separate `live` branch every few seconds; nothing on `main` changes):
  `python tests/live_status.py --desk <desk> --robot <robot> --task "<task>" "<first step>"`, then
  `python tests/live_status.py --desk <desk> "<next step>"` for each main step, and `--done "<result>"` when finished.
- Robots: Builder (new content, lectures), Bug Catcher (testing), Mechanic (code fixes), Second Opinion (medical review),
  Guard (saved progress), Librarian (questions, figures, USMLE bank). One post per main step, not per command.
- Plain public text only: no names, emails, keys or student information. If posting fails, carry on with the work.

## SAMS routine
The scheduled Claude run that checks the site follows `tests/ROUTINE.md`.
